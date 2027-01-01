// Urdu Dictator page cluster: content fragments, SEO metadata and JSON-LD.
// Source: Inbox V3-urdu-dictator (static reference pages + content/*.md).
// URLs are normalised to the site convention: no trailing slash, except the root.

import mainHtml from "./content/main.html?raw";
import urdu_voice_typing_windowsHtml from "./content/urdu-voice-typing-windows.html?raw";
import urdu_speech_to_text_offlineHtml from "./content/urdu-speech-to-text-offline.html?raw";
import urdu_english_mixed_dictationHtml from "./content/urdu-english-mixed-dictation.html?raw";
import best_urdu_voice_typing_apps_pcHtml from "./content/best-urdu-voice-typing-apps-pc.html?raw";
import faqHtml from "./content/faq.html?raw";
import urdu_voice_typing_for_diaspora_and_studentsHtml from "./content/urdu-voice-typing-for-diaspora-and-students.html?raw";

export interface UrduDictatorPageData {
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

export const URDU_DICTATOR_PAGES: UrduDictatorPageData[] = [
  {
    slug: "",
    path: "/urdu-dictator",
    crumbLabel: "Urdu Dictator",
    title: "Urdu Voice Typing for Windows – Free Urdu Speech to Text | ImpTrax",
    description: "Free Urdu voice typing for Windows 10/11. ImpTrax Urdu Dictator turns spoken Urdu, mixed Urdu-English and English into text in any app. Works offline and keeps your voice private.",
    canonical: "https://www.imptrax.com/urdu-dictator",
    ogTitle: "Urdu Voice Typing for Windows – Free Urdu Speech to Text",
    ogType: "website",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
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
              "name": "Urdu Dictator",
              "item": "https://www.imptrax.com/urdu-dictator"
            }
          ]
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://www.imptrax.com/urdu-dictator#app",
          "name": "ImpTrax Urdu Dictator",
          "alternateName": "Urdu Dictator",
          "url": "https://www.imptrax.com/urdu-dictator",
          "description": "Free Windows app that turns spoken Urdu, mixed Urdu-English and English into text in any app. Speech recognition runs on your PC, so it works offline after a one-time model download.",
          "applicationCategory": "UtilitiesApplication",
          "applicationSubCategory": "Speech-to-text dictation",
          "operatingSystem": "Windows 10/11 x64",
          "softwareVersion": "0.1.3.0",
          "downloadUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases/download/v0.1.3.0/ImpTraxUrduDictator-0.1.3.0-x64.exe",
          "installUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases",
          "softwareHelp": "https://www.imptrax.com/urdu-dictator/faq",
          "inLanguage": [
            "ur",
            "en"
          ],
          "isAccessibleForFree": true,
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "image": "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
          "screenshot": "https://www.imptrax.com/urdu-dictator/assets/app-general.webp",
          "featureList": [
            "Urdu, mixed Urdu-English and English dictation",
            "Works in any Windows app",
            "Offline after a one-time model download",
            "Recordings stay on your PC",
            "GPU acceleration via Vulkan with CPU fallback"
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/urdu-dictator#webpage",
          "url": "https://www.imptrax.com/urdu-dictator",
          "name": "Urdu Voice Typing for Windows – Free Urdu Speech to Text | ImpTrax Urdu Dictator",
          "about": {
            "@id": "https://www.imptrax.com/urdu-dictator#app"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "inLanguage": "en"
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Is ImpTrax Urdu Dictator really free?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. It is absolutely free, with no ads, no paid tier and no upsell. ImpTrax built it for the Urdu-speaking community."
              }
            },
            {
              "@type": "Question",
              "name": "Does Windows voice typing support Urdu?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Microsoft’s list of languages supported by voice typing in Windows 11 includes Hindi but not Urdu. ImpTrax Urdu Dictator adds Urdu voice typing to Windows 10 and 11 (64-bit) PCs."
              }
            },
            {
              "@type": "Question",
              "name": "Does Urdu voice typing work offline?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, after a one-time download of a speech model. The recommended Whisper Urdu Turbo model is 834 MiB. After that, speech recognition runs on your own PC and you do not need an internet connection to dictate."
              }
            },
            {
              "@type": "Question",
              "name": "Can it handle mixed Urdu and English?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. With the recommended Whisper Urdu Turbo model, you can speak Urdu, English, or a mix of both, which is how many people naturally talk."
              }
            },
            {
              "@type": "Question",
              "name": "What is the dictation shortcut?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The default is Ctrl + Space. Hold it while you speak and release to finish. Double-tap it for hands-free dictation, then press it once more to finish. Press Esc to discard a recording. Each recording can last up to five minutes. Earlier versions defaulted to Ctrl + Pause, but because most people use laptops and the Pause key is typically only found on full-size keyboards, we changed the default to Ctrl + Space. You can customize the shortcut anytime with Change Shortcut on the General page."
              }
            },
            {
              "@type": "Question",
              "name": "Windows says “unknown publisher” or shows a SmartScreen warning. Is it safe?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The installer is not code-signed yet, so Windows may show a blue “Windows protected your PC” SmartScreen message that names an unknown publisher. Download the installer from the official ImpTrax GitHub releases page. If you trust the source, select More info, then Run anyway. The installer does not need administrator rights."
              }
            }
          ]
        }
      ]
    },
  },
  {
    slug: "urdu-voice-typing-windows",
    path: "/urdu-dictator/urdu-voice-typing-windows",
    crumbLabel: "Urdu Voice Typing for Windows",
    title: "Urdu Voice Typing for PC: How to Type Urdu by Voice on Windows",
    description: "Step-by-step guide to Urdu voice typing on a Windows PC. Install the free ImpTrax Urdu Dictator, download the Urdu model, then hold Ctrl+Space and speak Urdu in Word or any app.",
    canonical: "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-windows",
    ogTitle: "Urdu Voice Typing for PC: How to Type Urdu by Voice on Windows",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    html: urdu_voice_typing_windowsHtml,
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
              "name": "Urdu Dictator",
              "item": "https://www.imptrax.com/urdu-dictator"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Urdu Voice Typing for Windows",
              "item": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-windows"
            }
          ]
        },
        {
          "@type": "HowTo",
          "@id": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-windows#howto",
          "name": "How to type Urdu by voice on a Windows PC",
          "description": "Set up free Urdu voice typing on Windows 10 or 11 with ImpTrax Urdu Dictator.",
          "totalTime": "PT10M",
          "supply": [
            {
              "@type": "HowToSupply",
              "name": "A working microphone"
            }
          ],
          "tool": [
            {
              "@type": "HowToTool",
              "name": "Windows 10/11 x64 PC"
            },
            {
              "@type": "HowToTool",
              "name": "ImpTrax Urdu Dictator"
            }
          ],
          "step": [
            {
              "@type": "HowToStep",
              "position": 1,
              "name": "Download and install Urdu Dictator",
              "text": "Download the free Windows installer from the official GitHub releases page and run it. The installer does not need administrator rights. If Windows shows a SmartScreen “unknown publisher” message, select More info, then Run anyway.",
              "url": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-windows#main"
            },
            {
              "@type": "HowToStep",
              "position": 2,
              "name": "Download the Urdu speech model",
              "text": "Open ImpTrax Urdu Dictator. On General, under Speech recognition model, select Download to get Whisper Urdu Turbo (834 MiB), the recommended Urdu model. Wait until the model finishes loading.",
              "url": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-windows#main"
            },
            {
              "@type": "HowToStep",
              "position": 3,
              "name": "Choose your microphone",
              "text": "Keep the system default microphone, or pick another input device from the Microphone list.",
              "url": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-windows#main"
            },
            {
              "@type": "HowToStep",
              "position": 4,
              "name": "Click where the text should go",
              "text": "Open Microsoft Word, a browser, email, a chat window or any other app, and place the cursor where you want the Urdu text.",
              "url": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-windows#main"
            },
            {
              "@type": "HowToStep",
              "position": 5,
              "name": "Hold Ctrl+Space and speak Urdu",
              "text": "Hold Ctrl + Space, speak your sentence in Urdu, then release the keys. Wait a brief moment after pressing the shortcut before you start speaking, so the first word is not cut off.",
              "url": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-windows#main"
            },
            {
              "@type": "HowToStep",
              "position": 6,
              "name": "Check the text",
              "text": "The text is copied to your clipboard and pasted into the original window if it is still in front. If you switched to another window, go back to your editor and press Ctrl + V.",
              "url": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-windows#main"
            }
          ]
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://www.imptrax.com/urdu-dictator#app",
          "name": "ImpTrax Urdu Dictator",
          "alternateName": "Urdu Dictator",
          "url": "https://www.imptrax.com/urdu-dictator",
          "description": "Free Windows app that turns spoken Urdu, mixed Urdu-English and English into text in any app. Speech recognition runs on your PC, so it works offline after a one-time model download.",
          "applicationCategory": "UtilitiesApplication",
          "applicationSubCategory": "Speech-to-text dictation",
          "operatingSystem": "Windows 10/11 x64",
          "softwareVersion": "0.1.3.0",
          "downloadUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases/download/v0.1.3.0/ImpTraxUrduDictator-0.1.3.0-x64.exe",
          "installUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases",
          "softwareHelp": "https://www.imptrax.com/urdu-dictator/faq",
          "inLanguage": [
            "ur",
            "en"
          ],
          "isAccessibleForFree": true,
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "image": "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
          "screenshot": "https://www.imptrax.com/urdu-dictator/assets/app-general.webp",
          "featureList": [
            "Urdu, mixed Urdu-English and English dictation",
            "Works in any Windows app",
            "Offline after a one-time model download",
            "Recordings stay on your PC",
            "GPU acceleration via Vulkan with CPU fallback"
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is the dictation shortcut?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The default is Ctrl + Space. Hold it while you speak and release to finish. Double-tap it for hands-free dictation, then press it once more to finish. Press Esc to discard a recording. Each recording can last up to five minutes. Earlier versions defaulted to Ctrl + Pause, but because most people use laptops and the Pause key is typically only found on full-size keyboards, we changed the default to Ctrl + Space. You can customize the shortcut anytime with Change Shortcut on the General page."
              }
            },
            {
              "@type": "Question",
              "name": "Can I use Urdu voice typing in Microsoft Word?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Urdu Dictator types into the app where your cursor is, including Microsoft Word, browsers, email and chat apps. Word’s own Dictate feature does not list Urdu among its supported or preview languages."
              }
            },
            {
              "@type": "Question",
              "name": "Why did the default shortcut change from Ctrl + Pause to Ctrl + Space?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Earlier versions defaulted to Ctrl + Pause, but because most people use laptops and the Pause key is typically only found on full-size keyboards, we changed the default to Ctrl + Space. You can also select Change Shortcut on the General page at any time to choose any other combination."
              }
            },
            {
              "@type": "Question",
              "name": "Windows says “unknown publisher” or shows a SmartScreen warning. Is it safe?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The installer is not code-signed yet, so Windows may show a blue “Windows protected your PC” SmartScreen message that names an unknown publisher. Download the installer from the official ImpTrax GitHub releases page. If you trust the source, select More info, then Run anyway. The installer does not need administrator rights."
              }
            }
          ]
        }
      ]
    },
  },
  {
    slug: "urdu-speech-to-text-offline",
    path: "/urdu-dictator/urdu-speech-to-text-offline",
    crumbLabel: "Offline Urdu Speech to Text",
    title: "Offline Urdu Speech to Text for Windows – Private Voice Typing",
    description: "Offline Urdu speech to text on your own PC. ImpTrax Urdu Dictator runs Whisper locally, works without internet after a one-time model download, and keeps recordings private.",
    canonical: "https://www.imptrax.com/urdu-dictator/urdu-speech-to-text-offline",
    ogTitle: "Offline Urdu Speech to Text for Windows – Private Voice Typing",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    html: urdu_speech_to_text_offlineHtml,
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
              "name": "Urdu Dictator",
              "item": "https://www.imptrax.com/urdu-dictator"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Offline Urdu Speech to Text",
              "item": "https://www.imptrax.com/urdu-dictator/urdu-speech-to-text-offline"
            }
          ]
        },
        {
          "@type": "Article",
          "@id": "https://www.imptrax.com/urdu-dictator/urdu-speech-to-text-offline#article",
          "headline": "Offline Urdu Speech to Text That Keeps Your Voice on Your PC",
          "description": "How ImpTrax Urdu Dictator does offline Urdu speech to text on Windows, with local processing and privacy.",
          "url": "https://www.imptrax.com/urdu-dictator/urdu-speech-to-text-offline",
          "mainEntityOfPage": "https://www.imptrax.com/urdu-dictator/urdu-speech-to-text-offline",
          "image": "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
          "datePublished": "2026-12-29",
          "dateModified": "2026-12-29",
          "inLanguage": "en",
          "author": {
            "@id": "https://www.imptrax.com#organization"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "about": {
            "@id": "https://www.imptrax.com/urdu-dictator#app"
          }
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://www.imptrax.com/urdu-dictator#app",
          "name": "ImpTrax Urdu Dictator",
          "alternateName": "Urdu Dictator",
          "url": "https://www.imptrax.com/urdu-dictator",
          "description": "Free Windows app that turns spoken Urdu, mixed Urdu-English and English into text in any app. Speech recognition runs on your PC, so it works offline after a one-time model download.",
          "applicationCategory": "UtilitiesApplication",
          "applicationSubCategory": "Speech-to-text dictation",
          "operatingSystem": "Windows 10/11 x64",
          "softwareVersion": "0.1.3.0",
          "downloadUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases/download/v0.1.3.0/ImpTraxUrduDictator-0.1.3.0-x64.exe",
          "installUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases",
          "softwareHelp": "https://www.imptrax.com/urdu-dictator/faq",
          "inLanguage": [
            "ur",
            "en"
          ],
          "isAccessibleForFree": true,
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "image": "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
          "screenshot": "https://www.imptrax.com/urdu-dictator/assets/app-general.webp",
          "featureList": [
            "Urdu, mixed Urdu-English and English dictation",
            "Works in any Windows app",
            "Offline after a one-time model download",
            "Recordings stay on your PC",
            "GPU acceleration via Vulkan with CPU fallback"
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Does Urdu voice typing work offline?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, after a one-time download of a speech model. The recommended Whisper Urdu Turbo model is 834 MiB. After that, speech recognition runs on your own PC and you do not need an internet connection to dictate."
              }
            },
            {
              "@type": "Question",
              "name": "Is my voice sent to the cloud?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Speech recognition runs locally on your PC. Your recordings and transcripts stay on your computer. The app uses the internet to download models and to check for updates."
              }
            },
            {
              "@type": "Question",
              "name": "Does it ever use the internet?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, to download speech models and to check for updates. It does not send your recordings or transcripts to a speech service."
              }
            },
            {
              "@type": "Question",
              "name": "Can I use it on a laptop without a graphics card?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. The app uses your graphics card through Vulkan when available and falls back to the CPU automatically. Keep “Allow CPU fallback if Vulkan is unavailable” checked."
              }
            }
          ]
        }
      ]
    },
  },
  {
    slug: "urdu-english-mixed-dictation",
    path: "/urdu-dictator/urdu-english-mixed-dictation",
    crumbLabel: "Mixed Urdu-English Dictation",
    title: "Mixed Urdu-English Dictation on Windows | ImpTrax Urdu Dictator",
    description: "Dictate Urdu, English or mixed Urdu-English speech on Windows. ImpTrax Urdu Dictator handles code-switching with the Whisper Urdu Turbo model. Free and offline.",
    canonical: "https://www.imptrax.com/urdu-dictator/urdu-english-mixed-dictation",
    ogTitle: "Mixed Urdu-English Dictation on Windows",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    html: urdu_english_mixed_dictationHtml,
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
              "name": "Urdu Dictator",
              "item": "https://www.imptrax.com/urdu-dictator"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Mixed Urdu-English Dictation",
              "item": "https://www.imptrax.com/urdu-dictator/urdu-english-mixed-dictation"
            }
          ]
        },
        {
          "@type": "Article",
          "@id": "https://www.imptrax.com/urdu-dictator/urdu-english-mixed-dictation#article",
          "headline": "Mixed Urdu-English Dictation: Speak the Way You Talk",
          "description": "Dictate Urdu, English or mixed Urdu-English on Windows with ImpTrax Urdu Dictator.",
          "url": "https://www.imptrax.com/urdu-dictator/urdu-english-mixed-dictation",
          "mainEntityOfPage": "https://www.imptrax.com/urdu-dictator/urdu-english-mixed-dictation",
          "image": "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
          "datePublished": "2026-12-29",
          "dateModified": "2026-12-29",
          "inLanguage": "en",
          "author": {
            "@id": "https://www.imptrax.com#organization"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "about": {
            "@id": "https://www.imptrax.com/urdu-dictator#app"
          }
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://www.imptrax.com/urdu-dictator#app",
          "name": "ImpTrax Urdu Dictator",
          "alternateName": "Urdu Dictator",
          "url": "https://www.imptrax.com/urdu-dictator",
          "description": "Free Windows app that turns spoken Urdu, mixed Urdu-English and English into text in any app. Speech recognition runs on your PC, so it works offline after a one-time model download.",
          "applicationCategory": "UtilitiesApplication",
          "applicationSubCategory": "Speech-to-text dictation",
          "operatingSystem": "Windows 10/11 x64",
          "softwareVersion": "0.1.3.0",
          "downloadUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases/download/v0.1.3.0/ImpTraxUrduDictator-0.1.3.0-x64.exe",
          "installUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases",
          "softwareHelp": "https://www.imptrax.com/urdu-dictator/faq",
          "inLanguage": [
            "ur",
            "en"
          ],
          "isAccessibleForFree": true,
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "image": "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
          "screenshot": "https://www.imptrax.com/urdu-dictator/assets/app-general.webp",
          "featureList": [
            "Urdu, mixed Urdu-English and English dictation",
            "Works in any Windows app",
            "Offline after a one-time model download",
            "Recordings stay on your PC",
            "GPU acceleration via Vulkan with CPU fallback"
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Can it handle mixed Urdu and English?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. With the recommended Whisper Urdu Turbo model, you can speak Urdu, English, or a mix of both, which is how many people naturally talk."
              }
            },
            {
              "@type": "Question",
              "name": "Which model should I use for mixed Urdu and English?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Use Whisper Urdu Turbo, the recommended model. It handles both Urdu and mixed Urdu-English speech. For pure English dictation and better English accuracy, switch to one of the English models."
              }
            },
            {
              "@type": "Question",
              "name": "Does it write Roman Urdu?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Urdu Dictator writes Urdu in Urdu script. It is made for speaking Urdu and getting Urdu text, including sentences that mix in English words."
              }
            },
            {
              "@type": "Question",
              "name": "Does Urdu voice typing work offline?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, after a one-time download of a speech model. The recommended Whisper Urdu Turbo model is 834 MiB. After that, speech recognition runs on your own PC and you do not need an internet connection to dictate."
              }
            }
          ]
        }
      ]
    },
  },
  {
    slug: "best-urdu-voice-typing-apps-pc",
    path: "/urdu-dictator/best-urdu-voice-typing-apps-pc",
    crumbLabel: "Urdu Voice Typing Options Compared",
    title: "Best Urdu Voice Typing for PC: Options Compared (2026)",
    description: "Compare Urdu voice typing options for PC: Google Docs voice typing, Windows voice typing, Word Dictate, Gboard and the free ImpTrax Urdu Dictator. Facts linked to official sources.",
    canonical: "https://www.imptrax.com/urdu-dictator/best-urdu-voice-typing-apps-pc",
    ogTitle: "Best Urdu Voice Typing for PC: Options Compared",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    html: best_urdu_voice_typing_apps_pcHtml,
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
              "name": "Urdu Dictator",
              "item": "https://www.imptrax.com/urdu-dictator"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Urdu Voice Typing Options Compared",
              "item": "https://www.imptrax.com/urdu-dictator/best-urdu-voice-typing-apps-pc"
            }
          ]
        },
        {
          "@type": "Article",
          "@id": "https://www.imptrax.com/urdu-dictator/best-urdu-voice-typing-apps-pc#article",
          "headline": "Best Urdu Voice Typing Options for PC, Compared",
          "description": "A factual comparison of Urdu voice typing options for PC and phone.",
          "url": "https://www.imptrax.com/urdu-dictator/best-urdu-voice-typing-apps-pc",
          "mainEntityOfPage": "https://www.imptrax.com/urdu-dictator/best-urdu-voice-typing-apps-pc",
          "image": "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
          "datePublished": "2026-12-29",
          "dateModified": "2026-12-29",
          "inLanguage": "en",
          "author": {
            "@id": "https://www.imptrax.com#organization"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "about": {
            "@id": "https://www.imptrax.com/urdu-dictator#app"
          }
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://www.imptrax.com/urdu-dictator#app",
          "name": "ImpTrax Urdu Dictator",
          "alternateName": "Urdu Dictator",
          "url": "https://www.imptrax.com/urdu-dictator",
          "description": "Free Windows app that turns spoken Urdu, mixed Urdu-English and English into text in any app. Speech recognition runs on your PC, so it works offline after a one-time model download.",
          "applicationCategory": "UtilitiesApplication",
          "applicationSubCategory": "Speech-to-text dictation",
          "operatingSystem": "Windows 10/11 x64",
          "softwareVersion": "0.1.3.0",
          "downloadUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases/download/v0.1.3.0/ImpTraxUrduDictator-0.1.3.0-x64.exe",
          "installUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases",
          "softwareHelp": "https://www.imptrax.com/urdu-dictator/faq",
          "inLanguage": [
            "ur",
            "en"
          ],
          "isAccessibleForFree": true,
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "image": "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
          "screenshot": "https://www.imptrax.com/urdu-dictator/assets/app-general.webp",
          "featureList": [
            "Urdu, mixed Urdu-English and English dictation",
            "Works in any Windows app",
            "Offline after a one-time model download",
            "Recordings stay on your PC",
            "GPU acceleration via Vulkan with CPU fallback"
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is the best free Urdu voice typing app for PC?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on where you write. Google Docs voice typing supports Urdu (Pakistan) and Urdu (India) and is free, but it works inside Google Docs in a browser. ImpTrax Urdu Dictator is a free Windows app that types Urdu into any app and works offline after a one-time model download."
              }
            },
            {
              "@type": "Question",
              "name": "Does Windows voice typing support Urdu?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Microsoft’s list of languages supported by voice typing in Windows 11 includes Hindi but not Urdu. ImpTrax Urdu Dictator adds Urdu voice typing to Windows 10 and 11 (64-bit) PCs."
              }
            },
            {
              "@type": "Question",
              "name": "Can I use Google Docs voice typing for Urdu?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Google lists Urdu (India) and Urdu (Pakistan) among the languages that work with voice typing in Google Docs. It runs in the latest Chrome, Edge or Safari, and the browser controls the speech-to-text service."
              }
            }
          ]
        }
      ]
    },
  },
  {
    slug: "faq",
    path: "/urdu-dictator/faq",
    crumbLabel: "FAQ",
    title: "ImpTrax Urdu Dictator FAQ: Free Urdu Voice Typing for Windows",
    description: "Answers about ImpTrax Urdu Dictator: is it free, does it work offline, privacy, Ctrl+Space shortcut, mixed Urdu-English, system requirements and the SmartScreen warning.",
    canonical: "https://www.imptrax.com/urdu-dictator/faq",
    ogTitle: "ImpTrax Urdu Dictator FAQ",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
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
              "name": "Urdu Dictator",
              "item": "https://www.imptrax.com/urdu-dictator"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "FAQ",
              "item": "https://www.imptrax.com/urdu-dictator/faq"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Is ImpTrax Urdu Dictator really free?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. It is absolutely free, with no ads, no paid tier and no upsell. ImpTrax built it for the Urdu-speaking community."
              }
            },
            {
              "@type": "Question",
              "name": "What is ImpTrax Urdu Dictator?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It is a free Windows app (Windows 10/11, 64-bit) that turns spoken Urdu, mixed Urdu-English and English into text in any app. It is built by ImpTrax, a New York-based software company, for the Urdu-speaking community."
              }
            },
            {
              "@type": "Question",
              "name": "Does Windows voice typing support Urdu?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Microsoft’s list of languages supported by voice typing in Windows 11 includes Hindi but not Urdu. ImpTrax Urdu Dictator adds Urdu voice typing to Windows 10 and 11 (64-bit) PCs."
              }
            },
            {
              "@type": "Question",
              "name": "What do I need to run it?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A 64-bit Windows 10 or Windows 11 PC, a working microphone, and about 1 GB of free disk space for the recommended Urdu model. You need the internet once, to download the model."
              }
            },
            {
              "@type": "Question",
              "name": "How do I install it?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Download the installer from the official GitHub releases page and run it. Then open Urdu Dictator and download the Whisper Urdu Turbo model on the General page. See the step-by-step guide."
              }
            },
            {
              "@type": "Question",
              "name": "Windows says “unknown publisher” or shows a SmartScreen warning. Is it safe?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The installer is not code-signed yet, so Windows may show a blue “Windows protected your PC” SmartScreen message that names an unknown publisher. Download the installer from the official ImpTrax GitHub releases page. If you trust the source, select More info, then Run anyway. The installer does not need administrator rights."
              }
            },
            {
              "@type": "Question",
              "name": "What is the dictation shortcut?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The default is Ctrl + Space. Hold it while you speak and release to finish. Double-tap it for hands-free dictation, then press it once more to finish. Press Esc to discard a recording. Each recording can last up to five minutes. Earlier versions defaulted to Ctrl + Pause, but because most people use laptops and the Pause key is typically only found on full-size keyboards, we changed the default to Ctrl + Space. You can customize the shortcut anytime with Change Shortcut on the General page."
              }
            },
            {
              "@type": "Question",
              "name": "Can it handle mixed Urdu and English?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. With the recommended Whisper Urdu Turbo model, you can speak Urdu, English, or a mix of both, which is how many people naturally talk."
              }
            },
            {
              "@type": "Question",
              "name": "Which speech model should I choose?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Whisper Urdu Turbo (834 MiB) is recommended for Urdu and mixed Urdu-English. Whisper Urdu Turbo Compact is a smaller Urdu option. For English-only dictation, choose one of the English models."
              }
            },
            {
              "@type": "Question",
              "name": "Does Urdu voice typing work offline?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, after a one-time download of a speech model. The recommended Whisper Urdu Turbo model is 834 MiB. After that, speech recognition runs on your own PC and you do not need an internet connection to dictate."
              }
            },
            {
              "@type": "Question",
              "name": "Is my voice sent to the cloud?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Speech recognition runs locally on your PC. Your recordings and transcripts stay on your computer. The app uses the internet to download models and to check for updates."
              }
            },
            {
              "@type": "Question",
              "name": "Does it work in Microsoft Word and browsers?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. It types wherever your cursor is, including Word, browsers, email and chat apps. The text is copied to your clipboard and pasted into the original window if it is still in front; otherwise press Ctrl + V."
              }
            },
            {
              "@type": "Question",
              "name": "Is there a time limit?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Each recording can last up to five minutes. Start a new recording to continue."
              }
            },
            {
              "@type": "Question",
              "name": "Does it run on Mac, Android or iPhone?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Urdu Dictator is a desktop app for 64-bit Windows 10 and Windows 11."
              }
            },
            {
              "@type": "Question",
              "name": "Where can I see the source and releases?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "On GitHub: https://github.com/ImpTrax/UrduDictator-Releases. All releases are at https://github.com/ImpTrax/UrduDictator-Releases/releases."
              }
            },
            {
              "@type": "Question",
              "name": "How can I send feedback or report a problem?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Email munawar@imptrax.com, or open an issue on the GitHub repository."
              }
            }
          ]
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://www.imptrax.com/urdu-dictator#app",
          "name": "ImpTrax Urdu Dictator",
          "alternateName": "Urdu Dictator",
          "url": "https://www.imptrax.com/urdu-dictator",
          "description": "Free Windows app that turns spoken Urdu, mixed Urdu-English and English into text in any app. Speech recognition runs on your PC, so it works offline after a one-time model download.",
          "applicationCategory": "UtilitiesApplication",
          "applicationSubCategory": "Speech-to-text dictation",
          "operatingSystem": "Windows 10/11 x64",
          "softwareVersion": "0.1.3.0",
          "downloadUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases/download/v0.1.3.0/ImpTraxUrduDictator-0.1.3.0-x64.exe",
          "installUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases",
          "softwareHelp": "https://www.imptrax.com/urdu-dictator/faq",
          "inLanguage": [
            "ur",
            "en"
          ],
          "isAccessibleForFree": true,
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "image": "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
          "screenshot": "https://www.imptrax.com/urdu-dictator/assets/app-general.webp",
          "featureList": [
            "Urdu, mixed Urdu-English and English dictation",
            "Works in any Windows app",
            "Offline after a one-time model download",
            "Recordings stay on your PC",
            "GPU acceleration via Vulkan with CPU fallback"
          ]
        }
      ]
    },
  },
  {
    slug: "urdu-voice-typing-for-diaspora-and-students",
    path: "/urdu-dictator/urdu-voice-typing-for-diaspora-and-students",
    crumbLabel: "For Diaspora and Students",
    title: "Urdu Voice Typing for Diaspora Families and Students | ImpTrax",
    description: "Bol kar Urdu likhein: speak Urdu and get Urdu text on Windows. A free voice typing app for diaspora families, students and anyone who finds the Urdu keyboard slow.",
    canonical: "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-for-diaspora-and-students",
    ogTitle: "Urdu Voice Typing for Diaspora Families and Students",
    ogType: "article",
    ogImage: "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
    html: urdu_voice_typing_for_diaspora_and_studentsHtml,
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
              "name": "Urdu Dictator",
              "item": "https://www.imptrax.com/urdu-dictator"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "For Diaspora and Students",
              "item": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-for-diaspora-and-students"
            }
          ]
        },
        {
          "@type": "Article",
          "@id": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-for-diaspora-and-students#article",
          "headline": "Urdu Voice Typing for the Diaspora, Families and Students",
          "description": "Free Urdu voice typing on Windows for diaspora families and students.",
          "url": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-for-diaspora-and-students",
          "mainEntityOfPage": "https://www.imptrax.com/urdu-dictator/urdu-voice-typing-for-diaspora-and-students",
          "image": "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
          "datePublished": "2026-12-29",
          "dateModified": "2026-12-29",
          "inLanguage": "en",
          "author": {
            "@id": "https://www.imptrax.com#organization"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "about": {
            "@id": "https://www.imptrax.com/urdu-dictator#app"
          }
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://www.imptrax.com/urdu-dictator#app",
          "name": "ImpTrax Urdu Dictator",
          "alternateName": "Urdu Dictator",
          "url": "https://www.imptrax.com/urdu-dictator",
          "description": "Free Windows app that turns spoken Urdu, mixed Urdu-English and English into text in any app. Speech recognition runs on your PC, so it works offline after a one-time model download.",
          "applicationCategory": "UtilitiesApplication",
          "applicationSubCategory": "Speech-to-text dictation",
          "operatingSystem": "Windows 10/11 x64",
          "softwareVersion": "0.1.3.0",
          "downloadUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases/download/v0.1.3.0/ImpTraxUrduDictator-0.1.3.0-x64.exe",
          "installUrl": "https://github.com/ImpTrax/UrduDictator-Releases/releases",
          "softwareHelp": "https://www.imptrax.com/urdu-dictator/faq",
          "inLanguage": [
            "ur",
            "en"
          ],
          "isAccessibleForFree": true,
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "image": "https://www.imptrax.com/urdu-dictator/assets/og-urdu-dictator.png",
          "screenshot": "https://www.imptrax.com/urdu-dictator/assets/app-general.webp",
          "featureList": [
            "Urdu, mixed Urdu-English and English dictation",
            "Works in any Windows app",
            "Offline after a one-time model download",
            "Recordings stay on your PC",
            "GPU acceleration via Vulkan with CPU fallback"
          ]
        }
      ]
    },
  },
];

export const getUrduDictatorPage = (slug: string): UrduDictatorPageData | undefined =>
  URDU_DICTATOR_PAGES.find((page) => page.slug === slug);
