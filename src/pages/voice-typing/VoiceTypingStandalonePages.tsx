import VoiceTypingShell from "./VoiceTypingShell";
import { packs, packI18n, packUi, disclaimerHtml, type PackStrings, type PackUiStrings } from "./VoiceTypingPackPage";
import type { VoiceTypingPageData } from "./voiceTypingData";

const SITE_URL = "https://www.imptrax.com";
const INSTALLER_URL =
  "https://github.com/ImpTrax/VoiceTyping-Releases/releases/latest/download/ImpTraxVoiceTyping-x64.exe";
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const DISCLAIMER = `<aside class="vt-disclaimer" aria-label="Third party technology attribution and disclaimer">
    <p>* Speech recognition in ImpTrax Voice Typing uses the upstream <a href="https://github.com/dkaraush/tinyasr">tinyasr engine by dkaraush</a> (Apache-2.0) and third-party speech-model assets from the <a href="https://huggingface.co/TelegramMessenger/TinyASR">TinyASR collection hosted on Hugging Face under TelegramMessenger</a>. The .NET integration, ImpTrax.TinyAsr.Net, is Apache-2.0 by ImpTrax. Voice activity detection uses Silero VAD (MIT). These engine and model assets are not owned or trained by ImpTrax, and ImpTrax is not affiliated with, sponsored by, or endorsed by dkaraush or Telegram Messenger. ImpTrax develops the Voice Typing application, its interface, integration, and packaging. Individual model files may carry their own license terms; review the license for the model you download. Recognition output can contain errors, and accuracy varies by language, accent, microphone, and environment. Always review and correct transcripts before relying on them, and do not use this tool as the sole method for safety-critical, legal, medical, or financial records. Third-party names belong to their respective owners.</p>
  </aside>`;

/** Standalone per-language pages for languages that share a pack with another lead language. */
export const LANG_TO_PACK: Record<string, string> = {
  italian: "english-spanish-italian-portuguese",
  german: "french-german",
  portuguese: "english-spanish-italian-portuguese",
};
export const LANG_TO_CODE: Record<string, string> = {
  italian: "it",
  german: "de",
  portuguese: "pt",
};
const SLUG_BY_CODE: Record<string, string> = {
  it: "italian",
  de: "german",
  pt: "portuguese",
};

