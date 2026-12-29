import NotFound from "../NotFound";
import UrduDictatorShell from "./UrduDictatorShell";
import { getUrduDictatorPage } from "./urduDictatorData";

interface UrduDictatorPageProps {
  slug: string;
}

const UrduDictatorPage = ({ slug }: UrduDictatorPageProps) => {
  const page = getUrduDictatorPage(slug);
  if (!page) return <NotFound />;
  return <UrduDictatorShell page={page} />;
};

export default UrduDictatorPage;
