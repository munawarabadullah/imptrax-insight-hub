// TinyASR .NET page cluster: content fragments, SEO metadata and JSON-LD.
// Source: Inbox V6-tinyasr-dotnet (staging content + content-meta.json).
// URLs follow the site convention: no trailing slash, except the root.

import mainHtml from "./content/main.html?raw";
import installHtml from "./content/install.html?raw";
import quickstartHtml from "./content/quickstart.html?raw";
import vs_telegram_tinyasr_netHtml from "./content/vs-telegram-tinyasr-net.html?raw";
import faqHtml from "./content/faq.html?raw";
import architectureHtml from "./content/architecture.html?raw";
import languages_indexHtml from "./content/languages/index.html?raw";
import languages_englishHtml from "./content/languages/english.html?raw";
import languages_british_englishHtml from "./content/languages/british-english.html?raw";
import languages_frenchHtml from "./content/languages/french.html?raw";
import languages_arabicHtml from "./content/languages/arabic.html?raw";
import languages_russianHtml from "./content/languages/russian.html?raw";
import languages_spanishHtml from "./content/languages/spanish.html?raw";
import languages_germanHtml from "./content/languages/german.html?raw";
import languages_italianHtml from "./content/languages/italian.html?raw";
import languages_portugueseHtml from "./content/languages/portuguese.html?raw";
import languages_chineseHtml from "./content/languages/chinese.html?raw";
import languages_hindiHtml from "./content/languages/hindi.html?raw";
import languages_urdu_and_regional_languagesHtml from "./content/languages/urdu-and-regional-languages.html?raw";

export interface TinyAsrDotnetPageData {
  slug: string;
  path: string;
  crumbLabel: string;
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogType: "website" | "article";
  ogImage: string;
  html: string;
  jsonLd: object;
}