export const VoiceTypingLanguagePage = ({ langCode }: { langCode: string }) => {
  const t = (packI18n as Record<string, PackStrings>)[langCode];
  const ui = (packUi as Record<string, PackUiStrings>)[langCode];
  const basePack = packs.find((p) => p.slug === LANG_TO_PACK[SLUG_BY_CODE[langCode]]);
  if (!t || !basePack || !ui) return null;
  const pack = { ...basePack, lead: langCode };
  const lead = pack.languages.find((l) => l.code === langCode) ?? pack.languages[0];
  const langNames = pack.languages.map((l) => l.native).join(", ");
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
  const html = `
<section class="vt-hero" lang="${langCode}" dir="${t.dir}"><div class="vt-container">
  <img class="vt-emblem" src="/voice-typing/assets/ImpTrax-Emblem.png" alt="ImpTrax emblem" width="72" height="72">
  <p class="vt-eyebrow">ImpTrax Voice Typing · ${esc(lead.native)} · ${esc(lead.name)}</p>
  <h1>${esc(t.heroTitle)}</h1>
  <p class="vt-hero-sub">${esc(t.heroSub)}</p>
  <div class="vt-cta-row"><a class="vt-btn vt-btn-primary" href="${INSTALLER_URL}">${esc(t.downloadBtn)}</a><a class="vt-btn vt-btn-ghost" href="/voice-typing/languages">${esc(ui.allPacks)}</a></div>
  <p class="vt-meta">ImpTrax Voice Typing 0.1.0.0 · Windows x64 · ${esc(t.offlineNote)}</p>
</div></section>
<section class="vt-section" lang="${langCode}" dir="${t.dir}"><div class="vt-container">
  <p class="vt-kicker">${esc(t.howTitle)}</p><h2>${esc(t.howTitle)}</h2>
  <div class="vt-steps">
    <div class="vt-step"><span class="vt-step-num">1</span><h3>${esc(t.s1t)}</h3><p>${esc(t.s1d)}</p></div>
    <div class="vt-step"><span class="vt-step-num">2</span><h3>${esc(t.s2t)}</h3><p>${esc(t.s2d)}</p></div>
    <div class="vt-step"><span class="vt-step-num">3</span><h3>${esc(t.s3t)}</h3><p>${esc(t.s3d)}</p></div>
  </div>
  <h2>${esc(t.packTitle)}</h2>
  <p class="vt-lede">${esc(t.packIntro)} ${esc(langNames)}.</p>
  <h3 class="vt-pack-subtitle">${esc(t.includes)}</h3>
  <ul class="vt-pack-includes">${includes}</ul>
</div></section>
<section class="vt-section vt-band" lang="${langCode}" dir="${t.dir}"><div class="vt-container">
  <p class="vt-kicker">${esc(t.faqTitle)}</p><h2>${esc(t.faqTitle)}</h2>
  <div class="vt-faq">
    <details><summary>${esc(t.q1)}</summary><p>${esc(t.a1)}</p></details>
    <details><summary>${esc(t.q2)}</summary><p>${esc(t.a2)}</p></details>
    <details><summary>${esc(t.q3)}</summary><p>${esc(t.a3)}</p></details>
  </div>
  <h2>${esc(t.otherTitle)}</h2>
  <div class="vt-pack-chip-row">${others}<a class="vt-pack-chip" href="/voice-typing/languages">${esc(ui.allShort)}</a></div>
</div></section>
<div class="vt-container" dir="${t.dir}">
  <aside class="vt-disclaimer" aria-label="Third party technology attribution and disclaimer"><p>${disclaimerHtml(ui)}</p></aside>
  <p class="vt-author-line">${esc(ui.byline)}</p>
</div>`;
  const pageSlug = `languages/${SLUG_BY_CODE[langCode]}`;
  const page: VoiceTypingPageData = {
    slug: pageSlug,
    title: `${lead.native} Voice Typing for Windows (${lead.name}) | ImpTrax Voice Typing`,
    description: `${t.heroSub} Download ImpTrax Voice Typing for Windows (x64), version 0.1.0.0.`,
    crumbLabel: lead.native,
    lang: langCode,
    html,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `ImpTrax Voice Typing (${lead.name} pack)`,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Windows x64",
      softwareVersion: "0.1.0.0",
      author: { "@type": "Person", name: "Munawar Abadullah" },
      publisher: { "@type": "Organization", name: "ImpTrax", url: SITE_URL },
      url: `${SITE_URL}/voice-typing/${pageSlug}`,
      downloadUrl: INSTALLER_URL,
      inLanguage: pack.languages.map((l) => l.code),
      description: t.heroSub,
    },
  };
  return <VoiceTypingShell page={page} />;
};

