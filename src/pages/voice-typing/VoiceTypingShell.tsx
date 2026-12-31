import { useEffect, useLayoutEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { VoiceTypingPageData } from "./voiceTypingData";
import { fetchInstallerRelease } from "./installerRelease";
import "./voiceTyping.css";

interface VoiceTypingShellProps {
  page: VoiceTypingPageData;
}

/**
 * Shell for the ImpTrax Voice Typing product page: site Header/Footer around
 * the staged page fragment, breadcrumb trail, JSON-LD and client-side
 * routing for internal links.
 */
const VoiceTypingShell = ({ page }: VoiceTypingShellProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { pathname, hash, key } = location;
  const { data: release } = useQuery({
    queryKey: ["voice-typing", "latest-installer"],
    queryFn: fetchInstallerRelease,
    enabled: "downloadUrl" in page.jsonLd,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  // Populate installer version/size/hash before the scroll effect runs so late
  // text changes cannot shift the #download-pack target after it is scrolled.
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const version = root.querySelector("[data-installer-version]");
    const versionLabel = root.querySelector("[data-installer-version-label]");
    const size = root.querySelector("[data-installer-size]");
    const hash = root.querySelector("[data-installer-hash]");
    if (version) version.textContent = release ? ` v${release.version}` : "";
    if (versionLabel) versionLabel.textContent = release ? `Version ${release.version} · ` : "";
    if (size) size.textContent = release?.size ? ` · ${release.size} installer` : "";
    if (hash) hash.textContent = release?.sha256 ? `SHA-256: ${release.sha256}` : "";
  }, [page.html, release]);

  const scrollInstantlyToHash = () => {
    if (!hash) return false;
    const id = decodeURIComponent(hash.slice(1));
    const target = document.getElementById(id);
    if (!target) return false;
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    target.scrollIntoView({ block: "start" });
    html.style.scrollBehavior = previous;
    return true;
  };

  // Route/hash changes: land directly on the hash target, or reset to top.
  useLayoutEffect(() => {
    if (scrollInstantlyToHash()) return;
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    html.style.scrollBehavior = previous;
  }, [pathname, hash, key, page.html]);

  // If GitHub release data arrives after the first paint, re-align the target
  // only when the hash target is still near the top (a small layout shift);
  // never yank the visitor back after they have scrolled away.
  useLayoutEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top;
    if (top > 112 && top <= 320) scrollInstantlyToHash();
  }, [release]);

  useEffect(() => {
    document.title = page.title;
    let el = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("name", "description");
      document.head.appendChild(el);
    }
    el.setAttribute("content", page.description);
    document.documentElement.lang = page.lang ?? "en";
    return () => {
      document.documentElement.lang = "en";
    };
  }, [page]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as Element | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("//")) return;
      const isHashLink = href.startsWith("#");
      if (!href.startsWith("/") && !isHashLink) return;
      if (isHashLink && href.length < 2) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      if (anchor.closest(".crumbs")) return;

      event.preventDefault();
      navigate(href);
    };

    root.addEventListener("click", handleClick);
    return () => root.removeEventListener("click", handleClick);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="vt-page" ref={ref}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(release && "downloadUrl" in page.jsonLd
              ? { ...page.jsonLd, softwareVersion: release.version }
              : page.jsonLd),
          }}
        />
        <nav className="crumbs" aria-label="Breadcrumb">
          <div className="container">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <span aria-current="page">{page.crumbLabel}</span>
              </li>
            </ol>
          </div>
        </nav>
        <main id="main" dangerouslySetInnerHTML={{ __html: page.html }} />
      </div>
      <Footer />
    </div>
  );
};

export default VoiceTypingShell;
