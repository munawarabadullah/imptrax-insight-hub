import html from "./content/voice-typing.html?raw";
import { INSTALLER_DOWNLOAD_URL } from "./installerRelease";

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
      "Speak naturally and type across Windows. ImpTrax Voice Typing by Munawar Abadullah offers 38 downloadable language packs, a Ctrl+Space dictation shortcut, and dictation designed to work offline after pack download.",
    crumbLabel: "ImpTrax Voice Typing",
    html,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "ImpTrax Voice Typing",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Windows x64",
      author: { "@type": "Person", name: "Munawar Abadullah" },
      publisher: { "@type": "Organization", name: "ImpTrax", url: SITE_URL },
      url: `${SITE_URL}/voice-typing`,
      downloadUrl: INSTALLER_DOWNLOAD_URL,
      description:
        "Windows desktop voice typing with 38 downloadable language packs and dictation designed to work offline after the selected pack is downloaded.",
      inLanguage: ["en", "fr", "it", "ru", "ur"],
    },
  },
];

export const getVoiceTypingPage = (slug: string) =>
  voiceTypingPages.find((p) => p.slug === slug);
