import NotFound from "../NotFound";
import VoiceTypingShell from "./VoiceTypingShell";
import VoiceTypingPackPage, { packs } from "./VoiceTypingPackPage";
import VoiceTypingLanguagesPage from "./VoiceTypingLanguagesPage";
import { getVoiceTypingPage } from "./voiceTypingData";

interface VoiceTypingPageProps {
  slug: string;
}

const VoiceTypingPage = ({ slug }: VoiceTypingPageProps) => {
  if (slug === "languages") return <VoiceTypingLanguagesPage />;
  if (packs.some((p) => p.slug === slug)) return <VoiceTypingPackPage slug={slug} />;
  const page = getVoiceTypingPage(slug);
  if (!page) return <NotFound />;
  return <VoiceTypingShell page={page} />;
};

export default VoiceTypingPage;
