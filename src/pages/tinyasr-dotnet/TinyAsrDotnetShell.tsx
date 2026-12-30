import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { TinyAsrDotnetPageData } from "./tinyAsrDotnetData";
import "./tinyAsrDotnet.css";

interface TinyAsrDotnetShellProps {
  page: TinyAsrDotnetPageData;
}

/**
 * Shell for the ImpTrax TinyASR .NET product cluster: native Header/Footer
 * around the page fragment, breadcrumb trail, JSON-LD and SPA routing for
 * internal cluster links.
 */
const TinyAsrDotnetShell = ({ page }: TinyAsrDotnetShellProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isRoot = page.slug === "";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as Element | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      if (anchor.closest(".crumbs")) return;

      event.preventDefault();
      navigate(href);
    };

    root.addEventListener("click", handleClick);
    return () => root.removeEventListener("click", handleClick);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="ta-page" ref={ref}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(page.jsonLd) }}
        />
        <nav className="crumbs" aria-label="Breadcrumb">
          <div className="container">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              {isRoot ? (
                <li>
                  <span aria-current="page">TinyASR .NET</span>
                </li>
              ) : (
                <>
                  <li>
                    <Link to="/tinyasr-dotnet">TinyASR .NET</Link>
                  </li>
                  {page.slug.startsWith("languages/") ? (
                    <>
                      <li>
                        <Link to="/tinyasr-dotnet/languages">Languages</Link>
                      </li>
                      <li>
                        <span aria-current="page">{page.crumbLabel}</span>
                      </li>
                    </>
                  ) : (
                    <li>
                      <span aria-current="page">{page.crumbLabel}</span>
                    </li>
                  )}
                </>
              )}
            </ol>
          </div>
        </nav>
        <main id="main" dangerouslySetInnerHTML={{ __html: page.html }} />
      </div>
      <Footer />
    </div>
  );
};

export default TinyAsrDotnetShell;
