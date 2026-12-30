import VoiceTypingShell from "./VoiceTypingShell";
import packsData from "./packs.json";
import i18nData from "./packI18n.json";
import type { VoiceTypingPageData } from "./voiceTypingData";

const SITE_URL = "https://www.imptrax.com";
const INSTALLER_URL =
  "https://github.com/ImpTrax/VoiceTyping-Releases/releases/latest/download/ImpTraxVoiceTyping-x64.exe";

interface PackLang {
  code: string;
  name: string;
  native: string;
}
interface Pack {
  slug: string;
  lead: string;
  sizeMiB?: number;
  languages: PackLang[];
}
interface PackStrings {
  dir: string;
  heroTitle: string;
  heroSub: string;
  downloadBtn: string;
  howTitle: string;
  s1t: string;
  s1d: string;
  s2t: string;
  s2d: string;
  s3t: string;
  s3d: string;
  packTitle: string;
  packIntro: string;
  includes: string;
  faqTitle: string;
  q1: string;
  a1: string;
  q2: string;
  a2: string;
  q3: string;
  a3: string;
  otherTitle: string;
  offlineNote: string;
}

const packs: Pack[] = (packsData as unknown as Array<Record<string, unknown>>).map((p) => ({
  ...(p as unknown as Pack),
  languages: ((p.languages as unknown[]) || []).map((l) =>
    Array.isArray(l) ? { code: String(l[0]), name: String(l[1]), native: String(l[2]) } : (l as PackLang),
  ),
}));
const i18n = i18nData as Record<string, PackStrings>;
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const buildPackHtml = (pack: Pack, t: PackStrings) => {
  const lead = pack.languages.find((l) => l.code === pack.lead) ?? pack.languages[0];
  const langNames = pack.languages.map((l) => l.native).join(", ");
  const sizeNote = pack.sizeMiB ? ` · ${pack.sizeMiB.toFixed(1)} MiB` : "";
  const includes = pack.languages
    .map((l) => `<li><strong>${esc(l.native)}</strong> <span>(${esc(l.name)})</span></li>`)
    .join("");
  const others = packs
    .filter((p) => p.slug !== pack.slug)
    .slice(0, 8)
    .map((p) => {
      const lp = p.languages.find((l) => l.code === p.lead) ?? p.languages[0];
      return `<a class="vt-pack-chip" href="/voice-typing/languages/${p.slug}">${esc(lp.native)} <span>(${p.languages.length})</span></a>`;
    })
    .join("");
  return `
<section class="vt-hero" lang="${pack.lead}" dir="${t.dir}">
  <div class="vt-container">
    <img class="vt-emblem" src="/voice-typing/assets/ImpTrax-Emblem.png" alt="ImpTrax emblem" width="72" height="72">
    <p class="vt-eyebrow">ImpTrax Voice Typing · ${esc(lead.native)} · ${esc(lead.name)}</p>
    <h1>${esc(t.heroTitle)}</h1>
    <p class="vt-hero-sub">${esc(t.heroSub)}</p>
    <div class="vt-cta-row">
      <a class="vt-btn vt-btn-primary" href="${INSTALLER_URL}">${esc(t.downloadBtn)}</a>
      <a class="vt-btn vt-btn-ghost" href="/voice-typing/languages">All 38 language packs</a>
    </div>
    <p class="vt-meta">ImpTrax Voice Typing 0.1.0.0 · Windows x64 · ${t.offlineNote}</p>
  </div>
</section>
<section class="vt-section" lang="${pack.lead}" dir="${t.dir}">
  <div class="vt-container">
    <p class="vt-kicker">${esc(t.howTitle)}</p>
    <h2>${esc(t.howTitle)}</h2>
    <div class="vt-steps">
      <div class="vt-step"><span class="vt-step-num">1</span><h3>${esc(t.s1t)}</h3><p>${esc(t.s1d)}</p></div>
      <div class="vt-step"><span class="vt-step-num">2</span><h3>${esc(t.s2t)}</h3><p>${esc(t.s2d)}</p></div>
      <div class="vt-step"><span class="vt-step-num">3</span><h3>${esc(t.s3t)}</h3><p>${esc(t.s3d)}</p></div>
    </div>
    <h2>${esc(t.packTitle)}</h2>
    <p class="vt-lede">${esc(t.packIntro)} ${esc(langNames)}.${sizeNote ? ` ${sizeNote.replace(/^ · /, "")} MiB.` : ""}</p>
    <h3 class="vt-pack-subtitle">${esc(t.includes)}</h3>
    <ul class="vt-pack-includes">${includes}</ul>
    <figure class="vt-shot">
      <img src="/voice-typing/assets/voice-typing-language-packs.png" alt="ImpTrax Voice Typing language pack chooser">
      <figcaption>${esc(lead.native)} · ${esc(lead.name)} — ImpTrax Voice Typing language packs, interface recreation.</figcaption>
    </figure>
  </div>
</section>
<section class="vt-section vt-band" lang="${pack.lead}" dir="${t.dir}">
  <div class="vt-container">
    <p class="vt-kicker">${esc(t.faqTitle)}</p>
    <h2>${esc(t.faqTitle)}</h2>
    <div class="vt-faq">
      <details><summary>${esc(t.q1)}</summary><p>${esc(t.a1)}</p></details>
      <details><summary>${esc(t.q2)}</summary><p>${esc(t.a2)}</p></details>
      <details><summary>${esc(t.q3)}</summary><p>${esc(t.a3)}</p></details>
    </div>
    <h2>${esc(t.otherTitle)}</h2>
    <div class="vt-pack-chip-row">${others}<a class="vt-pack-chip" href="/voice-typing/languages">All 38</a></div>
  </div>
</section>
<div class="vt-container" dir="${t.dir}">
  <aside class="vt-disclaimer" aria-label="Third party technology attribution and disclaimer">
    <p>* Speech recognition in ImpTrax Voice Typing uses the upstream <a href="https://github.com/dkaraush/tinyasr">tinyasr engine by dkaraush</a> (Apache-2.0) and third-party speech-model assets from the <a href="https://huggingface.co/TelegramMessenger/TinyASR">TinyASR collection hosted on Hugging Face under TelegramMessenger</a>. The .NET integration, ImpTrax.TinyAsr.Net, is Apache-2.0 by ImpTrax. Voice activity detection uses Silero VAD (MIT). These engine and model assets are not owned or trained by ImpTrax, and ImpTrax is not affiliated with, sponsored by, or endorsed by dkaraush or Telegram Messenger. ImpTrax develops the Voice Typing application, its interface, integration, and packaging. Individual model files may carry their own license terms; review the license for the model you download. Recognition output can contain errors, and accuracy varies by language, accent, microphone, and environment. Always review and correct transcripts before relying on them, and do not use this tool as the sole method for safety-critical, legal, medical, or financial records. Third-party names belong to their respective owners.</p>
  </aside>
  <p class="vt-author-line">By <strong>Munawar Abadullah</strong>, ImpTrax Architecture · 30 December 2026 · ImpTrax Voice Typing 0.1.0.0</p>
</div>`;
};

