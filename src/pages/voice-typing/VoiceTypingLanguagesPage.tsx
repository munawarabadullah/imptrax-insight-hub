import VoiceTypingShell from "./VoiceTypingShell";
import { LANGS, esc, mainLanguageNavHtml } from "./VoiceTypingPackPage";
import type { VoiceTypingPageData } from "./voiceTypingData";

const SITE_URL = "https://www.imptrax.com";

const cards = LANGS.map((l) => {
  const packNames = l.pack.languages.map((x) => x.native).join(", ");
  const size = l.pack.sizeMiB ? ` · ${l.pack.sizeMiB.toFixed(1)} MiB` : "";
  return `<a class="vt-hub-card" href="/voice-typing/languages/${l.slug}">
      <span class="vt-hub-native" lang="${l.code}">${esc(l.native)}</span>
      <span class="vt-hub-name">${esc(l.name)} · Voice Typing</span>
      <span class="vt-hub-meta">${esc(packNames)}${size}</span>
    </a>`;
}).join("");

const html = `
<section class="vt-hero">
  <div class="vt-container">
    <img class="vt-emblem" src="/voice-typing/assets/ImpTrax-Emblem.png" alt="ImpTrax emblem" width="72" height="72">
    <p class="vt-eyebrow">ImpTrax Voice Typing · Language packs</p>
    <h1>Voice typing in your language</h1>
    <p class="vt-hero-sub">38 downloadable language packs covering 73 languages — English (American and British), French, Italian, Russian, Urdu, Hindi, Arabic, Japanese, and languages from every region of the world. Pick your language to open its own page, written in that language. After a pack is downloaded, dictation is designed to work offline.*</p>
    <div class="vt-cta-row">
      <a class="vt-btn vt-btn-primary" href="https://github.com/ImpTrax/VoiceTyping-Releases/releases/latest/download/ImpTraxVoiceTyping-x64.exe">Download for Windows (x64)</a>
      <a class="vt-btn vt-btn-ghost" href="/voice-typing">About ImpTrax Voice Typing</a>
    </div>
  </div>
</section>
<section class="vt-section">
  <div class="vt-container">
    <p class="vt-kicker">All languages</p>
    <h2>Choose your language</h2>
    <p class="vt-lede">Each language has its own page in its own language. Packs group related languages into one download of roughly 29 to 38 MB, stored locally on your PC.</p>
    <div class="vt-hub-grid">${cards}</div>
  </div>
</section>
<div class="vt-container">
  <aside class="vt-disclaimer" aria-label="Third party technology attribution and disclaimer">
    <p>* Speech recognition in ImpTrax Voice Typing uses the upstream <a href="https://github.com/dkaraush/tinyasr">tinyasr engine by dkaraush</a> (Apache-2.0) and third-party speech-model assets from the <a href="https://huggingface.co/TelegramMessenger/TinyASR">TinyASR collection hosted on Hugging Face under TelegramMessenger</a>. The .NET integration, ImpTrax.TinyAsr.Net, is Apache-2.0 by ImpTrax. Voice activity detection uses Silero VAD (MIT). These engine and model assets are not owned or trained by ImpTrax, and ImpTrax is not affiliated with, sponsored by, or endorsed by dkaraush or Telegram Messenger. ImpTrax develops the Voice Typing application, its interface, integration, and packaging. Individual model files may carry their own license terms; review the license for the model you download. Recognition output can contain errors, and accuracy varies by language, accent, microphone, and environment. Always review and correct transcripts before relying on them. Third-party names belong to their respective owners.</p>
  </aside>
  <p class="vt-author-line">By <strong>Munawar Abadullah</strong>, ImpTrax Architecture · 30 December 2026</p>
</div>
${mainLanguageNavHtml()}`;

const VoiceTypingLanguagesPage = () => {
  const page: VoiceTypingPageData = {
    slug: "languages",
    title: "Voice Typing Language Packs for Windows | ImpTrax Voice Typing",
    description:
      "38 downloadable ImpTrax Voice Typing language packs, covering 73 languages. Pick your language to open its own page, written in that language.",
    crumbLabel: "Language packs",
    html,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "ImpTrax Voice Typing language pages",
      url: `${SITE_URL}/voice-typing/languages`,
      author: { "@type": "Person", name: "Munawar Abadullah" },
      publisher: { "@type": "Organization", name: "ImpTrax", url: SITE_URL },
      hasPart: LANGS.map((l) => ({
        "@type": "SoftwareApplication",
        name: `ImpTrax Voice Typing (${l.name})`,
        url: `${SITE_URL}/voice-typing/languages/${l.slug}`,
        operatingSystem: "Windows x64",
      })),
    },
  };
  return <VoiceTypingShell page={page} />;
};

export default VoiceTypingLanguagesPage;
