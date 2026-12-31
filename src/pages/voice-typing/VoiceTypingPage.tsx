import { Navigate } from "react-router-dom";
import NotFound from "../NotFound";
import VoiceTypingShell from "./VoiceTypingShell";
import VoiceTypingPackPage, { LANG_BY_SLUG, LEGACY_SLUGS, mainLanguageNavHtml } from "./VoiceTypingPackPage";
import VoiceTypingLanguagesPage from "./VoiceTypingLanguagesPage";
import { VoiceTypingHowToPage, VoiceTypingComparePage } from "./VoiceTypingStandalonePages";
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
  if (slug in LANG_BY_SLUG) return <VoiceTypingPackPage slug={slug} />;
  const page = getVoiceTypingPage(slug);
  if (!page) return <NotFound />;
  if (slug === "") {
    return <VoiceTypingShell page={{ ...page, html: page.html + mainLanguageNavHtml() }} />;
  }
  return <VoiceTypingShell page={page} />;
};

export default VoiceTypingPage;
