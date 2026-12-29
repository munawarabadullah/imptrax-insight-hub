import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.imptrax.com";

interface RouteSEOEntry {
  title?: string;
  description?: string;
  noindex?: boolean;
  ogType?: "website" | "article";
  ogImage?: string;
  ogImageAlt?: string;
}

const ROUTE_SEO: Record<string, RouteSEOEntry> = {
"/": {
    description:
      "ImpTrax delivers AI, automation and data analytics for Financial Services, Healthcare and Real Estate. Enterprise solutions from a New York team.",
  },
"/ai-development-services": {
    title: "AI & Automation Services | ImpTrax AI Solutions",
    description:
      "ImpTrax builds generative AI, machine learning, MLOps, RPA, computer vision and NLP solutions for enterprise teams.",
  },
"/ai-consulting": {
    title: "AI Consulting Services | Expert AI Strategy | ImpTrax",
  },
"/ai-consulting-services": {
    title: "AI Consulting Services | ImpTrax",
    description:
      "AI consulting from ImpTrax: strategy, implementation and custom solutions delivered by specialists who ship production AI.",
  },
"/predictive-analytics": {
    title: "Predictive Analytics Solutions | ImpTrax",
    description:
      "ImpTrax builds forecasting, risk scoring and predictive models that turn your enterprise data into decisions you can act on.",
  },
"/why-to-use-predictive-analytics": {
    title: "Why Use Predictive Analytics | ImpTrax",
    description:
      "See why businesses adopt predictive analytics: better decisions, lower risk and optimized operations, with implementation guidance from ImpTrax.",
  },
"/real-estate-software": {
    title: "Real Estate Software Development | ImpTrax",
    description:
      "ImpTrax builds custom real estate software: property management, CRM, mobile apps and digital platforms for modern property professionals.",
  },
"/natural-language-processing": {
    title: "Natural Language Processing Services | ImpTrax",
    description:
      "ImpTrax NLP services turn text into insight: sentiment analysis, translation, chatbots and document processing for the enterprise.",
  },
"/hipaa-compliant": {
    title: "HIPAA Compliance Services | ImpTrax",
    description:
      "ImpTrax HIPAA compliance services cover risk assessments, policy development, staff training, auditing and secure tooling for healthcare.",
  },
"/machine-learning-development": {
    title: "Machine Learning Development | ImpTrax",
    description:
      "ImpTrax designs and ships custom machine learning models, from data pipelines to production MLOps, for finance, healthcare and real estate.",
  },
"/process-automation": {
    title: "Process Automation Solutions | ImpTrax",
    description:
      "Automate operations with ImpTrax: RPA, workflow automation and intelligent process design that cut costs and remove manual errors.",
  },
"/what-is-process-automation": {
    title: "What Is Process Automation? | ImpTrax Guide",
    description:
      "A plain-language guide to process automation: how it works, where RPA fits, and how businesses use it to save time and reduce errors.",
  },
"/robotic-process-automation": {
    title: "Robotic Process Automation (RPA) | ImpTrax",
    description:
      "ImpTrax RPA services automate repetitive back-office work with software robots, freeing your team for higher-value tasks.",
  },
"/workflow-optimization": {
    title: "Workflow Optimization Services | ImpTrax",
    description:
      "Streamline business workflows with ImpTrax: process mapping, bottleneck analysis and intelligent automation that speeds up delivery.",
  },
"/financial-workflow-process": {
    title: "Financial Workflow Process | ImpTrax",
    description:
      "Design, automate and control finance workflows: approvals, reconciliation and reporting with audit-ready automation from ImpTrax.",
  },
"/business-intelligence": {
    title: "Business Intelligence Solutions | ImpTrax",
    description:
      "ImpTrax BI services turn enterprise data into dashboards, reports and decisions, with analytics, visualization and governance built in.",
  },
"/data-analytics": {
    title: "Data Analytics Services | ImpTrax",
    description:
      "ImpTrax data analytics services cover warehousing, predictive analytics and real-time reporting that turn raw data into decisions.",
  },
"/data-migration": {
    title: "Data Migration Services | ImpTrax",
    description:
      "Migrate data with zero downtime and full integrity: ImpTrax plans, executes and validates transfers across clouds and databases.",
  },
"/data-warehouse-services": {
    title: "Data Warehouse Services | ImpTrax",
    description:
      "ImpTrax builds enterprise data warehouses: ETL pipelines, cloud migration and BI-ready models backed by 23 years of experience.",
  },
"/real-time-analytics": {
    title: "Real-Time Analytics Services | ImpTrax",
    description:
      "ImpTrax real-time analytics delivers live dashboards, instant alerts and streaming insight for faster operational decisions.",
  },
"/privacy-policy": {
    title: "Privacy Policy | ImpTrax",
  },
"/terms-of-service": {
    title: "Terms of Service | ImpTrax",
  },
"/cookie-policy": {
    title: "Cookie Policy | ImpTrax",
  },
"/case-studies": {
    title: "Case Studies | ImpTrax AI Success Stories",
  },
"/industry-trends": {
    title: "AI Industry Trends | ImpTrax",
    description:
      "Track AI industry trends and market shifts with ImpTrax analysis of emerging technology, automation and digital transformation.",
  },
"/knowledge-base": {
    title: "Knowledge Base | ImpTrax Resources",
  },
"/schedule-consultation": {
    title: "Schedule a Consultation | ImpTrax",
  },
"/contact": {
    title: "Contact ImpTrax | Schedule a Consultation",
    description:
      "Contact ImpTrax to schedule a consultation about AI, automation and data analytics for your organization.",
  },
"/banking-solutions": {
    title: "Banking Solutions | ImpTrax Digital Banking",
    description:
      "Modern banking software from ImpTrax: core systems, payments, risk analytics and compliance-ready digital platforms for financial institutions.",
  },
"/investment-management": {
    title: "Investment Management Solutions | ImpTrax",
    description:
      "ImpTrax builds investment operations platforms: portfolio analytics, risk modeling and automated reporting for asset managers.",
  },
"/risk-assessment": {
    title: "Risk Assessment Solutions | ImpTrax",
    description:
      "Comprehensive risk assessment for financial institutions: credit, market and operational risk modeling with real-time monitoring from ImpTrax.",
  },
"/compliance-management": {
    title: "Compliance Management Solutions | ImpTrax",
    description:
      "Master regulatory compliance with ImpTrax: automated monitoring, audit trails, policy management and risk controls for regulated industries.",
  },
"/revenue-cycle-management": {
    title: "Revenue Cycle Management | ImpTrax Healthcare",
    description:
      "Optimize healthcare revenue cycles with ImpTrax: claims, coding, denials and payment posting automation that protects your margins.",
  },
"/healthcare-automation": {
    title: "Healthcare Process Automation | ImpTrax",
    description:
      "ImpTrax healthcare automation streamlines clinical and administrative workflows with AI, cutting paperwork and improving patient outcomes.",
  },
"/ai-driven-transformation": {
    title: "AI-Driven Transformation | ImpTrax Healthcare",
    description:
      "Transform healthcare operations with ImpTrax AI: predictive analytics, intelligent automation and value-based care solutions.",
  },
"/real-estate-market-analysis": {
    title: "Real Estate Market Analysis | ImpTrax",
    description:
      "Dominate your market with AI-powered real estate market analysis from ImpTrax: pricing trends, demand signals and investment timing.",
  },
"/real-estate-investment-analysis": {
    title: "Real Estate Investment Analysis | ImpTrax",
    description:
      "Make smarter property investments with ImpTrax: data-driven ROI, IRR, cash-flow and risk analysis for every deal.",
  },
"/real-estate-property-analysis-with-ai": {
    title: "AI Property Analysis | ImpTrax Real Estate",
    description:
      "AI-powered property analysis from ImpTrax: valuations, comparable sales and market risk scored in seconds.",
  },
"/software-development-services": {
    title: "Software Development Services | ImpTrax",
    description:
      "Custom software development from ImpTrax: web, mobile, cloud and integration engineering for enterprise transformation.",
  },
"/ai-plus/ai-prompts-library": {
    title: "AI Prompt Library | ImpTrax AI Pulse",
    description:
      "Browse the ImpTrax AI prompt library: ready-to-use prompts for analysis, writing, automation and development workflows.",
  },
"/clients": {
    title: "Our Clients | ImpTrax",
    description:
      "See the global companies that trust ImpTrax across finance, healthcare and technology for AI, automation and transformation.",
  },
"/leadership": {
    title: "Leadership | ImpTrax",
    description:
      "Meet ImpTrax leadership, including CEO Munawar Abadullah, and the executives guiding AI, automation and data strategy.",
  },
"/our-history": {
    title: "Our History | ImpTrax",
    description:
      "Two decades of technology innovation at ImpTrax: milestones, growth and the projects that shaped our AI and data practice.",
  },
"/brandkit": {
    title: "Brand Kit | ImpTrax",
    description:
      "ImpTrax brand kit: emblem, two-tone wordmark, primary and secondary colors, typography, design tokens and usage rules.",
  },
"/team": {
    title: "Our Team | ImpTrax",
    description:
      "Meet the ImpTrax team: AI, automation and data experts with decades of experience across technology, healthcare and finance.",
  },
"/imptrax-health": {
    title: "ImpTrax Health | Healthcare AI Solutions",
    description:
      "ImpTrax Health brings AI to care operations: automation, analytics and compliant data handling for healthcare providers.",
  },
"/imptrax-technology": {
    title: "ImpTrax Technology | Engineering Capabilities",
    description:
      "ImpTrax Technology: the engineering practice behind our AI, automation and data platforms, and how we build them.",
  },
"/insight": {
    title: "Insight | ImpTrax AI and Technology Analysis",
    description:
      "ImpTrax Insight: analysis of AI, automation and data for executives, with practical guidance and industry perspective.",
  },
"/admin": {
    title: "Admin | ImpTrax",
    description: "Internal ImpTrax administration area.",
    noindex: true,
  },
"/dashboard": {
    title: "Dashboard | ImpTrax",
    description: "Internal ImpTrax administration area.",
    noindex: true,
  },
  "/urdu-dictator": {
    title: "Urdu Voice Typing for Windows – Free Urdu Speech to Text | ImpTrax",
    description:
      "Free Urdu voice typing for Windows 10/11. ImpTrax Urdu Dictator turns spoken Urdu, mixed Urdu-English and English into text in any app. Works offline and keeps your voice private.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    ogImageAlt: "ImpTrax Urdu Dictator: Urdu voice typing for Windows, free and offline",
  },
  "/urdu-dictator/urdu-voice-typing-windows": {
    title: "Urdu Voice Typing for PC: How to Type Urdu by Voice on Windows",
    description:
      "Step-by-step guide to Urdu voice typing on a Windows PC. Install the free ImpTrax Urdu Dictator, download the Urdu model, then hold Ctrl+Pause and speak Urdu in Word or any app.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    ogImageAlt: "ImpTrax Urdu Dictator: Urdu voice typing for Windows, free and offline",
  },
  "/urdu-dictator/urdu-speech-to-text-offline": {
    title: "Offline Urdu Speech to Text for Windows – Private Voice Typing",
    description:
      "Offline Urdu speech to text on your own PC. ImpTrax Urdu Dictator runs Whisper locally, works without internet after a one-time model download, and keeps recordings private.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    ogImageAlt: "ImpTrax Urdu Dictator: Urdu voice typing for Windows, free and offline",
  },
  "/urdu-dictator/urdu-english-mixed-dictation": {
    title: "Mixed Urdu-English Dictation on Windows | ImpTrax Urdu Dictator",
    description:
      "Dictate Urdu, English or mixed Urdu-English speech on Windows. ImpTrax Urdu Dictator handles code-switching with the Whisper Urdu Turbo model. Free and offline.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    ogImageAlt: "ImpTrax Urdu Dictator: Urdu voice typing for Windows, free and offline",
  },
  "/urdu-dictator/best-urdu-voice-typing-apps-pc": {
    title: "Best Urdu Voice Typing for PC: Options Compared (2026)",
    description:
      "Compare Urdu voice typing options for PC: Google Docs voice typing, Windows voice typing, Word Dictate, Gboard and the free ImpTrax Urdu Dictator. Facts linked to official sources.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    ogImageAlt: "ImpTrax Urdu Dictator: Urdu voice typing for Windows, free and offline",
  },
  "/urdu-dictator/faq": {
    title: "ImpTrax Urdu Dictator FAQ: Free Urdu Voice Typing for Windows",
    description:
      "Answers about ImpTrax Urdu Dictator: is it free, does it work offline, privacy, Ctrl+Pause shortcut, mixed Urdu-English, system requirements and the SmartScreen warning.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    ogImageAlt: "ImpTrax Urdu Dictator: Urdu voice typing for Windows, free and offline",
  },
  "/urdu-dictator/urdu-voice-typing-for-diaspora-and-students": {
    title: "Urdu Voice Typing for Diaspora Families and Students | ImpTrax",
    description:
      "Bol kar Urdu likhein: speak Urdu and get Urdu text on Windows. A free voice typing app for diaspora families, students and anyone who finds the Urdu keyboard slow.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    ogImageAlt: "ImpTrax Urdu Dictator: Urdu voice typing for Windows, free and offline",
  },
};

