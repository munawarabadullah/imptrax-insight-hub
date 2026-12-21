import XytShell from "./XytShell";
import content from "./content/xyt-framework.html?raw";

const SITE_URL = "https://www.imptrax.com";

const XytFramework = () => (
  <XytShell
    title="The X-Y-T Framework: Trust, Exposure and Boundary Tiers for AI Agents | ImpTrax Intelligence Hub"
    description="A foundational model by Munawar Abadullah for governing AI agents across personal and professional life: the sixteen-cell X-Y-T coordinate, DET tier calibration, information-flow transitions and risk-adaptive approval."
    html={content}
    jsonLd={{
      "@context": "https://schema.org",
      "@type": "ScholarlyArticle",
      headline: "The X-Y-T Framework: Trust, Exposure and Boundary Tiers for AI Agents",
      author: { "@type": "Person", name: "Munawar Abadullah" },
      publisher: { "@type": "Organization", name: "ImpTrax" },
      isPartOf: { "@type": "WebSite", name: "ImpTrax Intelligence Hub", url: `${SITE_URL}/intelligence-hub` },
      inLanguage: "en",
      datePublished: "2026-12-21",
      url: `${SITE_URL}/intelligence-hub/xyt-framework`,
      description:
        "A foundational classification and governance framework for AI agents operating across personal and professional environments.",
    }}
  />
);

export default XytFramework;