const VoiceTypingPackPage = ({ slug }: { slug: string }) => {
  const pack = packs.find((p) => p.slug === slug);
  const t = pack ? i18n[pack.lead] : undefined;
  if (!pack || !t) return null;
  const lead = pack.languages.find((l) => l.code === pack.lead) ?? pack.languages[0];
  const page: VoiceTypingPageData = {
    slug: `languages/${pack.slug}`,
    title: `${lead.native} Voice Typing for Windows | ImpTrax Voice Typing`,
    description: `${t.heroSub} Download ImpTrax Voice Typing for Windows (x64), version 0.1.0.0.`,
    crumbLabel: lead.native,
    lang: pack.lead,
    html: buildPackHtml(pack, t),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `ImpTrax Voice Typing (${lead.name} pack)`,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Windows x64",
      softwareVersion: "0.1.0.0",
      author: { "@type": "Person", name: "Munawar Abadullah" },
      publisher: { "@type": "Organization", name: "ImpTrax", url: SITE_URL },
      url: `${SITE_URL}/voice-typing/languages/${pack.slug}`,
      downloadUrl: INSTALLER_URL,
      inLanguage: pack.languages.map((l) => l.code),
      description: t.heroSub,
    },
  };
  return <VoiceTypingShell page={page} />;
};

export { packs };
export default VoiceTypingPackPage;
