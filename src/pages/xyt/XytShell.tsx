import { useEffect, useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useXytEffects } from "./useXytEffects";
import "./xyt.css";

interface XytShellProps {
  title: string;
  description: string;
  html: string;
  jsonLd: object;
}

/**
 * Production shell for the X-Y-T series pages: site Header/Footer and theme
 * around the V1 publication fragment (hero, chapters, plates, series band),
 * with all V1 behaviour wired by useXytEffects.
 */
const XytShell = ({ title, description, html, jsonLd }: XytShellProps) => {
  const ref = useRef<HTMLDivElement>(null);
  useXytEffects(ref);

  useEffect(() => {
    document.title = title;
    let el = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("name", "description");
      document.head.appendChild(el);
    }
    el.setAttribute("content", description);
  }, [title, description]);

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <div ref={ref} className="xyt-page" dangerouslySetInnerHTML={{ __html: html }} />
      <Footer />
    </div>
  );
};

export default XytShell;
