import NotFound from "@/pages/NotFound";
import TinyAsrDotnetShell from "./TinyAsrDotnetShell";
import { getTinyAsrDotnetPage } from "./tinyAsrDotnetData";

interface TinyAsrDotnetPageProps {
  slug: string;
}

const TinyAsrDotnetPage = ({ slug }: TinyAsrDotnetPageProps) => {
  const page = getTinyAsrDotnetPage(slug);
  if (!page) return <NotFound />;
  return <TinyAsrDotnetShell page={page} />;
};

export default TinyAsrDotnetPage;
