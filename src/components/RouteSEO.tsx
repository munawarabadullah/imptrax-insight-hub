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
      "Speak naturally and type across Windows. ImpTrax Voice Typing offers 38 downloadable language packs, a Ctrl+Space dictation shortcut, and dictation designed to work offline after pack download.",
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
  "/voice-typing/how-to": {
    title: "How to Use ImpTrax Voice Typing on Windows | ImpTrax",
    description:
      "Step-by-step guide to ImpTrax Voice Typing: install, choose a language pack, hold Ctrl+Space and speak, review the transcript, and troubleshoot common issues.",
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
  "/voice-typing/languages/afrikaans-voice-typing-free-windows-app-local-ai": {
    title: "Afrikaans Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing verander jou toespraak in teks in die toepassings wat jy reeds op Windows gebruik. Hierdie pakket sluit Nederlands, Sweeds, Noors, Deens, Yslands, Afrikaans in. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Afrikaans voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/albanian-voice-typing-free-windows-app-local-ai": {
    title: "Albanian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing e kthen fjalimin tuaj në tekst në aplikacionet që përdorni tashmë në Windows. Kjo paketë përfshin rumanisht, shqip. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Albanian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/amharic-voice-typing-free-windows-app-local-ai": {
    title: "Amharic Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing ንገራዊዎን ወደ ጽሑፍ ይለውጣል በዊንዶውስ መተግበሪያዎች ውስጥ። ይህ ጥቅል ለአማርኛ ድምጽ ምዝገባን ይሰጣል። Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Amharic voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/arabic-voice-typing-free-windows-app-local-ai": {
    title: "Arabic Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "يحوّل ImpTrax Voice Typing صوتك إلى نص داخل تطبيقات ويندوز. تتضمن هذه الحزمة العربية مع لغات أخرى. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Arabic voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/armenian-voice-typing-free-windows-app-local-ai": {
    title: "Armenian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing-ը ձեր խոսքը վերածում է տեքստի այն հավելվածներում, որոնք արդեն օգտագործում եք Windows-ում: Այս փաթեթը ներառում է վրացերեն, հայերեն: Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Armenian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/assamese-voice-typing-free-windows-app-local-ai": {
    title: "Assamese Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax ভইচ টাইপিঙে আপুনি ইতিমধ্যে উইণ্ড'জত ব্যৱহাৰ কৰা এপসমূহত আপোনাৰ বক্তৃতাক লিখনীলৈ ৰূপান্তৰিত কৰে। এই পেকত গুজৰাটী, বাংলা, পাঞ্জাবী, সিংহলী, ওড়িয়া, অসমীয়া আদি অন্তৰ্ভুক্ত। Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Assamese voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/azerbaijani-voice-typing-free-windows-app-local-ai": {
    title: "Azerbaijani Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing Windows-da artıq istifadə etdiyiniz proqramlarda nitqinizi mətnə ​​çevirir. Bu paketə türk, azərbaycan dilləri daxildir. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Azerbaijani voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/bangla-voice-typing-free-windows-app-local-ai": {
    title: "Bangla Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing আপনার কথা Windows অ্যাপে লেখায় পরিণত করে। এই প্যাক বাংলা ভাষার জন্য তৈরি। Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Bangla voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/bashkir-voice-typing-free-windows-app-local-ai": {
    title: "Bashkir Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax тауышлы яҙыу һеҙҙең телмәрҙе текстҡа әйләндерә, һеҙ инде Windows-та ҡулланған ҡушымталарҙа. Был пакетҡа татар, башҡорт теле инә. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Bashkir voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/belarusian-voice-typing-free-windows-app-local-ai": {
    title: "Belarusian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing пераўтварае ваш голас у тэкст у дадатках Windows. Гэты пакет прызначаны для беларускай мовы. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Belarusian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/bosnian-voice-typing-free-windows-app-local-ai": {
    title: "Bosnian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing pretvara vaš govor u tekst u aplikacijama koje već koristite na Windows-u. Ovaj paket uključuje bugarski, srpski, hrvatski, bosanski, slovenački, makedonski. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Bosnian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/bulgarian-voice-typing-free-windows-app-local-ai": {
    title: "Bulgarian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing превръща речта ви в текст в приложенията на Windows. Този пакет включва български заедно с пет други балкански езика. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Bulgarian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/burmese-voice-typing-free-windows-app-local-ai": {
    title: "Burmese Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing သည် သင့်စကားကို Windows အက်ပ်များတွင် စာသားအဖြစ် ပြောင်းပေးသည်။ ဤအစုသည် မြန်မာဘာသာအတွက် ဖြစ်သည်။ Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Burmese voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/cantonese-voice-typing-free-windows-app-local-ai": {
    title: "Cantonese Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing 將你的語音轉換成 Windows 應用程式中的文字。此語言包支援廣東話。 Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Cantonese voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/chinese-voice-typing-free-windows-app-local-ai": {
    title: "Chinese Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing 将你的语音转换为 Windows 应用中的文字。此语言包支持中文。 Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Chinese voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/croatian-voice-typing-free-windows-app-local-ai": {
    title: "Croatian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing pretvara vaš govor u tekst u aplikacijama koje već koristite u sustavu Windows. Ovaj paket uključuje bugarski, srpski, hrvatski, bosanski, slovenski i makedonski jezik. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Croatian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/czech-voice-typing-free-windows-app-local-ai": {
    title: "Czech Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typeing přemění vaši řeč na text v aplikacích, které již používáte ve Windows. Tento balíček obsahuje polštinu, češtinu, slovenštinu. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Czech voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/danish-voice-typing-free-windows-app-local-ai": {
    title: "Danish Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing forvandler din tale til tekst i de apps, du allerede bruger på Windows. Denne pakke inkluderer hollandsk, svensk, norsk, dansk, islandsk, afrikaans. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Danish voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/dutch-voice-typing-free-windows-app-local-ai": {
    title: "Dutch Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing zet je spraak om in tekst in Windows-apps. Dit pakket bevat Nederlands met Zweeds, Noors, Deens, IJslands en Afrikaans. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Dutch voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/english-voice-typing-free-windows-app-local-ai": {
    title: "English Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing turns your speech into text in the apps you already use on Windows. This pack includes English, Russian, Ukrainian. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "English voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/estonian-voice-typing-free-windows-app-local-ai": {
    title: "Estonian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing muudab teie kõne tekstiks rakendustes, mida Windowsis juba kasutate. See pakett sisaldab ungari, soome ja eesti keelt. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Estonian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/finnish-voice-typing-free-windows-app-local-ai": {
    title: "Finnish Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing muuttaa puheesi tekstiksi sovelluksissa, joita käytät jo Windowsissa. Tämä paketti sisältää unkaria, suomea ja viroa. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Finnish voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/french-voice-typing-free-windows-app-local-ai": {
    title: "French Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing transforme votre voix en texte dans vos applications Windows. Ce pack inclut le français et l’allemand. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "French voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/georgian-voice-typing-free-windows-app-local-ai": {
    title: "Georgian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing თქვენი მეტყველებას Windows აპლიკაციებში ტექსტად გარდაქმნის. ეს პაკეტი ქართულსა და სომხურს მოიცავს. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Georgian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/german-voice-typing-free-windows-app-local-ai": {
    title: "German Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing verwandelt Ihre Sprache in Text in Windows-Anwendungen. Dieses Paket enthält Französisch und Deutsch. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "German voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/greek-voice-typing-free-windows-app-local-ai": {
    title: "Greek Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "Το ImpTrax Voice Typing μετατρέπει την ομιλία σας σε κείμενο μέσα στις εφαρμογές των Windows. Αυτό το πακέτο υποστηρίζει τα ελληνικά. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Greek voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/gujarati-voice-typing-free-windows-app-local-ai": {
    title: "Gujarati Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing તમારી વાતને Windows એપ્લિકેશનમાં લખાણમાં ફેરવે છે. આ પૅક ગુજરાતી સાથે બાંગ્લા, પંજાબી, સિંહલા, ઓડિયા અને આસામીને સમાવે છે. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Gujarati voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/hebrew-voice-typing-free-windows-app-local-ai": {
    title: "Hebrew Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing הופך את הדיבור שלכם לטקסט בתוך יישומי Windows. החבילה הזו מספקת זיהוי דיבור בעברית. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Hebrew voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/hindi-voice-typing-free-windows-app-local-ai": {
    title: "Hindi Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax वॉयस टाइपिंग आपके भाषण को उन ऐप्स में टेक्स्ट में बदल देती है जिन्हें आप पहले से ही विंडोज़ पर उपयोग करते हैं। इस पैक में हिंदी, मराठी, उर्दू शामिल हैं। Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Hindi voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/hungarian-voice-typing-free-windows-app-local-ai": {
    title: "Hungarian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "Az ImpTrax Voice Typing beszédét szöveggé alakítja a Windows-alkalmazásokban. Ez a csomag magyarul, finnül és észtül kínál beszédfelismerést. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Hungarian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/icelandic-voice-typing-free-windows-app-local-ai": {
    title: "Icelandic Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax raddritun breytir ræðu þinni í texta í forritunum sem þú notar nú þegar á Windows. Þessi pakki inniheldur hollensku, sænsku, norsku, dönsku, íslensku, afríku. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Icelandic voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/indonesian-voice-typing-free-windows-app-local-ai": {
    title: "Indonesian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing mengubah ucapan Anda menjadi teks di aplikasi Windows. Paket ini mencakup Bahasa Indonesia dan Bahasa Melayu. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Indonesian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/italian-voice-typing-free-windows-app-local-ai": {
    title: "Italian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing trasforma la tua voce in testo nelle applicazioni Windows. Questo pacchetto include inglese, spagnolo, italiano e portoghese. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Italian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/japanese-voice-typing-free-windows-app-local-ai": {
    title: "Japanese Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing は、あなたの発話を Windows アプリケーション内のテキストに変換します。このパックは日本語をサポートします。 Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Japanese voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/kannada-voice-typing-free-windows-app-local-ai": {
    title: "Kannada Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax ಧ್ವನಿ ಟೈಪಿಂಗ್ ನೀವು ಈಗಾಗಲೇ Windows ನಲ್ಲಿ ಬಳಸುವ ಅಪ್ಲಿಕೇಶನ್‌ಗಳಲ್ಲಿ ನಿಮ್ಮ ಭಾಷಣವನ್ನು ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ. ಈ ಪ್ಯಾಕ್ ತಮಿಳು, ತೆಲುಗು, ಕನ್ನಡ, ಮಲಯಾಳಂ ಒಳಗೊಂಡಿದೆ. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Kannada voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/kazakh-voice-typing-free-windows-app-local-ai": {
    title: "Kazakh Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing сіздің сөзіңізді Windows қолданбаларында мәтінге айналдырады. Бұл пакет қазақ және қырғыз тілдерін қамтиды. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Kazakh voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/khmer-voice-typing-free-windows-app-local-ai": {
    title: "Khmer Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing បម្លែង​សំឡេង​របស់​អ្នក​ទៅ​ជា​អត្ថបទ​ក្នុង​កម្មវិធី Windows។ កញ្ចប់​នេះ​រួម​បញ្ចូល​ភាសា​ខ្មែរ និង​ភាសា​អង់គ្លេស។ Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Khmer voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/korean-voice-typing-free-windows-app-local-ai": {
    title: "Korean Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing은 Windows 앱에서 음성을 텍스트로 변환합니다. 이 팩은 한국어를 지원합니다. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Korean voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/kurdish-voice-typing-free-windows-app-local-ai": {
    title: "Kurdish Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing axaftina we di sepanan Windows de vediguherîne nivîsê. Ev pakêt kurdî dihewîne. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Kurdish voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/kyrgyz-voice-typing-free-windows-app-local-ai": {
    title: "Kyrgyz Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Үн менен терүү сөзүңүздү Windows'до мурунтан эле колдонгон колдонмолордо текстке айлантат. Бул пакетте казак, кыргыз. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Kyrgyz voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/lao-voice-typing-free-windows-app-local-ai": {
    title: "Lao Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ການພິມດ້ວຍສຽງ ImpTrax ປ່ຽນຄຳເວົ້າຂອງທ່ານໃຫ້ເປັນຂໍ້ຄວາມໃນແອັບທີ່ທ່ານໃຊ້ແລ້ວໃນ Windows. ຊຸດນີ້ປະກອບມີໄທ, ລາວ. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Lao voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/latvian-voice-typing-free-windows-app-local-ai": {
    title: "Latvian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing pārvērš jūsu runu tekstā programmās, kuras jau izmantojat operētājsistēmā Windows. Šajā iepakojumā ir lietuviešu, latviešu. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Latvian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/lithuanian-voice-typing-free-windows-app-local-ai": {
    title: "Lithuanian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "„ImpTrax Voice Typing“ jūsų kalbą paverčia tekstu „Windows“ programose. Šiame pakete yra lietuvių ir latvių kalbos. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Lithuanian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/macedonian-voice-typing-free-windows-app-local-ai": {
    title: "Macedonian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "Гласовното пишување ImpTrax го претвора вашиот говор во текст во апликациите што веќе ги користите на Windows. Овој пакет вклучува бугарски, српски, хрватски, босански, словенечки, македонски. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Macedonian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/malay-voice-typing-free-windows-app-local-ai": {
    title: "Malay Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "Penaipan Suara ImpTrax menukar pertuturan anda menjadi teks dalam apl yang telah anda gunakan pada Windows. Pek ini termasuk bahasa Indonesia, Melayu. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Malay voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/malayalam-voice-typing-free-windows-app-local-ai": {
    title: "Malayalam Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ഇംട്രാക്‌സ് വോയ്‌സ് ടൈപ്പിംഗ് നിങ്ങളുടെ സംഭാഷണത്തെ നിങ്ങൾ ഇതിനകം Windows-ൽ ഉപയോഗിക്കുന്ന ആപ്പുകളിലെ ടെക്‌സ്‌റ്റാക്കി മാറ്റുന്നു. ഈ പാക്കിൽ തമിഴ്, തെലുങ്ക്, കന്നഡ, മലയാളം എന്നിവ ഉൾപ്പെടുന്നു. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Malayalam voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/marathi-voice-typing-free-windows-app-local-ai": {
    title: "Marathi Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax व्हॉइस टायपिंग तुम्ही आधीच Windows वर वापरत असलेल्या ॲप्समधील तुमचे भाषण मजकूरात बदलते. या पॅकमध्ये हिंदी, मराठी, उर्दूचा समावेश आहे. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Marathi voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/mongolian-voice-typing-free-windows-app-local-ai": {
    title: "Mongolian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing нь таны яриаг Windows программуудад текст болгон хувиргадаг. Энэ багц Монгол хэлний дуу таних боломжийг олгодог. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Mongolian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/norwegian-voice-typing-free-windows-app-local-ai": {
    title: "Norwegian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing gjør talen din om til tekst i appene du allerede bruker på Windows. Denne pakken inkluderer nederlandsk, svensk, norsk, dansk, islandsk, afrikaans. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Norwegian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/odia-voice-typing-free-windows-app-local-ai": {
    title: "Odia Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ଇମ୍ପ୍ଟ୍ରାକ୍ସ ଭଏସ୍ ଟାଇପିଂ ୱିଣ୍ଡୋରେ ଆପଣ ପୂର୍ବରୁ ବ୍ୟବହାର କରୁଥିବା ଆପ୍ସରେ ଆପଣଙ୍କ ବକ୍ତବ୍ୟକୁ ପାଠ୍ୟରେ ପରିଣତ କରେ | ଏହି ପ୍ୟାକ୍ରେ ଗୁଜୁରାଟୀ, ବଙ୍ଗଳା, ପଞ୍ଜାବୀ, ସିହ୍ନା, ଓଡିଆ, ଆସାମ ଅନ୍ତର୍ଭୁକ୍ତ | Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Odia voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/persian-voice-typing-free-windows-app-local-ai": {
    title: "Persian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing گفتار شما را در برنامه‌های ویندوز به متن تبدیل می‌کند. این بسته فارسی را همراه با انگلیسی ارائه می‌دهد. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Persian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/polish-voice-typing-free-windows-app-local-ai": {
    title: "Polish Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing zamienia mowę na tekst w aplikacjach Windows. Ten pakiet obejmuje język polski, czeski i słowacki. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Polish voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/portuguese-voice-typing-free-windows-app-local-ai": {
    title: "Portuguese Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "O ImpTrax Voice Typing transforma a sua fala em texto nos aplicativos do Windows. Este pacote inclui inglês, espanhol, italiano e português. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Portuguese voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/punjabi-voice-typing-free-windows-app-local-ai": {
    title: "Punjabi Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax ਵੌਇਸ ਟਾਈਪਿੰਗ ਤੁਹਾਡੇ ਭਾਸ਼ਣ ਨੂੰ ਉਹਨਾਂ ਐਪਸ ਵਿੱਚ ਟੈਕਸਟ ਵਿੱਚ ਬਦਲਦੀ ਹੈ ਜੋ ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਵਿੰਡੋਜ਼ 'ਤੇ ਵਰਤਦੇ ਹੋ। ਇਸ ਪੈਕ ਵਿੱਚ ਗੁਜਰਾਤੀ, ਬੰਗਲਾ, ਪੰਜਾਬੀ, ਸਿੰਹਾਲਾ, ਉੜੀਆ, ਅਸਾਮੀ ਸ਼ਾਮਲ ਹਨ। Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Punjabi voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/romanian-voice-typing-free-windows-app-local-ai": {
    title: "Romanian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing transformă vocea în text în aplicațiile Windows. Acest pachet include română și albaneză. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Romanian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/russian-voice-typing-free-windows-app-local-ai": {
    title: "Russian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing превращает вашу речь в текст прямо в приложениях Windows. Этот пакет включает русский, английский и украинский языки. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Russian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/serbian-voice-typing-free-windows-app-local-ai": {
    title: "Serbian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ИмпТрак куцање гласом претвара ваш говор у текст у апликацијама које већ користите у Виндовс-у. Овај пакет укључује бугарски, српски, хрватски, босански, словеначки, македонски. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Serbian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/sinhala-voice-typing-free-windows-app-local-ai": {
    title: "Sinhala Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing ඔබ දැනටමත් Windows හි භාවිතා කරන යෙදුම්වල ඔබේ කථාව පෙළ බවට පත් කරයි. මෙම පැකේජයට ගුජරාටි, බංග්ලා, පන්ජාබි, සිංහල, ඔඩියා, ඇසෑමි ඇතුළත් වේ. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Sinhala voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/slovak-voice-typing-free-windows-app-local-ai": {
    title: "Slovak Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typeing zmení vašu reč na text v aplikáciách, ktoré už používate v systéme Windows. Tento balík obsahuje poľský, český, slovenský. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Slovak voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/slovenian-voice-typing-free-windows-app-local-ai": {
    title: "Slovenian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing pretvori vaš govor v besedilo v aplikacijah, ki jih že uporabljate v sistemu Windows. Ta paket vključuje bolgarščino, srbščino, hrvaščino, bosanščino, slovenščino in makedonščino. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Slovenian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/spanish-voice-typing-free-windows-app-local-ai": {
    title: "Spanish Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing convierte tu voz en texto dentro de las aplicaciones de Windows. Este paquete incluye inglés, español, italiano y portugués. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Spanish voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/swedish-voice-typing-free-windows-app-local-ai": {
    title: "Swedish Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing förvandlar ditt tal till text i de appar du redan använder på Windows. Detta paket innehåller holländska, svenska, norska, danska, isländska, afrikaans. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Swedish voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/tajik-voice-typing-free-windows-app-local-ai": {
    title: "Tajik Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing гуфтори шуморо дар барномаҳои Windows ба матн табдил медиҳад. Ин баста забони тоҷикиро дар бар мегирад. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Tajik voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/tamil-voice-typing-free-windows-app-local-ai": {
    title: "Tamil Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing உங்கள் பேச்சை Windows பயன்பாடுகளில் உரையாக மாற்றுகிறது. இந்த தொகுப்பு தமிழ், தெலுங்கு, கன்னடம் மற்றும் மலையாளத்தை உள்ளடக்கியது. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Tamil voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/tatar-voice-typing-free-windows-app-local-ai": {
    title: "Tatar Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing сезнең сөйләмегезне Windows кушымталарында текстка әйләндерә. Бу пакет татар һәм башкорт телләрен үз эченә ала. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Tatar voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/telugu-voice-typing-free-windows-app-local-ai": {
    title: "Telugu Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax వాయిస్ టైపింగ్ మీరు ఇప్పటికే Windowsలో ఉపయోగిస్తున్న యాప్‌లలో మీ ప్రసంగాన్ని టెక్స్ట్‌గా మారుస్తుంది. ఈ ప్యాక్‌లో తమిళం, తెలుగు, కన్నడ, మలయాళం ఉన్నాయి. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Telugu voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/thai-voice-typing-free-windows-app-local-ai": {
    title: "Thai Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing แปลงคำพูดของคุณเป็นข้อความในแอป Windows ชุดนี้รองรับภาษาไทยและภาษาลาว Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Thai voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/turkish-voice-typing-free-windows-app-local-ai": {
    title: "Turkish Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing konuşmanızı Windows uygulamalarında metne dönüştürür. Bu paket Türkçe ve Azerbaycancayı içerir. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Turkish voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/turkmen-voice-typing-free-windows-app-local-ai": {
    title: "Turkmen Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing geplän sözüňizi Windows programmalarynda tekste öwürýär. Bu paket türkmen dilini goldaýar. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Turkmen voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/ukrainian-voice-typing-free-windows-app-local-ai": {
    title: "Ukrainian Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing перетворює ваше мовлення на текст у програмах, які ви вже використовуєте в Windows. Цей пакет містить англійську, російську та українську мови. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Ukrainian voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/urdu-voice-typing-free-windows-app-local-ai": {
    title: "Urdu Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing آپ کی آواز کو ونڈوز کی ایپلیکیشنز میں متن میں بدلتا ہے۔ یہ پیک اردو کے ساتھ ہندی اور مراٹھی بھی شامل ہے۔ Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Urdu voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/uzbek-voice-typing-free-windows-app-local-ai": {
    title: "Uzbek Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing nutqingizni Windows ilovalarida matnga aylantiradi. Bu paket ingliz va o‘zbek tillarini o‘z ichiga oladi. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Uzbek voice typing for Windows — free Windows app with local AI",
  },
  "/voice-typing/languages/vietnamese-voice-typing-free-windows-app-local-ai": {
    title: "Vietnamese Voice Typing for Windows — Free Windows App | ImpTrax Voice Typing",
    description:
      "ImpTrax Voice Typing chuyển giọng nói của bạn thành văn bản trong các ứng dụng Windows. Gói này hỗ trợ tiếng Việt. Free download for Windows (x64).",
    ogType: "website",
    ogImage: "https://www.imptrax.com/voice-typing/assets/voice-typing-main.png",
    ogImageAlt: "Vietnamese voice typing for Windows — free Windows app with local AI",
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
      "Step-by-step guide to Urdu voice typing on a Windows PC. Install the free ImpTrax Urdu Dictator, download the Urdu model, then hold Ctrl+Space and speak Urdu in Word or any app.",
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
      "Answers about ImpTrax Urdu Dictator: is it free, does it work offline, privacy, Ctrl+Space shortcut, mixed Urdu-English, system requirements and the SmartScreen warning.",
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
