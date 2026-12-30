import html from "./content/voice-typing.html?raw";

export interface VoiceTypingPageData {
  slug: string;
  title: string;
  description: string;
  crumbLabel: string;
  html: string;
  jsonLd: object;
  lang?: string;
}

const SITE_URL = "https://www.imptrax.com";

export const voiceTypingPages: VoiceTypingPageData[] = [
  {
    slug: "",
    title: "ImpTrax Voice Typing for Windows | ImpTrax",
    description:
      "Speak naturally and type across Windows. ImpTrax Voice Typing by Munawar Abadullah offers 38 downloadable language packs, a Ctrl+Pause dictation shortcut, and dictation designed to work offline after pack download.",
    crumbLabel: "ImpTrax Voice Typing",
    html,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "ImpTrax Voice Typing",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Windows x64",
      softwareVersion: "0.1.0.0",
      author: { "@type": "Person", name: "Munawar Abadullah" },
      publisher: { "@type": "Organization", name: "ImpTrax", url: SITE_URL },
      url: `${SITE_URL}/voice-typing`,
      downloadUrl:
        "https://github.com/ImpTrax/VoiceTyping-Releases/releases/latest/download/ImpTraxVoiceTyping-x64.exe",
      description:
        "Windows desktop voice typing with 38 downloadable language packs and dictation designed to work offline after the selected pack is downloaded.",
      inLanguage: ["en", "fr", "it", "ru", "ur"],
    },
  },
];

export const getVoiceTypingPage = (slug: string) =>
  voiceTypingPages.find((p) => p.slug === slug);
