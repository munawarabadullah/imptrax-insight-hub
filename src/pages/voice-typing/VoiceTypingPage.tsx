import NotFound from "../NotFound";
import VoiceTypingShell from "./VoiceTypingShell";
import { getVoiceTypingPage } from "./voiceTypingData";

interface VoiceTypingPageProps {
  slug: string;
}

const VoiceTypingPage = ({ slug }: VoiceTypingPageProps) => {
  const page = getVoiceTypingPage(slug);
  if (!page) return <NotFound />;
  return <VoiceTypingShell page={page} />;
};

export default VoiceTypingPage;
