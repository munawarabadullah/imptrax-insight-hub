// SQL Toolbelt page cluster: content fragments, SEO metadata and JSON-LD.
// Source: Inbox V5-sql-toolbelt (staging content + content-meta.json).
// URLs follow the site convention: no trailing slash, except the root.

import mainHtml from "./content/main.html?raw";
import sql_script_deployment_windowsHtml from "./content/sql-script-deployment-windows.html?raw";
import generate_sql_scriptsHtml from "./content/generate-sql-scripts.html?raw";
import dacpac_bacpac_exportHtml from "./content/dacpac-bacpac-export.html?raw";
import faqHtml from "./content/faq.html?raw";

export interface SqlToolbeltPageData {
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

export const SQL_TOOLBELT_PAGES: SqlToolbeltPageData[] = [
  {
    slug: "",
    path: "/sql-toolbelt",
    crumbLabel: "SQL Toolbelt",
    title: "ImpTrax SQL Toolbelt - Free SQL Server Script & Export Tool for Windows",
    description: "Free Windows utility for SQL Server: save connections, deploy batches of SQL files, generate object scripts and export DACPAC or BACPAC packages. No cloud account required.",
    canonical: "https://www.imptrax.com/sql-toolbelt",
    ogTitle: "ImpTrax SQL Toolbelt: SQL Server Scripts and Exports on Your PC",
    ogType: "website",
    ogImage: "https://www.imptrax.com/sql-toolbelt/assets/og-sql-toolbelt.png",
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
              "name": "SQL Toolbelt",
              "item": "https://www.imptrax.com/sql-toolbelt"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/sql-toolbelt#webpage",
          "url": "https://www.imptrax.com/sql-toolbelt",
          "name": "ImpTrax SQL Toolbelt",
          "description": "Free Windows utility for SQL Server scripting, batch deployment and database export.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/sql-toolbelt#app"
          }
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://www.imptrax.com/sql-toolbelt#app",
          "name": "ImpTrax SQL Toolbelt",
          "alternateName": "SQL Toolbelt",
          "url": "https://www.imptrax.com/sql-toolbelt",
          "description": "Windows x64 desktop utility for SQL Server: saved database connections, batch SQL script deployment, database object script generation and DACPAC or BACPAC export.",
          "applicationCategory": "UtilitiesApplication",
          "operatingSystem": "Windows (64-bit)",
          "softwareVersion": "0.1.3.0",
          "datePublished": "2026-12-30",
          "downloadUrl": "https://github.com/ImpTrax/SqlToolbelt-Releases/releases/latest/download/ImpTraxSqlToolbelt-x64.exe",
          "fileSize": "61429080",
          "publisher": {
            "@id": "https://www.imptrax.com#organization"
          },
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          }
        }
      ]
    },
  },
  {
    slug: "sql-script-deployment-windows",
    path: "/sql-toolbelt/sql-script-deployment-windows",
    crumbLabel: "Deploy SQL Scripts",
    title: "Batch Deploy SQL Scripts on Windows | ImpTrax SQL Toolbelt",
    description: "How to deploy a batch of .sql files against one SQL Server database on Windows with ImpTrax SQL Toolbelt: add scripts, check order, deploy and track status.",
    canonical: "https://www.imptrax.com/sql-toolbelt/sql-script-deployment-windows",
    ogTitle: "Deploy SQL Scripts in a Batch on Windows | ImpTrax SQL Toolbelt",
    ogType: "article",
    ogImage: "https://www.imptrax.com/sql-toolbelt/assets/og-sql-toolbelt.png",
    html: sql_script_deployment_windowsHtml,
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
              "name": "SQL Toolbelt",
              "item": "https://www.imptrax.com/sql-toolbelt"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Deploy SQL Scripts",
              "item": "https://www.imptrax.com/sql-toolbelt/sql-script-deployment-windows"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/sql-toolbelt/sql-script-deployment-windows#webpage",
          "url": "https://www.imptrax.com/sql-toolbelt/sql-script-deployment-windows",
          "name": "Deploy SQL Scripts in a Batch on Windows",
          "description": "Step-by-step guide to batch SQL script deployment with ImpTrax SQL Toolbelt.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/sql-toolbelt#app"
          }
        },
        {
          "@type": "HowTo",
          "@id": "https://www.imptrax.com/sql-toolbelt/sql-script-deployment-windows#howto",
          "name": "Deploy a batch of SQL scripts on Windows",
          "description": "Run many .sql files against one SQL Server database with ImpTrax SQL Toolbelt.",
          "step": [
            {
              "@type": "HowToStep",
              "position": 1,
              "text": "Select a saved profile from the Database Connections dropdown."
            },
            {
              "@type": "HowToStep",
              "position": 2,
              "text": "Add individual .sql files with Add Files or add a folder with Add Folder. Add subfolders separately."
            },
            {
              "@type": "HowToStep",
              "position": 3,
              "text": "Click the File Name column heading to sort numbered scripts. Scripts execute in the order shown on screen."
            },
            {
              "@type": "HowToStep",
              "position": 4,
              "text": "Select files in the Select column and choose Deploy Selected, or choose Deploy All."
            },
            {
              "@type": "HowToStep",
              "position": 5,
              "text": "Watch status icons and Deployed On timestamps. Use Cancel to stop a running batch or Clear to remove files from the list."
            }
          ]
        }
      ]
    },
  },
  {
    slug: "generate-sql-scripts",
    path: "/sql-toolbelt/generate-sql-scripts",
    crumbLabel: "Generate SQL Scripts",
    title: "Generate SQL Server Object Scripts from a Database | ImpTrax",
    description: "Generate .sql scripts for stored procedures, functions, tables, views, synonyms, triggers and indexes from a live SQL Server database with ImpTrax SQL Toolbelt on Windows.",
    canonical: "https://www.imptrax.com/sql-toolbelt/generate-sql-scripts",
    ogTitle: "Generate SQL Scripts from a Live SQL Server Database | ImpTrax",
    ogType: "article",
    ogImage: "https://www.imptrax.com/sql-toolbelt/assets/og-sql-toolbelt.png",
    html: generate_sql_scriptsHtml,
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
              "name": "SQL Toolbelt",
              "item": "https://www.imptrax.com/sql-toolbelt"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Generate SQL Scripts",
              "item": "https://www.imptrax.com/sql-toolbelt/generate-sql-scripts"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/sql-toolbelt/generate-sql-scripts#webpage",
          "url": "https://www.imptrax.com/sql-toolbelt/generate-sql-scripts",
          "name": "Generate SQL Scripts from a Live SQL Server Database",
          "description": "Guide to object script generation with ImpTrax SQL Toolbelt.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/sql-toolbelt#app"
          }
        },
        {
          "@type": "HowTo",
          "@id": "https://www.imptrax.com/sql-toolbelt/generate-sql-scripts#howto",
          "name": "Generate SQL Server object scripts",
          "description": "Write .sql files for database objects from a connected SQL Server database.",
          "step": [
            {
              "@type": "HowToStep",
              "position": 1,
              "text": "Pick a saved connection profile under Database Connections."
            },
            {
              "@type": "HowToStep",
              "position": 2,
              "text": "Select the object types you need: stored procedures, functions, tables, views, synonyms, triggers and indexes."
            },
            {
              "@type": "HowToStep",
              "position": 3,
              "text": "Choose Create, Create or Alter or Drop if Exists + Create for each selected type where available."
            },
            {
              "@type": "HowToStep",
              "position": 4,
              "text": "Turn on Ask for output folder to choose a folder each time, or use the default folder from Settings."
            },
            {
              "@type": "HowToStep",
              "position": 5,
              "text": "Select Generate Scripts and watch the progress bar, object count, Latest file path and output folder."
            },
            {
              "@type": "HowToStep",
              "position": 6,
              "text": "Review the generated .sql files before deploying them."
            }
          ]
        }
      ]
    },
  },
  {
    slug: "dacpac-bacpac-export",
    path: "/sql-toolbelt/dacpac-bacpac-export",
    crumbLabel: "DACPAC and BACPAC Export",
    title: "Export DACPAC and BACPAC from SQL Server on Windows | ImpTrax",
    description: "Export a schema-only DACPAC or a schema-and-data BACPAC package from SQL Server on Windows with ImpTrax SQL Toolbelt. Free for everyone, no cloud account required.",
    canonical: "https://www.imptrax.com/sql-toolbelt/dacpac-bacpac-export",
    ogTitle: "Export DACPAC or BACPAC from SQL Server on Windows | ImpTrax",
    ogType: "article",
    ogImage: "https://www.imptrax.com/sql-toolbelt/assets/og-sql-toolbelt.png",
    html: dacpac_bacpac_exportHtml,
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
              "name": "SQL Toolbelt",
              "item": "https://www.imptrax.com/sql-toolbelt"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "DACPAC and BACPAC Export",
              "item": "https://www.imptrax.com/sql-toolbelt/dacpac-bacpac-export"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/sql-toolbelt/dacpac-bacpac-export#webpage",
          "url": "https://www.imptrax.com/sql-toolbelt/dacpac-bacpac-export",
          "name": "Export DACPAC and BACPAC from SQL Server",
          "description": "Guide to DACPAC and BACPAC export with ImpTrax SQL Toolbelt.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/sql-toolbelt#app"
          }
        },
        {
          "@type": "HowTo",
          "@id": "https://www.imptrax.com/sql-toolbelt/dacpac-bacpac-export#howto",
          "name": "Export a DACPAC or BACPAC package",
          "description": "Create a schema-only DACPAC or schema-and-data BACPAC in ImpTrax SQL Toolbelt.",
          "step": [
            {
              "@type": "HowToStep",
              "position": 1,
              "text": "Choose a saved Database Connections profile."
            },
            {
              "@type": "HowToStep",
              "position": 2,
              "text": "Select DACPAC (Schema Only) or BACPAC (Schema + Data)."
            },
            {
              "@type": "HowToStep",
              "position": 3,
              "text": "Choose the output path: keep Use default output path checked for a timestamped package in the Settings folder, or clear it and browse."
            },
            {
              "@type": "HowToStep",
              "position": 4,
              "text": "Check the Output File path before selecting Export. Choose a new filename to keep an earlier export."
            },
            {
              "@type": "HowToStep",
              "position": 5,
              "text": "Wait for Database export completed. Use Cancel to stop an export in progress."
            }
          ]
        }
      ]
    },
  },
  {
    slug: "faq",
    path: "/sql-toolbelt/faq",
    crumbLabel: "FAQ",
    title: "ImpTrax SQL Toolbelt FAQ: Free SQL Server Utility for Windows",
    description: "Answers about ImpTrax SQL Toolbelt: free-use license, no cloud account, admin rights, batch deploy failures, DACPAC/BACPAC export, storage, updates and resetting app data.",
    canonical: "https://www.imptrax.com/sql-toolbelt/faq",
    ogTitle: "ImpTrax SQL Toolbelt: Frequently Asked Questions",
    ogType: "article",
    ogImage: "https://www.imptrax.com/sql-toolbelt/assets/og-sql-toolbelt.png",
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
              "name": "SQL Toolbelt",
              "item": "https://www.imptrax.com/sql-toolbelt"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "FAQ",
              "item": "https://www.imptrax.com/sql-toolbelt/faq"
            }
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://www.imptrax.com/sql-toolbelt/faq#webpage",
          "url": "https://www.imptrax.com/sql-toolbelt/faq",
          "name": "ImpTrax SQL Toolbelt FAQ",
          "description": "Frequently asked questions about ImpTrax SQL Toolbelt.",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "isPartOf": {
            "@id": "https://www.imptrax.com#website"
          },
          "about": {
            "@id": "https://www.imptrax.com/sql-toolbelt#app"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://www.imptrax.com/sql-toolbelt/faq#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Is ImpTrax SQL Toolbelt free?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. ImpTrax SQL Toolbelt is free-to-use proprietary software for personal, professional, commercial, ordinary business and enterprise use. No software license, paid license, subscription, usage fee or support contract is required. The source code is closed. Optional corporate maintenance, technical support or other professional services can be contracted separately and are not required to use the application."
              }
            },
            {
              "@type": "Question",
              "name": "Do I need a cloud account?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. The release README states that no cloud account is required. You need a 64-bit Windows PC and network access to the SQL Server instances you work with."
              }
            },
            {
              "@type": "Question",
              "name": "Does the installer need administrator rights?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. The release README states that the installer does not need administrator rights. It adds a Start menu entry and a desktop shortcut named ImpTrax SQL Toolbelt. The window is designed for at least 1280 x 720 pixels."
              }
            },
            {
              "@type": "Question",
              "name": "What tasks does SQL Toolbelt cover?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Four workflows: save database connections; deploy batches of .sql files; generate object scripts for stored procedures, functions, tables, views, synonyms, triggers and indexes; and export DACPAC (schema only) or BACPAC (schema and data) packages."
              }
            },
            {
              "@type": "Question",
              "name": "What happens if a script fails during a batch deploy?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A failed script does not stop the batch. Later scripts can still run. Check the status icons and timestamps, fix the problem, then select only the files that need another run."
              }
            },
            {
              "@type": "Question",
              "name": "What does Drop if Exists + Create do?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It writes a script that drops the existing object before recreating it. Running this script for a table deletes its data, and dependencies can also prevent the drop. Use it only when you intend to replace the object."
              }
            },
            {
              "@type": "Question",
              "name": "Can I import a BACPAC or publish a DACPAC?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The release documentation describes export only: DACPAC (schema only) and BACPAC (schema and data). No import workflow is documented."
              }
            },
            {
              "@type": "Question",
              "name": "Which SQL Server versions are supported?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The release README does not publish a SQL Server version matrix yet. The app needs network access to the SQL Server instances you work with. Test your target instance before relying on the tool for production work."
              }
            },
            {
              "@type": "Question",
              "name": "Where are my connections and settings stored?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "User data lives on your PC under %LocalAppData%\\ImpTrax\\ImpTraxSqlToolbelt\\. The README states that connection profiles, including passwords, are stored in an encrypted local database under your user data folder. Settings include SQL file extensions, a delay between scripts from 0 to 3000 milliseconds, the default script output folder and the application theme."
              }
            },
            {
              "@type": "Question",
              "name": "What does Reset app data remove?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Reset app data permanently removes saved connections and passwords, the SQL file list, application settings, and the app's encryption key in Windows Credential Manager. Your SQL files, exported packages and SQL Server databases stay intact. The app restarts with default settings and you must add your connections again."
              }
            },
            {
              "@type": "Question",
              "name": "Does SQL Toolbelt send my SQL or database contents to ImpTrax?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The release README states that ImpTrax SQL Toolbelt does not send your SQL, connection strings or database contents to ImpTrax. The README also states that the app connects to GitHub for the update manifest and installer, and connects to your SQL Server instances when you test a connection, deploy files, generate scripts or export a database."
              }
            },
            {
              "@type": "Question",
              "name": "How do updates work?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The app checks for updates shortly after startup and every 30 minutes. You can check manually from About. When a newer release is available, the app downloads and verifies the installer automatically. Finish any running SQL work before installing the update. Saved connections, settings and the SQL file list are preserved."
              }
            },
            {
              "@type": "Question",
              "name": "What if Mandatory encryption fails on a local server?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Local development servers often use a self-signed certificate or a certificate whose name does not match the host, so Mandatory encryption can fail. Trust server certificate keeps encryption with Mandatory but skips certificate validation; use it only if you trust the server and understand the risk. Optional allows unencrypted traffic when the server does not require encryption; use it only for isolated local testing with non-sensitive data."
              }
            },
            {
              "@type": "Question",
              "name": "Where can I check the software license?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Open About from the version line at the bottom of the app sidebar to see updates and the full software license included with the application."
              }
            }
          ]
        }
      ]
    },
  },
];

export const getSqlToolbeltPage = (slug: string): SqlToolbeltPageData | undefined =>
  SQL_TOOLBELT_PAGES.find((page) => page.slug === slug);