export const VoiceTypingHowToPage = () => {
  const html = `
<section class="vt-hero"><div class="vt-container">
  <img class="vt-emblem" src="/voice-typing/assets/ImpTrax-Emblem.png" alt="ImpTrax emblem" width="72" height="72">
  <p class="vt-eyebrow">ImpTrax Voice Typing · How-to guide</p>
  <h1>How to dictate with ImpTrax Voice Typing</h1>
  <p class="vt-hero-sub">From install to your first sentence: pick a language pack, hold Ctrl+Pause and speak, then review the transcript before you send it. Works in the Playground first, then in your everyday Windows apps.</p>
  <div class="vt-cta-row"><a class="vt-btn vt-btn-primary" href="${INSTALLER_URL}">Download for Windows (x64)</a><a class="vt-btn vt-btn-ghost" href="/voice-typing/languages">Browse 38 language packs</a></div>
</div></section>
<section class="vt-section"><div class="vt-container">
  <p class="vt-kicker">Step by step</p><h2>Install, choose a language, speak</h2>
  <div class="vt-steps">
    <div class="vt-step"><span class="vt-step-num">1</span><h3>Install and pick your pack</h3><p>Run the installer, open the app, and choose <strong>Change model</strong> on the General page. Download the pack for your language once (about 29 to 38 MB). The model then lives on your PC.</p></div>
    <div class="vt-step"><span class="vt-step-num">2</span><h3>Practice in the Playground</h3><p>Open <strong>Playground</strong>, press <strong>Record</strong>, speak a sentence, then <strong>Finish</strong> to transcribe or <strong>Cancel</strong> to discard. Edit the transcript in the box to see how it handles your voice.</p></div>
    <div class="vt-step"><span class="vt-step-num">3</span><h3>Dictate anywhere</h3><p>Focus any text field, hold <kbd>Ctrl</kbd>+<kbd>Pause</kbd>, speak, and release. Double-tap for hands-free dictation, press the shortcut again to finish, and press <kbd>Esc</kbd> to discard. Sessions are limited to five minutes.</p></div>
  </div>
  <figure class="vt-shot"><img src="/voice-typing/assets/voice-typing-main.png" alt="ImpTrax Voice Typing General page with model, language, microphone, and shortcut settings"><figcaption>General settings: model pack, dictation language, microphone, and the Ctrl+Pause shortcut.</figcaption></figure>
  <figure class="vt-shot"><img src="/voice-typing/assets/voice-typing-recording.png" alt="Playground recording state with Finish and Cancel controls"><figcaption>While recording, Finish transcribes and Cancel discards.</figcaption></figure>
</div></section>
<section class="vt-section vt-band"><div class="vt-container">
  <p class="vt-kicker">Reference</p><h2>Shortcut and settings that matter</h2>
  <div class="vt-table-wrap"><table>
    <thead><tr><th>Action</th><th>How</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><th>Hold to talk</th><td>Hold Ctrl+Pause, speak, release</td><td>Release finishes and transcribes</td></tr>
      <tr><th>Hands-free</th><td>Double-tap Ctrl+Pause, speak, press once more to finish</td><td>Good for longer passages</td></tr>
      <tr><th>Discard</th><td>Esc during dictation</td><td>Nothing is entered</td></tr>
      <tr><th>Change shortcut</th><td>General page, Change Shortcut</td><td>Useful if Ctrl+Pause conflicts with another tool</td></tr>
      <tr><th>Microphone</th><td>General page microphone selector plus Refresh microphones</td><td>System default is preselected</td></tr>
      <tr><th>Language</th><td>Change model, download a pack, then set Dictation language</td><td>One pack download covers its grouped languages</td></tr>
    </tbody>
  </table></div>
  <h2>Optional output helpers</h2>
  <p class="vt-lede">On the Experimental page, all off by default: live text preview while you speak; spoken formatting (“new line”, “open quote”); spoken symbols (“comma”, “hashtag”); filler-word removal for “um” and “uh” without an AI model; and tech-term spelling such as API and GitHub. Turn them on one at a time and practice in the Playground first.</p>
  <figure class="vt-shot"><img src="/voice-typing/assets/voice-typing-experimental.png" alt="Experimental page with live preview, spoken formatting, spoken symbols, filler word removal, and tech terms toggles"><figcaption>Experimental output options in the installed app.</figcaption></figure>
</div></section>
<section class="vt-section"><div class="vt-container">
  <p class="vt-kicker">Troubleshooting</p><h2>When something does not work</h2>
  <div class="vt-faq">
    <details><summary>“No speech detected” after Finish</summary><p>The microphone did not pick up speech. Check the selected microphone in General settings, move closer to the mic, and try the Playground again. In QA, speaker-played test audio did not reach the selected microphone, which produced this message; a human voice at the microphone works.</p></details>
    <details><summary>The shortcut does nothing in an app</summary><p>Make sure a text field has focus, dictation is enabled on the General page, and no other tool is capturing Ctrl+Pause. Change the shortcut in settings if it conflicts.</p></details>
    <details><summary>Wrong language comes out</summary><p>Confirm the downloaded pack includes your language and that Dictation language matches what you spoke. Accents and dialects affect results; review every transcript.</p></details>
    <details><summary>Does it work offline?</summary><p>After your pack is downloaded, dictation is designed to work offline.* Installing, downloading packs, and checking for updates use the network when you run them.</p></details>
    <details><summary>How do I update?</summary><p>Open the app and use Check for updates on the General page. It reports whether you already have the latest version.</p></details>
  </div>
  <p class="vt-small">Interface images on this page are recreations rendered from the installed app with sample transcript text.</p>
</div></section>
<div class="vt-container">${DISCLAIMER}
  <p class="vt-author-line">By <strong>Munawar Abadullah</strong>, ImpTrax Architecture · 30 December 2026</p>
</div>`;
  const page: VoiceTypingPageData = {
    slug: "how-to",
    title: "How to Use ImpTrax Voice Typing on Windows | ImpTrax",
    description:
      "Step-by-step guide to ImpTrax Voice Typing: install, choose a language pack, hold Ctrl+Pause and speak, review the transcript, and troubleshoot common issues.",
    crumbLabel: "How to dictate",
    html,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to dictate with ImpTrax Voice Typing on Windows",
      author: { "@type": "Person", name: "Munawar Abadullah" },
      publisher: { "@type": "Organization", name: "ImpTrax", url: SITE_URL },
      step: [
        { "@type": "HowToStep", name: "Install and pick a language pack", text: "Run the installer, open Change model, and download your language pack once." },
        { "@type": "HowToStep", name: "Practice in the Playground", text: "Press Record, speak, then Finish to transcribe or Cancel to discard." },
        { "@type": "HowToStep", name: "Dictate anywhere", text: "Focus a text field, hold Ctrl+Pause and speak, release to finish. Esc discards." },
      ],
    },
  };
  return <VoiceTypingShell page={page} />;
};

