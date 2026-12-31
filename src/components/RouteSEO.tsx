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
  "/voice-typing": {
    title: "ImpTrax Voice Typing for Windows | ImpTrax",
    description:
      "Speak naturally and type across Windows. ImpTrax Voice Typing offers 38 downloadable language packs, a Ctrl+Pause dictation shortcut, and dictation designed to work offline after pack download.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: voice typing with 38 language packs",
  },
  "/voice-typing/languages": {
    title: "Voice Typing Language Packs for Windows | ImpTrax Voice Typing",
    description:
      "38 downloadable ImpTrax Voice Typing language packs: English (American and British), French, Italian, Russian, Urdu, and languages worldwide. Each pack has its own page in its own language.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing language packs for Windows",
  },
  "/voice-typing/languages/hindi-marathi-urdu": {
    title: "اردو Voice Typing for Windows (Urdu) | ImpTrax Voice Typing",
    description:
      "Voice typing in Urdu with ImpTrax Voice Typing for Windows. Pack includes Hindi, Marathi, Urdu. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Urdu voice typing",
  },
  "/voice-typing/languages/english-russian-ukrainian": {
    title: "Русский Voice Typing for Windows (Russian) | ImpTrax Voice Typing",
    description:
      "Voice typing in Russian with ImpTrax Voice Typing for Windows. Pack includes English, Russian, Ukrainian. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Russian voice typing",
  },
  "/voice-typing/languages/amharic": {
    title: "አማርኛ Voice Typing for Windows (Amharic) | ImpTrax Voice Typing",
    description:
      "Voice typing in Amharic with ImpTrax Voice Typing for Windows. Pack includes Amharic. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Amharic voice typing",
  },
  "/voice-typing/languages/arabic": {
    title: "العربية Voice Typing for Windows (Arabic) | ImpTrax Voice Typing",
    description:
      "Voice typing in Arabic with ImpTrax Voice Typing for Windows. Pack includes Arabic. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Arabic voice typing",
  },
  "/voice-typing/languages/bangla": {
    title: "বাংলা Voice Typing for Windows (Bangla) | ImpTrax Voice Typing",
    description:
      "Voice typing in Bangla with ImpTrax Voice Typing for Windows. Pack includes Bangla. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Bangla voice typing",
  },
  "/voice-typing/languages/belarusian": {
    title: "Беларуская Voice Typing for Windows (Belarusian) | ImpTrax Voice Typing",
    description:
      "Voice typing in Belarusian with ImpTrax Voice Typing for Windows. Pack includes Belarusian. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Belarusian voice typing",
  },
  "/voice-typing/languages/bulgarian-serbian-croatian-bosnian-slovenian-macedonian": {
    title: "Български Voice Typing for Windows (Bulgarian) | ImpTrax Voice Typing",
    description:
      "Voice typing in Bulgarian with ImpTrax Voice Typing for Windows. Pack includes Bulgarian, Serbian, Croatian, Bosnian, Slovenian, Macedonian. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Bulgarian voice typing",
  },
  "/voice-typing/languages/burmese": {
    title: "မြန်မာ Voice Typing for Windows (Burmese) | ImpTrax Voice Typing",
    description:
      "Voice typing in Burmese with ImpTrax Voice Typing for Windows. Pack includes Burmese. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Burmese voice typing",
  },
  "/voice-typing/languages/cantonese": {
    title: "廣東話 Voice Typing for Windows (Cantonese) | ImpTrax Voice Typing",
    description:
      "Voice typing in Cantonese with ImpTrax Voice Typing for Windows. Pack includes Cantonese. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Cantonese voice typing",
  },
  "/voice-typing/languages/chinese": {
    title: "中文 Voice Typing for Windows (Chinese) | ImpTrax Voice Typing",
    description:
      "Voice typing in Chinese with ImpTrax Voice Typing for Windows. Pack includes Chinese. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Chinese voice typing",
  },
  "/voice-typing/languages/dutch-swedish-norwegian-danish-icelandic-afrikaans": {
    title: "Nederlands Voice Typing for Windows (Dutch) | ImpTrax Voice Typing",
    description:
      "Voice typing in Dutch with ImpTrax Voice Typing for Windows. Pack includes Dutch, Swedish, Norwegian, Danish, Icelandic, Afrikaans. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Dutch voice typing",
  },
  "/voice-typing/languages/english-khmer": {
    title: "ខ្មែរ Voice Typing for Windows (Khmer) | ImpTrax Voice Typing",
    description:
      "Voice typing in Khmer with ImpTrax Voice Typing for Windows. Pack includes English, Khmer. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Khmer voice typing",
  },
  "/voice-typing/languages/english-persian": {
    title: "فارسی Voice Typing for Windows (Persian) | ImpTrax Voice Typing",
    description:
      "Voice typing in Persian with ImpTrax Voice Typing for Windows. Pack includes English, Persian. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Persian voice typing",
  },
  "/voice-typing/languages/english-spanish-italian-portuguese": {
    title: "Español Voice Typing for Windows (Spanish) | ImpTrax Voice Typing",
    description:
      "Voice typing in Spanish with ImpTrax Voice Typing for Windows. Pack includes English, Spanish, Italian, Portuguese. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Spanish voice typing",
  },
  "/voice-typing/languages/english-uzbek": {
    title: "Oʻzbek Voice Typing for Windows (Uzbek) | ImpTrax Voice Typing",
    description:
      "Voice typing in Uzbek with ImpTrax Voice Typing for Windows. Pack includes English, Uzbek. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Uzbek voice typing",
  },
  "/voice-typing/languages/french-german": {
    title: "Français Voice Typing for Windows (French) | ImpTrax Voice Typing",
    description:
      "Voice typing in French with ImpTrax Voice Typing for Windows. Pack includes French, German. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: French voice typing",
  },
  "/voice-typing/languages/georgian-armenian": {
    title: "ქართული Voice Typing for Windows (Georgian) | ImpTrax Voice Typing",
    description:
      "Voice typing in Georgian with ImpTrax Voice Typing for Windows. Pack includes Georgian, Armenian. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Georgian voice typing",
  },
  "/voice-typing/languages/greek": {
    title: "Ελληνικά Voice Typing for Windows (Greek) | ImpTrax Voice Typing",
    description:
      "Voice typing in Greek with ImpTrax Voice Typing for Windows. Pack includes Greek. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Greek voice typing",
  },
  "/voice-typing/languages/gujarati-bangla-punjabi-sinhala-odia-assamese": {
    title: "ગુજરાતી Voice Typing for Windows (Gujarati) | ImpTrax Voice Typing",
    description:
      "Voice typing in Gujarati with ImpTrax Voice Typing for Windows. Pack includes Gujarati, Bangla, Punjabi, Sinhala, Odia, Assamese. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Gujarati voice typing",
  },
  "/voice-typing/languages/hebrew": {
    title: "עברית Voice Typing for Windows (Hebrew) | ImpTrax Voice Typing",
    description:
      "Voice typing in Hebrew with ImpTrax Voice Typing for Windows. Pack includes Hebrew. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Hebrew voice typing",
  },
  "/voice-typing/languages/hungarian-finnish-estonian": {
    title: "Magyar Voice Typing for Windows (Hungarian) | ImpTrax Voice Typing",
    description:
      "Voice typing in Hungarian with ImpTrax Voice Typing for Windows. Pack includes Hungarian, Finnish, Estonian. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Hungarian voice typing",
  },
  "/voice-typing/languages/indonesian-malay": {
    title: "Bahasa Indonesia Voice Typing for Windows (Indonesian) | ImpTrax Voice Typing",
    description:
      "Voice typing in Indonesian with ImpTrax Voice Typing for Windows. Pack includes Indonesian, Malay. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Indonesian voice typing",
  },
  "/voice-typing/languages/japanese": {
    title: "日本語 Voice Typing for Windows (Japanese) | ImpTrax Voice Typing",
    description:
      "Voice typing in Japanese with ImpTrax Voice Typing for Windows. Pack includes Japanese. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Japanese voice typing",
  },
  "/voice-typing/languages/kazakh-kyrgyz": {
    title: "Қазақша Voice Typing for Windows (Kazakh) | ImpTrax Voice Typing",
    description:
      "Voice typing in Kazakh with ImpTrax Voice Typing for Windows. Pack includes Kazakh, Kyrgyz. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Kazakh voice typing",
  },
  "/voice-typing/languages/korean": {
    title: "한국어 Voice Typing for Windows (Korean) | ImpTrax Voice Typing",
    description:
      "Voice typing in Korean with ImpTrax Voice Typing for Windows. Pack includes Korean. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Korean voice typing",
  },
  "/voice-typing/languages/kurdish": {
    title: "Kurdî Voice Typing for Windows (Kurdish) | ImpTrax Voice Typing",
    description:
      "Voice typing in Kurdish with ImpTrax Voice Typing for Windows. Pack includes Kurdish. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Kurdish voice typing",
  },
  "/voice-typing/languages/lithuanian-latvian": {
    title: "Lietuvių Voice Typing for Windows (Lithuanian) | ImpTrax Voice Typing",
    description:
      "Voice typing in Lithuanian with ImpTrax Voice Typing for Windows. Pack includes Lithuanian, Latvian. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Lithuanian voice typing",
  },
  "/voice-typing/languages/mongolian": {
    title: "Монгол Voice Typing for Windows (Mongolian) | ImpTrax Voice Typing",
    description:
      "Voice typing in Mongolian with ImpTrax Voice Typing for Windows. Pack includes Mongolian. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Mongolian voice typing",
  },
  "/voice-typing/languages/persian": {
    title: "فارسی Voice Typing for Windows (Persian) | ImpTrax Voice Typing",
    description:
      "Voice typing in Persian with ImpTrax Voice Typing for Windows. Pack includes Persian. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Persian voice typing",
  },
  "/voice-typing/languages/polish-czech-slovak": {
    title: "Polski Voice Typing for Windows (Polish) | ImpTrax Voice Typing",
    description:
      "Voice typing in Polish with ImpTrax Voice Typing for Windows. Pack includes Polish, Czech, Slovak. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Polish voice typing",
  },
  "/voice-typing/languages/romanian-albanian": {
    title: "Română Voice Typing for Windows (Romanian) | ImpTrax Voice Typing",
    description:
      "Voice typing in Romanian with ImpTrax Voice Typing for Windows. Pack includes Romanian, Albanian. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Romanian voice typing",
  },
  "/voice-typing/languages/tajik": {
    title: "Тоҷикӣ Voice Typing for Windows (Tajik) | ImpTrax Voice Typing",
    description:
      "Voice typing in Tajik with ImpTrax Voice Typing for Windows. Pack includes Tajik. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Tajik voice typing",
  },
  "/voice-typing/languages/tamil-telugu-kannada-malayalam": {
    title: "தமிழ் Voice Typing for Windows (Tamil) | ImpTrax Voice Typing",
    description:
      "Voice typing in Tamil with ImpTrax Voice Typing for Windows. Pack includes Tamil, Telugu, Kannada, Malayalam. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Tamil voice typing",
  },
  "/voice-typing/languages/tatar-bashkir": {
    title: "Татарча Voice Typing for Windows (Tatar) | ImpTrax Voice Typing",
    description:
      "Voice typing in Tatar with ImpTrax Voice Typing for Windows. Pack includes Tatar, Bashkir. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Tatar voice typing",
  },
  "/voice-typing/languages/thai-lao": {
    title: "ไทย Voice Typing for Windows (Thai) | ImpTrax Voice Typing",
    description:
      "Voice typing in Thai with ImpTrax Voice Typing for Windows. Pack includes Thai, Lao. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Thai voice typing",
  },
  "/voice-typing/languages/turkish-azerbaijani": {
    title: "Türkçe Voice Typing for Windows (Turkish) | ImpTrax Voice Typing",
    description:
      "Voice typing in Turkish with ImpTrax Voice Typing for Windows. Pack includes Turkish, Azerbaijani. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Turkish voice typing",
  },
  "/voice-typing/languages/turkmen": {
    title: "Türkmençe Voice Typing for Windows (Turkmen) | ImpTrax Voice Typing",
    description:
      "Voice typing in Turkmen with ImpTrax Voice Typing for Windows. Pack includes Turkmen. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Turkmen voice typing",
  },
  "/voice-typing/languages/vietnamese": {
    title: "Tiếng Việt Voice Typing for Windows (Vietnamese) | ImpTrax Voice Typing",
    description:
      "Voice typing in Vietnamese with ImpTrax Voice Typing for Windows. Pack includes Vietnamese. Download the app, download the pack once, and dictate offline by design after setup.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing for Windows: Vietnamese voice typing",
  },
  "/voice-typing/how-to": {
    title: "How to Use ImpTrax Voice Typing on Windows | ImpTrax",
    description:
      "Step-by-step guide to ImpTrax Voice Typing: install, choose a language pack, hold Ctrl+Pause and speak, review the transcript, and troubleshoot common issues.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing how-to guide for Windows",
  },
  "/voice-typing/compare": {
    title: "ImpTrax Voice Typing vs Windows Voice Typing, Wispr Flow and More | ImpTrax",
    description:
      "Honest comparison of ImpTrax Voice Typing with Windows Voice Typing, Windows Voice Access, Wispr Flow, Voice In, and Dragon, based on public documentation. No superiority claims.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing comparison with Windows dictation tools",
  },
  "/voice-typing/languages/italian": {
    title: "Italiano Voice Typing for Windows (Italian) | ImpTrax Voice Typing",
    description:
      "Dettatura vocale in italiano con ImpTrax Voice Typing per Windows. Il pacchetto include inglese, spagnolo, italiano e portoghese.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing in italiano per Windows",
  },
  "/voice-typing/languages/german": {
    title: "Deutsch Voice Typing for Windows (German) | ImpTrax Voice Typing",
    description:
      "Sprachdiktat auf Deutsch mit ImpTrax Voice Typing für Windows. Das Paket enthält Französisch und Deutsch.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing auf Deutsch für Windows",
  },
  "/voice-typing/languages/portuguese": {
    title: "Português Voice Typing for Windows (Portuguese) | ImpTrax Voice Typing",
    description:
      "Ditado por voz em português com ImpTrax Voice Typing para Windows. O pacote inclui inglês, espanhol, italiano e português.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "ImpTrax Voice Typing em português para Windows",
  },
  "/urdu-dictator": {
    title: "Urdu Voice Typing for Windows - Free Urdu Speech to Text | ImpTrax",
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
  "/sql-toolbelt": {
    title: "ImpTrax SQL Toolbelt - Free SQL Server Script & Export Tool for Windows",
    description:
      "Free Windows utility for SQL Server: save connections, deploy batches of SQL files, generate object scripts and export DACPAC or BACPAC packages. No cloud account required.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/sql-toolbelt/assets/og-sql-toolbelt.png",
    ogImageAlt: "ImpTrax SQL Toolbelt: SQL Server scripts and exports on your Windows PC",
  },
  "/sql-toolbelt/sql-script-deployment-windows": {
    title: "Batch Deploy SQL Scripts on Windows | ImpTrax SQL Toolbelt",
    description:
      "How to deploy a batch of .sql files against one SQL Server database on Windows with ImpTrax SQL Toolbelt: add scripts, check order, deploy and track status.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/sql-toolbelt/assets/og-sql-toolbelt.png",
    ogImageAlt: "ImpTrax SQL Toolbelt: SQL Server scripts and exports on your Windows PC",
  },
  "/sql-toolbelt/generate-sql-scripts": {
    title: "Generate SQL Server Object Scripts from a Database | ImpTrax",
    description:
      "Generate .sql scripts for stored procedures, functions, tables, views, synonyms, triggers and indexes from a live SQL Server database with ImpTrax SQL Toolbelt on Windows.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/sql-toolbelt/assets/og-sql-toolbelt.png",
    ogImageAlt: "ImpTrax SQL Toolbelt: SQL Server scripts and exports on your Windows PC",
  },
  "/sql-toolbelt/dacpac-bacpac-export": {
    title: "Export DACPAC and BACPAC from SQL Server on Windows | ImpTrax",
    description:
      "Export a schema-only DACPAC or a schema-and-data BACPAC package from SQL Server on Windows with ImpTrax SQL Toolbelt. Free for everyone, no cloud account required.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/sql-toolbelt/assets/og-sql-toolbelt.png",
    ogImageAlt: "ImpTrax SQL Toolbelt: SQL Server scripts and exports on your Windows PC",
  },
  "/sql-toolbelt/faq": {
    title: "ImpTrax SQL Toolbelt FAQ: Free SQL Server Utility for Windows",
    description:
      "Answers about ImpTrax SQL Toolbelt: free-use license, no cloud account, admin rights, batch deploy failures, DACPAC/BACPAC export, storage, updates and resetting app data.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/sql-toolbelt/assets/og-sql-toolbelt.png",
    ogImageAlt: "ImpTrax SQL Toolbelt: SQL Server scripts and exports on your Windows PC",
  },
  "/tinyasr-dotnet": {
    title: "ImpTrax TinyASR .NET - Local Speech Recognition for .NET",
    description:
      "A .NET binding to tinyASR with 38 language packs and 94 language and script codes, including English, French, Italian, Russian, Arabic, Spanish, Chinese, Hindi and Urdu. Built by ImpTrax, a New York-based American software company. Apache-2.0.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/install": {
    title: "Install ImpTrax TinyASR .NET - NuGet Packages and First Run",
    description:
      "Install ImpTrax.TinyAsr.Net and ImpTrax.TinyAsr.Net.Runtime 0.1.0 with the .NET CLI. Requirements, model download, 38 language packs and troubleshooting for the .NET tinyASR binding.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/quickstart": {
    title: "TinyASR .NET Quickstart - Transcribe Audio in C# for Any Language",
    description:
      "Working C# examples for ImpTrax TinyASR .NET: transcribe a French WAV file, stream live audio with partial and committed words, and detect spoken language with TinyLid. Works for all 38 language packs.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/vs-telegram-tinyasr-net": {
    title: "ImpTrax TinyASR .NET vs Telegram.TinyASR.Net: NuGet Facts Compared",
    description:
      "A source-dated comparison of ImpTrax.TinyAsr.Net and Telegram.TinyASR.Net using NuGet metadata and package documentation from December 30, 2026. Verified facts, license metadata and unknowns.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/faq": {
    title: "ImpTrax TinyASR .NET FAQ: Packages, License, Languages and Models",
    description:
      "Answers about ImpTrax TinyASR .NET: Telegram affiliation, 38 language packs, packages to install, .NET 8 and .NET 10, runtime assets, Apache-2.0 license, model caching, TinyLid and audio format.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages": {
    title: "Languages Supported by ImpTrax TinyASR .NET | 38 Language Packs",
    description:
      "Explore all 38 language packs and 94 language and script codes in ImpTrax TinyASR .NET: English, British English, French, Arabic, Russian, Spanish, German, Italian, Portuguese, Chinese, Hindi, Urdu and regional languages.",
    ogType: "website",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/english": {
    title: "English Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "Add local English speech recognition to a .NET app with ImpTrax.TinyAsr.Net. English (en) is available in five model packs, including en-es-it-pt and en-ru-uk. Apache-2.0.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/british-english": {
    title: "British English Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "Use ImpTrax TinyASR .NET for English speech with British English users. The catalog exposes one English code, en, across five packs; there is no separate en-GB code. Apache-2.0 .NET packages.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/french": {
    title: "French Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "Add local French speech recognition to C# and .NET with ImpTrax TinyASR .NET. The fr-de model pack covers French (fr) and German (de) in about 32.3 MB compressed. Apache-2.0 .NET packages.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/arabic": {
    title: "Arabic Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "Add local Arabic speech recognition to .NET with ImpTrax TinyASR .NET. The ar model pack lists ar and 11 regional Arabic variants (ar-EG, ar-Gulf, ar-Levantine, ar-MA and more). Apache-2.0.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/russian": {
    title: "Russian Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "Add local Russian speech recognition to .NET with ImpTrax TinyASR .NET. The en-ru-uk model pack covers English (en), Russian (ru) and Ukrainian (uk) in about 33.4 MB compressed. Apache-2.0.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/spanish": {
    title: "Spanish Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "Add local Spanish speech recognition to .NET with ImpTrax TinyASR .NET. The en-es-it-pt pack covers English (en), Spanish (es), Italian (it) and Portuguese (pt) in about 32.2 MB compressed. Apache-2.0.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/german": {
    title: "German Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "Add local German speech recognition to .NET with ImpTrax TinyASR .NET. The fr-de model pack covers French (fr) and German (de) in about 32.3 MB compressed. Apache-2.0.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/italian": {
    title: "Italian Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "Add local Italian speech recognition to .NET with ImpTrax TinyASR .NET. The en-es-it-pt pack covers English (en), Spanish (es), Italian (it) and Portuguese (pt) in about 32.2 MB compressed. Apache-2.0.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/portuguese": {
    title: "Portuguese Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "Add local Portuguese speech recognition to .NET with ImpTrax TinyASR .NET. The en-es-it-pt pack covers English (en), Spanish (es), Italian (it) and Portuguese (pt) in about 32.2 MB compressed. Apache-2.0.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/chinese": {
    title: "Chinese Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "Add local Chinese speech recognition to .NET with ImpTrax TinyASR .NET. The zh model pack covers Simplified (zh-Hans) and Traditional (zh-Hant) Chinese in about 37.2 MB compressed. Apache-2.0.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/hindi": {
    title: "Hindi Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "Add local Hindi speech recognition to .NET with ImpTrax TinyASR .NET. The hi-mr-ur pack covers Hindi (hi, hi-Deva), Marathi (mr, mr-Deva) and Urdu (ur) in about 31.8 MB compressed. Apache-2.0.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/languages/urdu-and-regional-languages": {
    title: "Urdu and Regional Language Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description:
      "ImpTrax TinyASR .NET covers Urdu (ur) plus regional and less-served languages such as Kurdish, Turkmen, Tajik, Uzbek, Kazakh, Kyrgyz, Tatar, Bashkir and more across 38 model packs. Apache-2.0.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
  },
  "/tinyasr-dotnet/architecture": {
    title: "Open-Source Architecture of ImpTrax TinyASR .NET | Binding, ABI and Attribution",
    description:
      "How ImpTrax TinyASR .NET is built: Apache-2.0 .NET binding, pinned upstream tinyasr engine by dkaraush, native ABI 1 and engine version 10 checks, thread-safe factory and third-party model attribution.",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    ogImageAlt: "ImpTrax TinyASR .NET: local multilingual speech recognition for .NET",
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
