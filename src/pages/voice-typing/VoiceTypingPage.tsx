import { Navigate } from "react-router-dom";
import NotFound from "../NotFound";
import VoiceTypingShell from "./VoiceTypingShell";
import VoiceTypingPackPage, { packs, LEGACY_SLUGS } from "./VoiceTypingPackPage";
import VoiceTypingLanguagesPage from "./VoiceTypingLanguagesPage";
import {
  VoiceTypingLanguagePage,
  VoiceTypingHowToPage,
  VoiceTypingComparePage,
  LANG_TO_CODE,
} from "./VoiceTypingStandalonePages";
import { getVoiceTypingPage } from "./voiceTypingData";

interface VoiceTypingPageProps {
  slug: string;
}

const VoiceTypingPage = ({ slug }: VoiceTypingPageProps) => {
  if (slug in LEGACY_SLUGS) {
    return <Navigate to={`/voice-typing/languages/${LEGACY_SLUGS[slug]}`} replace />;
  }
  if (slug === "languages") return <VoiceTypingLanguagesPage />;
  if (slug === "how-to") return <VoiceTypingHowToPage />;
  if (slug === "compare") return <VoiceTypingComparePage />;
  if (slug in LANG_TO_CODE) return <VoiceTypingLanguagePage langCode={LANG_TO_CODE[slug]} />;
  if (packs.some((p) => p.slug === slug)) return <VoiceTypingPackPage slug={slug} />;
  const page = getVoiceTypingPage(slug);
  if (!page) return <NotFound />;
  return <VoiceTypingShell page={page} />;
};

export default VoiceTypingPage;