export const VoiceTypingComparePage = () => {
  const html = `
<section class="vt-hero"><div class="vt-container">
  <img class="vt-emblem" src="/voice-typing/assets/ImpTrax-Emblem.png" alt="ImpTrax emblem" width="72" height="72">
  <p class="vt-eyebrow">ImpTrax Voice Typing · Comparison</p>
  <h1>ImpTrax Voice Typing vs. the alternatives</h1>
  <p class="vt-hero-sub">An honest, documentation-based comparison with Windows Voice Typing, Windows Voice Access, Wispr Flow, Voice In, and Dragon. No accuracy or speed superiority is claimed for any product, including ours.</p>
  <div class="vt-cta-row"><a class="vt-btn vt-btn-primary" href="${INSTALLER_URL}">Download for Windows (x64)</a><a class="vt-btn vt-btn-ghost" href="/voice-typing/how-to">How dictation works</a></div>
</div></section>
<section class="vt-section"><div class="vt-container">
  <p class="vt-kicker">Comparison</p><h2>Side by side, from public documentation</h2>
  <div class="vt-table-wrap"><table>
    <thead><tr><th></th><th>ImpTrax Voice Typing</th><th>Windows Voice Typing</th><th>Windows Voice Access</th><th>Wispr Flow</th><th>Voice In</th><th>Dragon Professional</th></tr></thead>
    <tbody>
      <tr><th>Form</th><td>Windows desktop app</td><td>Built into Windows (Win+H)</td><td>Built into Windows 11</td><td>Desktop and mobile app</td><td>Browser extension</td><td>Windows professional app</td></tr>
      <tr><th>Trigger</th><td>Hold Ctrl+Pause; double-tap hands-free</td><td>Win+H in a text field</td><td>Voice commands</td><td>App shortcut</td><td>Browser toolbar button</td><td>Microphone and commands</td></tr>
      <tr><th>Languages</th><td>38 downloadable packs, dozens of languages</td><td>Many languages (Microsoft list)</td><td>Command languages incl. English, French, German, Spanish</td><td>100+ dictation languages (vendor docs)</td><td>50+ languages (vendor page)</td><td>Professional language support by offer</td></tr>
      <tr><th>Offline</th><td>Designed to work offline after pack download*</td><td>Online recognition (Microsoft docs)</td><td>Works offline (Microsoft docs)</td><td>Internet required for transcription (vendor docs)</td><td>Internet required (vendor FAQ)</td><td>Desktop recognition by offer</td></tr>
      <tr><th>Text cleanup</th><td>Optional spoken punctuation, filler removal, tech terms</td><td>Basic dictation formatting</td><td>Voice control editing</td><td>AI cleanup features (vendor docs)</td><td>Basic dictation</td><td>Professional editing, macros, custom vocabulary</td></tr>
      <tr><th>Best for</th><td>Windows users who want a dedicated app, pack choice, and offline dictation after setup</td><td>Zero-install built-in dictation</td><td>Full voice control of the PC</td><td>Polished cross-platform dictation</td><td>Dictating into websites</td><td>Professional, vocabulary-driven workflows</td></tr>
    </tbody>
  </table></div>
  <p class="vt-small">Summarized from vendor documentation available in December 2026. Features, language lists, pricing, and offline behavior change over time; check each vendor for current details. ImpTrax Voice Typing capabilities described here were exercised in the installed app on 30 December 2026.</p>
</div></section>
<section class="vt-section vt-band"><div class="vt-container">
  <p class="vt-kicker">How to choose</p><h2>Pick by the job, not by hype</h2>
  <div class="vt-feature-grid">
    <div class="vt-feature"><h3>Choose ImpTrax Voice Typing if…</h3><p>…you want a dedicated Windows app with a simple hold-to-talk shortcut, a pack for your language (including regional languages), experimental spoken punctuation and filler-word removal, and dictation designed to keep working offline after your pack is downloaded.*</p></div>
    <div class="vt-feature"><h3>Choose the built-in Windows tools if…</h3><p>…you want zero installation. Win+H covers everyday dictation, and Voice Access covers full PC voice control, including offline commands in its supported languages.</p></div>
    <div class="vt-feature"><h3>Choose Wispr Flow or Voice In if…</h3><p>…you want polished cross-platform cleanup (Wispr Flow) or dictation inside web pages through a browser extension (Voice In), and you are comfortable with their internet-based transcription.</p></div>
    <div class="vt-feature"><h3>Choose Dragon if…</h3><p>…you need mature professional workflows: custom vocabulary, macros, and enterprise-grade recognition, and you accept its licensing.</p></div>
  </div>
  <h2>Our fair-test commitment</h2>
  <p class="vt-lede">We have not run head-to-head accuracy tests, so we claim none. A fair comparison would use the same PC, microphone, room, recorded speech, language, and test text for every product, then measure word error rate, latency, and correction time with exact versions recorded. If we publish measured comparisons in future, the protocol and raw results will be published with them.</p>
  <figure class="vt-shot"><img src="/voice-typing/assets/voice-typing-playground.png" alt="ImpTrax Voice Typing Playground with a finished transcript"><figcaption>The Playground result screen. Interface recreation with sample transcript text.</figcaption></figure>
</div></section>
<div class="vt-container">${DISCLAIMER}
  <p class="vt-author-line">By <strong>Munawar Abadullah</strong>, ImpTrax Architecture · 30 December 2026</p>
</div>`;
  const page: VoiceTypingPageData = {
    slug: "compare",
    title: "ImpTrax Voice Typing vs Windows Voice Typing, Wispr Flow and More | ImpTrax",
    description:
      "Honest comparison of ImpTrax Voice Typing with Windows Voice Typing, Windows Voice Access, Wispr Flow, Voice In, and Dragon, based on public documentation. No superiority claims.",
    crumbLabel: "Comparison",
    html,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "ImpTrax Voice Typing vs. the alternatives",
      author: { "@type": "Person", name: "Munawar Abadullah" },
      publisher: { "@type": "Organization", name: "ImpTrax", url: SITE_URL },
      url: `${SITE_URL}/voice-typing/compare`,
      inLanguage: "en",
    },
  };
  return <VoiceTypingShell page={page} />;
};
