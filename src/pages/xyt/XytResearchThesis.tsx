import XytShell from "./XytShell";
import content from "./content/xyt-research-thesis.html?raw";

const SITE_URL = "https://www.imptrax.com";

const XytResearchThesis = () => (
  <XytShell
    title="The X-Y-T Research Thesis: A Testable Governance Proposition for Autonomous Agents | ImpTrax Intelligence Hub"
    description="Formal model, research hypotheses, design-science methodology and a four-part experimental programme for the X-Y-T framework, by Munawar Abadullah."
    html={content}
    jsonLd={{
      "@context": "https://schema.org",
      "@type": "ScholarlyArticle",
      headline: "The X-Y-T Research Thesis",
      author: { "@type": "Person", name: "Munawar Abadullah" },
      publisher: { "@type": "Organization", name: "ImpTrax" },
      isPartOf: { "@type": "WebSite", name: "ImpTrax Intelligence Hub", url: `${SITE_URL}/intelligence-hub` },
      inLanguage: "en",
      datePublished: "2026-12-21",
      url: `${SITE_URL}/intelligence-hub/xyt-research-thesis`,
      description:
        "A design-science research programme for context-aware governance of autonomous AI agents across personal and professional environments.",
    }}
  />
);

export default XytResearchThesis;