export const TINYASR_DOTNET_PAGES: TinyAsrDotnetPageData[] = [
  {
    slug: "",
    path: "/tinyasr-dotnet",
    crumbLabel: "TinyASR .NET",
    title: "ImpTrax TinyASR .NET - Local Speech Recognition for .NET",
    description: "ImpTrax TinyASR .NET is an independent Apache-2.0 .NET binding with 38 third-party model packs distributed by Telegram Messenger, covering 94 language and script codes including English, French, Italian, Russian, Arabic, Spanish, Chinese, Hindi and Urdu.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet",
    ogTitle: "ImpTrax TinyASR .NET: Local Speech Recognition for .NET",
    ogType: "website",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: mainHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet",
          "name": "ImpTrax TinyASR .NET",
          "description": "A .NET binding to the tinyASR speech recognition engine with 38 language packs, file transcription, live streaming and TinyLid language detection.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://www.imptrax.com/tinyasr-dotnet#package",
          "name": "ImpTrax TinyASR .NET",
          "alternateName": "ImpTrax.TinyAsr.Net",
          "url": "https://www.imptrax.com/tinyasr-dotnet",
          "description": "ImpTrax TinyASR .NET is an independent .NET binding to the tinyASR engine by dkaraush; the 38 model packs are third-party models distributed by Telegram Messenger, covering 94 language and script codes including English, French, Italian, Russian, Arabic, Spanish, Chinese, Hindi and Urdu.",
          "applicationCategory": "DeveloperApplication",
          "programmingLanguage": "C#",
          "softwareVersion": "0.1.0",
          "datePublished": "2026-12-30",
          "license": "https://www.apache.org/licenses/LICENSE-2.0",
          "codeRepository": "https://github.com/ImpTrax/TinyAsrDotNet",
          "downloadUrl": "https://www.nuget.org/packages/ImpTrax.TinyAsr.Net/",
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          }
        }
      ]
    },
  },
  {
    slug: "install",
    path: "/tinyasr-dotnet/install",
    crumbLabel: "Install",
    title: "Install ImpTrax TinyASR .NET - NuGet Packages and First Run",
    description: "Install ImpTrax.TinyAsr.Net and ImpTrax.TinyAsr.Net.Runtime 0.1.0 with the .NET CLI. Requirements, model download, 38 language packs and troubleshooting for the .NET tinyASR binding.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/install",
    ogTitle: "Install ImpTrax TinyASR .NET | NuGet Packages and First Run",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: installHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Install",
              "item": "https://www.imptrax.com/tinyasr-dotnet/install"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/install#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/install",
          "name": "Install ImpTrax TinyASR .NET",
          "description": "How to install ImpTrax.TinyAsr.Net and ImpTrax.TinyAsr.Net.Runtime and run your first transcription.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        },
        {
          "@type": "HowTo",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/install#howto",
          "name": "Install ImpTrax TinyASR .NET",
          "description": "Install the core and runtime NuGet packages and download a model pack.",
          "step": [
            {
              "@type": "HowToStep",
              "position": 1,
              "text": "Install the core package: dotnet add package ImpTrax.TinyAsr.Net --version 0.1.0."
            },
            {
              "@type": "HowToStep",
              "position": 2,
              "text": "Install the runtime package: dotnet add package ImpTrax.TinyAsr.Net.Runtime --version 0.1.0."
            },
            {
              "@type": "HowToStep",
              "position": 3,
              "text": "Rebuild your project so the native runtime assets are copied to your output."
            },
            {
              "@type": "HowToStep",
              "position": 4,
              "text": "Download a model pack on first use, for example fr-de for French, ar for Arabic, en-ru-uk for English, Russian and Ukrainian, or hi-mr-ur for Hindi, Marathi and Urdu."
            },
            {
              "@type": "HowToStep",
              "position": 5,
              "text": "Run the C# quickstart code or the included sample project."
            },
            {
              "@type": "HowToStep",
              "position": 6,
              "text": "Models are cached under local application data in ImpTrax/TinyAsr; override the cache location in the downloader or path loaders if needed."
            }
          ]
        }
      ]
    },
  },
  {
    slug: "quickstart",
    path: "/tinyasr-dotnet/quickstart",
    crumbLabel: "Quickstart",
    title: "TinyASR .NET Quickstart - Transcribe Audio in C# for Any Language",
    description: "Working C# examples for ImpTrax TinyASR .NET: transcribe a French WAV file, stream live audio with partial and committed words, and detect spoken language with TinyLid. Works for all 38 language packs.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/quickstart",
    ogTitle: "TinyASR .NET Quickstart: Transcribe Audio in C#",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: quickstartHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Quickstart",
              "item": "https://www.imptrax.com/tinyasr-dotnet/quickstart"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/quickstart#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/quickstart",
          "name": "TinyASR .NET Quickstart",
          "description": "Working C# examples for file transcription, live streaming and TinyLid language detection.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "vs-telegram-tinyasr-net",
    path: "/tinyasr-dotnet/vs-telegram-tinyasr-net",
    crumbLabel: "vs Telegram.TinyASR.Net",
    title: "ImpTrax TinyASR .NET vs Telegram.TinyASR.Net: NuGet Facts Compared",
    description: "A source-dated comparison of ImpTrax.TinyAsr.Net and Telegram.TinyASR.Net using NuGet metadata and package documentation from December 30, 2026. Verified facts, license metadata and unknowns.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/vs-telegram-tinyasr-net",
    ogTitle: "ImpTrax TinyASR .NET vs Telegram.TinyASR.Net",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: vs_telegram_tinyasr_netHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "vs Telegram.TinyASR.Net",
              "item": "https://www.imptrax.com/tinyasr-dotnet/vs-telegram-tinyasr-net"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/vs-telegram-tinyasr-net#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/vs-telegram-tinyasr-net",
          "name": "ImpTrax TinyASR .NET vs Telegram.TinyASR.Net",
          "description": "A source-dated comparison of published NuGet metadata and documentation.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "faq",
    path: "/tinyasr-dotnet/faq",
    crumbLabel: "FAQ",
    title: "ImpTrax TinyASR .NET FAQ: Packages, License, Languages and Models",
    description: "Answers about ImpTrax TinyASR .NET: Telegram affiliation, 38 language packs, packages to install, .NET 8 and .NET 10, runtime assets, Apache-2.0 license, model caching, TinyLid and audio format.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/faq",
    ogTitle: "ImpTrax TinyASR .NET: Frequently Asked Questions",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: faqHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "FAQ",
              "item": "https://www.imptrax.com/tinyasr-dotnet/faq"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/faq#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/faq",
          "name": "ImpTrax TinyASR .NET FAQ",
          "description": "Frequently asked questions about ImpTrax TinyASR .NET.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/faq#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is ImpTrax TinyASR .NET?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It is a .NET binding to the tinyASR speech recognition engine, with file transcription, live streaming and TinyLid language detection. The package family has two NuGet packages: the managed core ImpTrax.TinyAsr.Net and the native runtime companion ImpTrax.TinyAsr.Net.Runtime."
              }
            },
            {
              "@type": "Question",
              "name": "Who owns the tinyASR engine and the language models?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "ImpTrax does not own them. The upstream engine is tinyasr by dkaraush (github.com/dkaraush/tinyasr), licensed under Apache License 2.0, and the recognition code is upstream code. The language models are third-party model files distributed by Telegram Messenger in the TelegramMessenger/TinyASR collection on Hugging Face; the model card lists Apache License 2.0. ImpTrax.TinyAsr.Net is an independent .NET binding and packaging layer by ImpTrax Corporation, New York, and is not affiliated with, sponsored by, or endorsed by Telegram Messenger or dkaraush."
              }
            },
            {
              "@type": "Question",
              "name": "Is ImpTrax TinyASR .NET an official Telegram package?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. ImpTrax.TinyAsr.Net is an independent binding by ImpTrax Corporation, New York. It is not affiliated with Telegram. The upstream engine is dkaraush/tinyasr and the model collection is hosted in the TelegramMessenger/TinyASR collection. Upstream work is attributed separately from the ImpTrax .NET binding."
              }
            },
            {
              "@type": "Question",
              "name": "Is ImpTrax TinyASR .NET multilingual?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. The catalog has 38 language packs covering 94 language and script codes. English, British English, French, Italian, Russian, Arabic, Spanish, German, Portuguese, Chinese, Hindi, Urdu and regional languages are all included, alongside other languages and script variants. See the languages hub for the full table."
              }
            },
            {
              "@type": "Question",
              "name": "Which languages are covered?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "38 model packs cover 94 language and script codes, from 73 base language codes. Dedicated guides exist for English (en), British English (en), French (fr), Italian (it), Russian (ru), Arabic (ar), Spanish (es), German (de), Portuguese (pt), Chinese (zh-Hans, zh-Hant), Hindi (hi, hi-Deva) and Urdu (ur) with regional languages. Other packs include Japanese, Korean, Vietnamese, Thai, Persian, Turkish, Polish, Dutch, Swedish and more. A pack lists the codes from its TZF header; test with your own recordings before shipping."
              }
            },
            {
              "@type": "Question",
              "name": "Which packages do I install?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Install both ImpTrax.TinyAsr.Net and ImpTrax.TinyAsr.Net.Runtime at the same version in the same project. Use dotnet add package ImpTrax.TinyAsr.Net --version 0.1.0 and dotnet add package ImpTrax.TinyAsr.Net.Runtime --version 0.1.0. Installing only the core package will not run."
              }
            },
            {
              "@type": "Question",
              "name": "Which .NET versions are supported?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Managed assemblies target .NET 8 and .NET 10. Use .NET 8 or .NET 10 for your project."
              }
            },
            {
              "@type": "Question",
              "name": "Which operating systems and architectures are in the runtime package?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The package README lists Windows, Linux and macOS, each with x64 and arm64, for the native runtime package. Test on your target platform and runtime identifier before shipping."
              }
            },
            {
              "@type": "Question",
              "name": "Is ImpTrax TinyASR .NET open source?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. The NuGet license metadata and repository report the Apache License 2.0 for the binding and pinned engine. The package README states that the binding and pinned engine use Apache 2.0 with NOTICE attribution preserved."
              }
            },
            {
              "@type": "Question",
              "name": "Does it run without an internet connection?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Models are downloaded separately on first use. After the model download, recognition runs on your machine with no cloud speech API in the loop, as described in the package README. Model downloads check size and SHA-256 before atomic replacement in the cache."
              }
            },
            {
              "@type": "Question",
              "name": "Does it support Urdu?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. The hi-mr-ur pack covers Hindi, Marathi and Urdu, with language codes including hi, hi-Deva, mr, mr-Deva and ur. Urdu is one of many covered languages; see the Urdu and regional languages guide."
              }
            },
            {
              "@type": "Question",
              "name": "How are models stored and cached?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Models are downloaded separately on first use and cached under the local application data directory in ImpTrax/TinyAsr. Pass a directory to the downloader or a cache directory to the path loaders to override the default cache. FromPath accepts compressed or plain files and FromBytes accepts the same formats in memory. Gzip expansion uses a separate content-addressed file and atomic rename."
              }
            },
            {
              "@type": "Question",
              "name": "What audio format does the file API accept?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Use 16 kHz PCM16 or float32 WAV, mono or stereo. Stereo is averaged. For raw audio, pass mono float samples in [-1, 1] as a float array, read-only memory or an async sequence of memory blocks. Resample other rates before calling the library. Processing checks cancellation between blocks of at most 8,000 samples."
              }
            },
            {
              "@type": "Question",
              "name": "What is TinyLid?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "TinyLid is the language detector included with the package. It uses the first 30 seconds of audio and returns null when it finds no speech or recognizes none of the candidate languages you pass. The recognizer itself always requires an explicit language code."
              }
            },
            {
              "@type": "Question",
              "name": "Why is my transcript empty or in the wrong language?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Confirm the audio is 16 kHz WAV, that the language code matches the pack, and that the pack actually contains that language. Try the included sample with a known WAV file first. The recognizer requires an explicit language; use TinyLid detection first when the language is unknown, then pass the detected code."
              }
            },
            {
              "@type": "Question",
              "name": "Which version is current and how do I report an issue?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Version 0.1.0 is the current release on NuGet, published December 30, 2026. Pin the exact version in your projects. For issues, use the ImpTrax TinyAsrDotNet issue tracker and include your operating system, architecture, .NET version, package version, model pack, language code and a short audio description. Do not attach private audio."
              }
            }
          ]
        }
      ]
    },
  },
  {
    slug: "architecture",
    path: "/tinyasr-dotnet/architecture",
    crumbLabel: "Architecture",
    title: "Open-Source Architecture of ImpTrax TinyASR .NET | Binding, ABI and Attribution",
    description: "How ImpTrax TinyASR .NET is built: Apache-2.0 .NET binding, pinned upstream tinyasr engine by dkaraush, native ABI 1 and engine version 10 checks, thread-safe factory and third-party model attribution.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/architecture",
    ogTitle: "Open-Source Architecture of ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: architectureHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Architecture",
              "item": "https://www.imptrax.com/tinyasr-dotnet/architecture"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/architecture#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/architecture",
          "name": "Open-Source Architecture of ImpTrax TinyASR .NET",
          "description": "How the Apache-2.0 .NET binding, pinned upstream tinyasr engine and third-party model collection fit together.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages",
    path: "/tinyasr-dotnet/languages",
    crumbLabel: "Languages",
    title: "Languages Supported by ImpTrax TinyASR .NET | 38 Language Packs",
    description: "Explore all 38 language packs and 94 language and script codes in ImpTrax TinyASR .NET: English, British English, French, Arabic, Russian, Spanish, German, Italian, Portuguese, Chinese, Hindi, Urdu and regional languages.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages",
    ogTitle: "Languages Supported by ImpTrax TinyASR .NET",
    ogType: "website",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_indexHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages",
          "name": "Languages Supported by ImpTrax TinyASR .NET",
          "description": "Explore all 38 language packs and 94 language and script codes in ImpTrax TinyASR .NET: English, British English, French, Arabic, Russian, Spanish, German, Italian, Portuguese, Chinese, Hindi, Urdu and regional languages.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/english",
    path: "/tinyasr-dotnet/languages/english",
    crumbLabel: "English",
    title: "English Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "Add local English speech recognition to a .NET app with ImpTrax.TinyAsr.Net. English (en) is available in five model packs, including en-es-it-pt and en-ru-uk. Apache-2.0.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/english",
    ogTitle: "English Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_englishHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "English",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/english"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/english#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/english",
          "name": "English Speech Recognition for .NET",
          "description": "Add local English speech recognition to a .NET app with ImpTrax.TinyAsr.Net. English (en) is available in five model packs, including en-es-it-pt and en-ru-uk. Apache-2.0.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/british-english",
    path: "/tinyasr-dotnet/languages/british-english",
    crumbLabel: "British English",
    title: "British English Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "Use ImpTrax TinyASR .NET for English speech with British English users. The catalog exposes one English code, en, across five packs; there is no separate en-GB code. Apache-2.0 .NET packages.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/british-english",
    ogTitle: "British English Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_british_englishHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "British English",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/british-english"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/british-english#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/british-english",
          "name": "British English Speech Recognition for .NET",
          "description": "Use ImpTrax TinyASR .NET for English speech with British English users. The catalog exposes one English code, en, across five packs; there is no separate en-GB code. Apache-2.0 .NET packages.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/french",
    path: "/tinyasr-dotnet/languages/french",
    crumbLabel: "French",
    title: "French Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "Add local French speech recognition to C# and .NET with ImpTrax TinyASR .NET. The fr-de model pack covers French (fr) and German (de) in about 32.3 MB compressed. Apache-2.0 .NET packages.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/french",
    ogTitle: "French Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_frenchHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "French",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/french"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/french#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/french",
          "name": "French Speech Recognition for .NET",
          "description": "Add local French speech recognition to C# and .NET with ImpTrax TinyASR .NET. The fr-de model pack covers French (fr) and German (de) in about 32.3 MB compressed. Apache-2.0 .NET packages.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/arabic",
    path: "/tinyasr-dotnet/languages/arabic",
    crumbLabel: "Arabic",
    title: "Arabic Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "Add local Arabic speech recognition to .NET with ImpTrax TinyASR .NET. The ar model pack lists ar and 11 regional Arabic variants (ar-EG, ar-Gulf, ar-Levantine, ar-MA and more). Apache-2.0.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/arabic",
    ogTitle: "Arabic Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_arabicHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Arabic",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/arabic"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/arabic#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/arabic",
          "name": "Arabic Speech Recognition for .NET",
          "description": "Add local Arabic speech recognition to .NET with ImpTrax TinyASR .NET. The ar model pack lists ar and 11 regional Arabic variants (ar-EG, ar-Gulf, ar-Levantine, ar-MA and more). Apache-2.0.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/russian",
    path: "/tinyasr-dotnet/languages/russian",
    crumbLabel: "Russian",
    title: "Russian Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "Add local Russian speech recognition to .NET with ImpTrax TinyASR .NET. The en-ru-uk model pack covers English (en), Russian (ru) and Ukrainian (uk) in about 33.4 MB compressed. Apache-2.0.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/russian",
    ogTitle: "Russian Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_russianHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Russian",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/russian"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/russian#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/russian",
          "name": "Russian Speech Recognition for .NET",
          "description": "Add local Russian speech recognition to .NET with ImpTrax TinyASR .NET. The en-ru-uk model pack covers English (en), Russian (ru) and Ukrainian (uk) in about 33.4 MB compressed. Apache-2.0.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/spanish",
    path: "/tinyasr-dotnet/languages/spanish",
    crumbLabel: "Spanish",
    title: "Spanish Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "Add local Spanish speech recognition to .NET with ImpTrax TinyASR .NET. The en-es-it-pt pack covers English (en), Spanish (es), Italian (it) and Portuguese (pt) in about 32.2 MB compressed. Apache-2.0.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/spanish",
    ogTitle: "Spanish Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_spanishHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Spanish",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/spanish"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/spanish#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/spanish",
          "name": "Spanish Speech Recognition for .NET",
          "description": "Add local Spanish speech recognition to .NET with ImpTrax TinyASR .NET. The en-es-it-pt pack covers English (en), Spanish (es), Italian (it) and Portuguese (pt) in about 32.2 MB compressed. Apache-2.0.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/german",
    path: "/tinyasr-dotnet/languages/german",
    crumbLabel: "German",
    title: "German Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "Add local German speech recognition to .NET with ImpTrax TinyASR .NET. The fr-de model pack covers French (fr) and German (de) in about 32.3 MB compressed. Apache-2.0.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/german",
    ogTitle: "German Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_germanHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "German",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/german"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/german#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/german",
          "name": "German Speech Recognition for .NET",
          "description": "Add local German speech recognition to .NET with ImpTrax TinyASR .NET. The fr-de model pack covers French (fr) and German (de) in about 32.3 MB compressed. Apache-2.0.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/italian",
    path: "/tinyasr-dotnet/languages/italian",
    crumbLabel: "Italian",
    title: "Italian Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "Add local Italian speech recognition to .NET with ImpTrax TinyASR .NET. The en-es-it-pt pack covers English (en), Spanish (es), Italian (it) and Portuguese (pt) in about 32.2 MB compressed. Apache-2.0.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/italian",
    ogTitle: "Italian Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_italianHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Italian",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/italian"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/italian#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/italian",
          "name": "Italian Speech Recognition for .NET",
          "description": "Add local Italian speech recognition to .NET with ImpTrax TinyASR .NET. The en-es-it-pt pack covers English (en), Spanish (es), Italian (it) and Portuguese (pt) in about 32.2 MB compressed. Apache-2.0.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/portuguese",
    path: "/tinyasr-dotnet/languages/portuguese",
    crumbLabel: "Portuguese",
    title: "Portuguese Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "Add local Portuguese speech recognition to .NET with ImpTrax TinyASR .NET. The en-es-it-pt pack covers English (en), Spanish (es), Italian (it) and Portuguese (pt) in about 32.2 MB compressed. Apache-2.0.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/portuguese",
    ogTitle: "Portuguese Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_portugueseHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Portuguese",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/portuguese"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/portuguese#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/portuguese",
          "name": "Portuguese Speech Recognition for .NET",
          "description": "Add local Portuguese speech recognition to .NET with ImpTrax TinyASR .NET. The en-es-it-pt pack covers English (en), Spanish (es), Italian (it) and Portuguese (pt) in about 32.2 MB compressed. Apache-2.0.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/chinese",
    path: "/tinyasr-dotnet/languages/chinese",
    crumbLabel: "Chinese",
    title: "Chinese Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "Add local Chinese speech recognition to .NET with ImpTrax TinyASR .NET. The zh model pack covers Simplified (zh-Hans) and Traditional (zh-Hant) Chinese in about 37.2 MB compressed. Apache-2.0.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/chinese",
    ogTitle: "Chinese Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_chineseHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Chinese",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/chinese"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/chinese#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/chinese",
          "name": "Chinese Speech Recognition for .NET",
          "description": "Add local Chinese speech recognition to .NET with ImpTrax TinyASR .NET. The zh model pack covers Simplified (zh-Hans) and Traditional (zh-Hant) Chinese in about 37.2 MB compressed. Apache-2.0.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/hindi",
    path: "/tinyasr-dotnet/languages/hindi",
    crumbLabel: "Hindi",
    title: "Hindi Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "Add local Hindi speech recognition to .NET with ImpTrax TinyASR .NET. The hi-mr-ur pack covers Hindi (hi, hi-Deva), Marathi (mr, mr-Deva) and Urdu (ur) in about 31.8 MB compressed. Apache-2.0.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/hindi",
    ogTitle: "Hindi Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_hindiHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Hindi",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/hindi"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/hindi#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/hindi",
          "name": "Hindi Speech Recognition for .NET",
          "description": "Add local Hindi speech recognition to .NET with ImpTrax TinyASR .NET. The hi-mr-ur pack covers Hindi (hi, hi-Deva), Marathi (mr, mr-Deva) and Urdu (ur) in about 31.8 MB compressed. Apache-2.0.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
  {
    slug: "languages/urdu-and-regional-languages",
    path: "/tinyasr-dotnet/languages/urdu-and-regional-languages",
    crumbLabel: "Urdu and Regional Languages",
    title: "Urdu and Regional Language Speech Recognition for .NET | ImpTrax TinyASR .NET",
    description: "ImpTrax TinyASR .NET covers Urdu (ur) plus regional and less-served languages such as Kurdish, Turkmen, Tajik, Uzbek, Kazakh, Kyrgyz, Tatar, Bashkir and more across 38 model packs. Apache-2.0.",
    canonical: "https://www.imptrax.com/tinyasr-dotnet/languages/urdu-and-regional-languages",
    ogTitle: "Urdu and Regional Languages Speech Recognition for .NET | ImpTrax TinyASR .NET",
    ogType: "article",
    ogImage: "https://www.imptrax.com/tinyasr-dotnet/assets/og-tinyasr-dotnet.png",
    html: languages_urdu_and_regional_languagesHtml,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.imptrax.com#organization",
          "name": "ImpTrax",
          "url": "https://www.imptrax.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.imptrax.com/imptrax-emblem.png"
          },
          "email": "info@ImpTrax.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1180 Avenue of the Americas, 8th Floor",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "postalCode": "10036",
            "addressCountry": "US"
          },
          "sameAs": [
            "https://www.linkedin.com/company/imptrax-corporation",
            "https://x.com/ImpTrax",
            "https://www.facebook.com/ImpTrax/"
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.imptrax.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "TinyASR .NET",
              "item": "https://www.imptrax.com/tinyasr-dotnet"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Urdu and Regional Languages",
              "item": "https://www.imptrax.com/tinyasr-dotnet/languages/urdu-and-regional-languages"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/tinyasr-dotnet/languages/urdu-and-regional-languages#webpage",
          "url": "https://www.imptrax.com/tinyasr-dotnet/languages/urdu-and-regional-languages",
          "name": "Urdu and Regional Languages Speech Recognition for .NET",
          "description": "ImpTrax TinyASR .NET covers Urdu (ur) plus regional and less-served languages such as Kurdish, Turkmen, Tajik, Uzbek, Kazakh, Kyrgyz, Tatar, Bashkir and more across 38 model packs. Apache-2.0.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/tinyasr-dotnet#package"
          }
        }
      ]
    },
  },
];

export const getTinyAsrDotnetPage = (slug: string): TinyAsrDotnetPageData | undefined =>
  TINYASR_DOTNET_PAGES.find((page) => page.slug === slug);