const DEFAULT_OG_IMAGE = "https://www.imptrax.com/imptrax-emblem.png";
const DEFAULT_OG_IMAGE_ALT =
  "ImpTrax - AI Development, Data Analytics, and Business Intelligence Solutions";

const NOT_FOUND_SEO: RouteSEOEntry = {
  title: "Page Not Found | ImpTrax",
  description:
    "The page you are looking for does not exist. Explore ImpTrax AI, automation and data services, or return to the homepage.",
  noindex: true,
};

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

const RouteSEO = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname !=="/" ? pathname.replace(/\/+$/, "") :"/";
    const lower = path.toLowerCase();
    const prefixEntry: RouteSEOEntry | undefined =
      lower.startsWith("/insight") || lower.startsWith("/plan") || lower.startsWith("/intelligence-hub")
        ? {}
        : undefined;
    const entry: RouteSEOEntry = ROUTE_SEO[path] ?? ROUTE_SEO[lower] ?? prefixEntry ?? NOT_FOUND_SEO;

    // Runs after the page's own effects so page-set values are mirrored correctly.
    const timer = window.setTimeout(() => {
      if (entry.title) document.title = entry.title;
      if (entry.description) setMeta("name", "description", entry.description);

      const title = entry.title ?? document.title;
      const description =
        entry.description ??
        document.head.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ??
        "";

      const canonical = `${SITE_URL}${path ==="/" ?"/" : path}`;
      const ogImage = entry.ogImage ?? DEFAULT_OG_IMAGE;
      const ogImageAlt = entry.ogImageAlt ?? DEFAULT_OG_IMAGE_ALT;
      setCanonical(canonical);
      setMeta("property", "og:url", canonical);
      setMeta("property", "og:title", title);
      setMeta("property", "og:description", description);
      setMeta("property", "og:type", entry.ogType ?? "website");
      setMeta("property", "og:site_name", "ImpTrax");
      setMeta("property", "og:image", ogImage);
      setMeta("property", "og:image:alt", ogImageAlt);
      setMeta("name", "twitter:card", "summary_large_image");
      setMeta("name", "twitter:site", "@ImpTrax");
      setMeta("name", "twitter:title", title);
      setMeta("name", "twitter:description", description);
      setMeta("name", "twitter:image", ogImage);
      setMeta("name", "twitter:image:alt", ogImageAlt);
      setMeta("name", "robots", entry.noindex ? "noindex, nofollow" : "index, follow");
    }, 0);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
};

export default RouteSEO;
