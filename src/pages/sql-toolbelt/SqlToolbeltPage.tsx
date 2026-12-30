import NotFound from "@/pages/NotFound";
import SqlToolbeltShell from "./SqlToolbeltShell";
import { getSqlToolbeltPage } from "./sqlToolbeltData";

interface SqlToolbeltPageProps {
  slug: string;
}

const SqlToolbeltPage = ({ slug }: SqlToolbeltPageProps) => {
  const page = getSqlToolbeltPage(slug);
  if (!page) return <NotFound />;
  return <SqlToolbeltShell page={page} />;
};

export default SqlToolbeltPage;
