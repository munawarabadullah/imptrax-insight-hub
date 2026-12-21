import { useEffect, type RefObject } from "react";
import { CELLS } from "./cells";

/**
 * Behaviour layer for the X-Y-T series pages.
 * Ports the standalone V1.1 publication script (reveal, shade ladders,
 * lightbox, copy buttons, reading progress, scrollspy) to a scoped React
 * effect that only touches DOM inside the page container and cleans up
 * on unmount.
 */
const PRESETS: Record<string, { a: number[]; b: number[]; name: string }> = {
  spec: { a: [0.42, 0.28, 0.16, 0.08], b: [0.65, 0.45, 0.3, 0.18], name: "Spec v1.0.0" },
  protoA: { a: [0.32, 0.22, 0.14, 0.08], b: [0.55, 0.4, 0.28, 0.18], name: "Prototype ladder A" },
  protoB: { a: [0.3, 0.2, 0.12, 0.06], b: [0.55, 0.4, 0.28, 0.18], name: "Prototype ladder B" },
};

export function useXytEffects(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(
      el: HTMLElement | Window | Document,
      ev: string,
      fn: (e: Event) => void,
      opts?: AddEventListenerOptions,
    ) => {
      el.addEventListener(ev, fn as EventListener, opts);
      cleanups.push(() => el.removeEventListener(ev, fn as EventListener, opts));
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---- reveal on scroll ---- */
    const reveals = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));
    if (reduced) {
      reveals.forEach((el) => el.classList.add("in"));
    } else if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        }),
        { rootMargin: "0px 0px -6% 0px" },
      );
      reveals.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }

    /* ---- copy buttons for code blocks ---- */
    root.querySelectorAll<HTMLElement>(".code-block").forEach((block) => {
      const code = block.querySelector("pre code") ?? block.querySelector("pre");
      if (!code || block.querySelector(".copy-btn")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.textContent = "Copy";
      let timer = 0;
      const done = () => {
        btn.textContent = "Copied";
        btn.classList.add("copied");
        window.clearTimeout(timer);
        timer = window.setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("copied"); }, 1800);
      };
      const fail = () => { btn.textContent = "Select"; };
      btn.addEventListener("click", async () => {
        const text = code.textContent ?? "";
        try {
          await navigator.clipboard.writeText(text);
          done();
        } catch {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch { fail(); }
          ta.remove();
        }
      });
      block.appendChild(btn);
      cleanups.push(() => { window.clearTimeout(timer); btn.remove(); });
    });

    /* ---- shade ladder switch (Framework matrix) ---- */
    const fig = root.querySelector<HTMLElement>("#matrixFig");
    const readout = root.querySelector<HTMLElement>("#shadeReadout");
    if (fig) {
      root.querySelectorAll<HTMLInputElement>('input[name="shade"]').forEach((radio) => {
        on(radio, "change", () => {
          const p = PRESETS[radio.value];
          if (!p) return;
          p.a.forEach((v, i) => fig.style.setProperty(`--a${i + 1}`, String(v)));
          p.b.forEach((v, i) => fig.style.setProperty(`--b${i + 1}`, String(v)));
          if (readout) {
            const two = (n: number) => n.toFixed(2);
            readout.textContent = `Ladder: ${p.a.map(two).join(" / ")} (borders ${p.b.map(two).join(" / ")}), ${p.name}`;
          }
        });
      });
    }

    /* ---- tier-row cell detail (Framework) ---- */
    const det = root.querySelector<HTMLElement>("#celldetail");
    const rows = Array.from(root.querySelectorAll<HTMLElement>(".tier-row"));
    if (det && rows.length) {
      const show = (i: number) => {
        const c = CELLS[i];
        if (!c) return;
        det.innerHTML =
          '<span class="tag">' + c[0] + '</span><span class="tag g">' + c[1] + '</span><span class="tag">' +
          c[2] + " · " + c[3] + "</span><h4>" + c[4] + '</h4><p style="margin:0 0 10px;color:#33465e">' + c[5] +
          '</p><p style="margin:0;font-size:13px;color:#61748A"><strong style="color:#0B1F3A">Governing approval (risk-adaptive reading):</strong> ' + c[6] + "</p>";
      };
      const qmap: Record<string, string> = { "q-pp": "X1Y1", "q-pubp": "X1Y2", "q-pr": "X2Y1", "q-pubpr": "X2Y2" };
      rows.forEach((row) => {
        const quad = row.closest(".quad");
        const qk = Object.keys(qmap).find((k) => quad?.classList.contains(k));
        const tierId = row.querySelector(".tier-id")?.textContent?.trim() ?? "";
        if (!qk) return;
        const idx = CELLS.findIndex((c) => c[0] === qmap[qk] + tierId);
        if (idx < 0) return;
        row.setAttribute("tabindex", "0");
        row.setAttribute("role", "button");
        const pick = () => {
          rows.forEach((x) => x.classList.remove("mx-sel"));
          row.classList.add("mx-sel");
          show(idx);
        };
        on(row, "click", pick);
        on(row, "keydown", (e) => {
          const ke = e as KeyboardEvent;
          if (ke.key === "Enter" || ke.key === " ") { e.preventDefault(); pick(); }
        });
      });
      const first = root.querySelector<HTMLElement>(".q-pp .tier-row");
      if (first) first.classList.add("mx-sel");
      show(0);
    }

    /* ---- lightbox for plates ---- */
    const dialog = root.querySelector<HTMLDialogElement>("#lightbox");
    const lbImg = root.querySelector<HTMLImageElement>("#lightboxImg");
    const lbCap = root.querySelector<HTMLElement>("#lightboxCaption");
    const lbClose = root.querySelector<HTMLElement>("#lightboxClose");
    if (dialog && lbImg && lbCap && typeof dialog.showModal === "function") {
      root.querySelectorAll<HTMLElement>(".hero-zoom, .plate-zoom").forEach((btn) => {
        on(btn, "click", () => {
          const img = btn.querySelector("img");
          if (!img) return;
          const cap = btn.closest("figure")?.querySelector("figcaption");
          lbImg.src = img.currentSrc || img.src;
          lbImg.alt = img.alt || "";
          lbCap.innerHTML = cap ? cap.innerHTML : "";
          dialog.showModal();
        });
      });
      if (lbClose) on(lbClose, "click", () => dialog.close());
      on(dialog, "click", (e) => { if (e.target === dialog) dialog.close(); });
      on(dialog, "close", () => { lbImg.removeAttribute("src"); lbCap.textContent = ""; });
    }

    /* ---- reading progress, scrollspy, back-to-top ---- */
    const progressBar = root.querySelector<HTMLElement>("#progressBar");
    const progressWrap = root.querySelector<HTMLElement>(".progress");
    const backTop = root.querySelector<HTMLElement>("#backTop");
    const sections = Array.from(root.querySelectorAll<HTMLElement>("section[id]"));
    const spyLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>("#toc .toc-list a"));
    let lastSpy = "";
    const frame = () => {
      const y = window.pageYOffset || document.documentElement.scrollTop || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      if (progressBar) progressBar.style.width = pct.toFixed(2) + "%";
      if (progressWrap) progressWrap.setAttribute("aria-valuenow", String(Math.round(pct)));
      if (backTop) backTop.classList.toggle("show", y > 680);
      const point = y + 150;
      let current = "";
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top + y <= point) current = sec.id;
      });
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 2 && sections.length) {
        current = sections[sections.length - 1].id;
      }
      if (current && current !== lastSpy) {
        lastSpy = current;
        spyLinks.forEach((a) => {
          const isOn = a.getAttribute("href") === "#" + current;
          a.classList.toggle("active", isOn);
          if (isOn) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      }
    };
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => { ticking = false; frame(); });
    };
    on(window, "scroll", onScroll, { passive: true });
    on(window, "resize", onScroll);
    frame();
    if (backTop) {
      on(backTop, "click", () => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));
    }

    return () => cleanups.forEach((fn) => fn());
  }, [ref]);
}
