import VoiceTypingShell from "./VoiceTypingShell";
import packsData from "./packs.json";
import i18nData from "./packI18n.json";
import uiData from "./packUiI18n.json";
import navData from "./packNavI18n.json";
import legacyData from "./legacySlugs.json";
import type { VoiceTypingPageData } from "./voiceTypingData";

const customLanguageHtml = import.meta.glob("./content/languages/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const SITE_URL = "https://www.imptrax.com";
const INSTALLER_URL =
  "https://github.com/ImpTrax/VoiceTyping-Releases/releases/latest/download/ImpTraxVoiceTyping-x64.exe";

export interface PackLang {
  code: string;
  name: string;
  native: string;
}
export interface Pack {
  slug: string;
  lead: string;
  sizeMiB?: number;
  languages: PackLang[];
}
export interface PackStrings {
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
export interface PackUiStrings {
  allPacks: string;
  allShort: string;
  alt: string;
  fig: string;
  byline: string;
  disclaimer: string;
}

const packs: Pack[] = (packsData as unknown as Array<Record<string, unknown>>).map((p) => ({
  ...(p as unknown as Pack),
  languages: ((p.languages as unknown[]) || []).map((l) =>
    Array.isArray(l) ? { code: String(l[0]), name: String(l[1]), native: String(l[2]) } : (l as PackLang),
  ),
}));
export const packI18n = i18nData as Record<string, PackStrings>;
export const packUi = uiData as Record<string, PackUiStrings>;

export interface PackNavStrings {
  downloadCta: string;
  packKicker: string;
  packTitle: string;
  packLabel: string;
  packIncludes: string;
  step1: string;
  step2: string;
  step3: string;
  step4: string;
  step5: string;
  packOther: string;
  navHeading: string;
  navLede: string;
}
export const packNav = navData as Record<string, PackNavStrings>;
export const LEGACY_SLUGS = legacyData as Record<string, string>;

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Localized disclaimer paragraph: terms link to upstream sources. */
export const disclaimerHtml = (ui: PackUiStrings) =>
  esc(ui.disclaimer)
    .replace(/tinyasr/g, '<a href="https://github.com/dkaraush/tinyasr">tinyasr</a>')
    .replace(/TinyASR/g, '<a href="https://huggingface.co/TelegramMessenger/TinyASR">TinyASR</a>');

export const SLUG_SUFFIX = "voice-typing-free-windows-app-local-ai";
export const makeLangSlug = (name: string) =>
  `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${SLUG_SUFFIX}`;

export interface LangEntry {
  code: string;
  name: string;
  native: string;
  slug: string;
  pack: Pack;
}

const langMap = new Map<string, LangEntry>();
packs.forEach((p) =>
  p.languages.forEach((l) => {
    if (!langMap.has(l.code)) langMap.set(l.code, { ...l, slug: makeLangSlug(l.name), pack: p });
  }),
);
// Lead languages use their own pack; if a language is lead in two packs (fa), prefer the smaller lead pack.
packs.forEach((p) => {
  const lead = p.languages.find((l) => l.code === p.lead);
  if (!lead) return;
  const cur = langMap.get(lead.code);
  if (!cur || cur.pack.lead !== lead.code || p.languages.length < cur.pack.languages.length) {
    langMap.set(lead.code, { ...lead, slug: makeLangSlug(lead.name), pack: p });
  }
});

export const LANGS: LangEntry[] = Array.from(langMap.values()).sort((a, b) => a.name.localeCompare(b.name));
export const LANG_BY_SLUG: Record<string, LangEntry> = Object.fromEntries(LANGS.map((l) => [l.slug, l]));

const langNavGrid = (currentCode: string | null) =>
  LANGS.map(
    (l) =>
      `<a class="vt-lang-chip" href="/voice-typing/languages/${l.slug}#download-pack"${
        l.code === currentCode ? ' aria-current="page"' : ""
      }><span class="vt-lang-n">${esc(l.native)}</span><span class="vt-lang-e">${esc(l.name)}</span></a>`,
  ).join("");

/** Bottom-of-page navigation to every language page (used on language pages). */
export const languageNavHtml = (currentCode: string | null, heading: string, lede?: string) => `
<nav class="vt-lang-nav" aria-label="${esc(heading)}">
  <div class="vt-container">
    <h2>${esc(heading)}</h2>${lede ? `\n    <p class="vt-lede">${esc(lede)}</p>` : ""}
    <div class="vt-lang-grid">${langNavGrid(currentCode)}</div>
  </div>
</nav>`;

/** Bottom-of-page navigation for the English main page. */
export const mainLanguageNavHtml = () => `
<nav class="vt-lang-nav" aria-label="All language pages">
  <div class="vt-container">
    <h2>Voice typing in your language</h2>
    <p class="vt-lede">Every supported language has its own page, written in that language. Choose yours below, or see all 38 downloadable packs on the <a href="/voice-typing/languages">language packs hub</a>.</p>
    <div class="vt-lang-grid">${langNavGrid(null)}</div>
  </div>
</nav>`;

const buildLanguageHtml = (pack: Pack, t: PackStrings, ui: PackUiStrings, lang: PackLang) => {
  const langNames = pack.languages.map((l) => l.native).join(", ");
  const sizeNote = pack.sizeMiB ? ` · ${pack.sizeMiB.toFixed(1)} MiB` : "";
  const includes = pack.languages
    .map((l) => `<li><strong>${esc(l.native)}</strong> <span>(${esc(l.name)})</span></li>`)
    .join("");
  const others = LANGS.filter((l) => l.code !== lang.code)
    .slice(0, 10)
    .map(
      (l) =>
        `<a class="vt-pack-chip" href="/voice-typing/languages/${l.slug}">${esc(l.native)} <span>(${esc(l.name)})</span></a>`,
    )
    .join("");
  return `
<section class="vt-hero" lang="${lang.code}" dir="${t.dir}">
  <div class="vt-container">
    <img class="vt-emblem" src="/voice-typing/assets/ImpTrax-Emblem.png" alt="ImpTrax emblem" width="72" height="72">
    <p class="vt-eyebrow">ImpTrax Voice Typing · ${esc(lang.native)} · ${esc(lang.name)}</p>
    <h1>${esc(t.heroTitle)}</h1>
    <p class="vt-hero-sub">${esc(t.heroSub)}</p>
    <div class="vt-cta-row">
      <a class="vt-btn vt-btn-primary" href="${INSTALLER_URL}">${esc(t.downloadBtn)}</a>
      <a class="vt-btn vt-btn-ghost" href="/voice-typing/languages">${esc(ui.allPacks)}</a>
    </div>
    <p class="vt-meta">ImpTrax Voice Typing 0.1.1.0 · Windows x64 · ${esc(t.offlineNote)}</p>
  </div>
</section>
<section class="vt-section" lang="${lang.code}" dir="${t.dir}">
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
      <img src="/voice-typing/assets/voice-typing-language-packs.png" alt="${esc(ui.alt)}">
      <figcaption>${esc(ui.fig)}</figcaption>
    </figure>
  </div>
</section>
<section class="vt-section vt-band" lang="${lang.code}" dir="${t.dir}">
  <div class="vt-container">
    <p class="vt-kicker">${esc(t.faqTitle)}</p>
    <h2>${esc(t.faqTitle)}</h2>
    <div class="vt-faq">
      <details><summary>${esc(t.q1)}</summary><p>${esc(t.a1)}</p></details>
      <details><summary>${esc(t.q2)}</summary><p>${esc(t.a2)}</p></details>
      <details><summary>${esc(t.q3)}</summary><p>${esc(t.a3)}</p></details>
    </div>
    <h2>${esc(t.otherTitle)}</h2>
    <div class="vt-pack-chip-row">${others}<a class="vt-pack-chip" href="/voice-typing/languages">${esc(ui.allShort)}</a></div>
  </div>
</section>
<div class="vt-container" dir="${t.dir}">
  <aside class="vt-disclaimer" aria-label="Third party technology attribution and disclaimer">
    <p>${disclaimerHtml(ui)}</p>
  </aside>
  <p class="vt-author-line">${esc(ui.byline)}</p>
</div>
${languageNavHtml(lang.code, ui.allPacks)}`;
};

const VoiceTypingPackPage = ({ slug }: { slug: string }) => {
  const entry = LANG_BY_SLUG[slug];
  if (!entry) return null;
  const t = packI18n[entry.code];
  const ui = packUi[entry.code];
  if (!t || !ui) return null;
  const lang: PackLang = { code: entry.code, name: entry.name, native: entry.native };
  const page: VoiceTypingPageData = {
    slug: `languages/${entry.slug}`,
    title: `${entry.native} Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing`,
    description: `${t.heroSub} Free download for Windows (x64), version 0.1.1.0.`,
    crumbLabel: entry.native,
    lang: entry.code,
    html: (() => {
      const custom = customLanguageHtml[`./content/languages/${entry.code}.html`];
      if (custom) {
        const nav = packNav[entry.code];
        return custom + languageNavHtml(entry.code, nav?.navHeading || ui.allPacks, nav?.navLede);
      }
      return buildLanguageHtml(entry.pack, t, ui, lang);
    })(),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `ImpTrax Voice Typing (${entry.name})`,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Windows x64",
      softwareVersion: "0.1.1.0",
      author: { "@type": "Person", name: "Munawar Abadullah" },
      publisher: { "@type": "Organization", name: "ImpTrax", url: SITE_URL },
      url: `${SITE_URL}/voice-typing/languages/${entry.slug}`,
      downloadUrl: INSTALLER_URL,
      inLanguage: entry.pack.languages.map((l) => l.code),
      description: t.heroSub,
    },
  };
  return <VoiceTypingShell page={page} />;
};

export { packs };
export default VoiceTypingPackPage;
