import XytShell from "./XytShell";
import content from "./content/xyt-technical-architecture.html?raw";

const SITE_URL = "https://www.imptrax.com";

const XytTechnicalArchitecture = () => (
  <XytShell
    title="The X-Y-T Technical Architecture: Implementing Agent Governance | ImpTrax Intelligence Hub"
    description="Reference architecture for X-Y-T: components, request schema, policy precedence, decision lifecycle, delegation, derived-data controls, fail-closed behaviour and conformance tests. By Munawar Abadullah."
    html={content}
    jsonLd={{
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "The X-Y-T Technical Architecture",
      author: { "@type": "Person", name: "Munawar Abadullah" },
      publisher: { "@type": "Organization", name: "ImpTrax" },
      isPartOf: { "@type": "WebSite", name: "ImpTrax Intelligence Hub", url: `${SITE_URL}/intelligence-hub` },
      inLanguage: "en",
      datePublished: "2026-12-21",
      url: `${SITE_URL}/intelligence-hub/xyt-technical-architecture`,
      description:
        "A reference architecture for implementing X-Y-T classification, contextual authorization and information-flow controls in agent systems.",
    }}
  />
);

export default XytTechnicalArchitecture;
