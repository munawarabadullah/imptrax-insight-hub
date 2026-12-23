import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Markdown from "@/components/Markdown";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { articlesByCategory, getArticle, getCategory, type Article } from "@/lib/intelligenceHub";

const SITE_URL = "https://www.imptrax.com";

const IntelligenceArticle = ({ article }: { article: Article }) => {
  const category = getCategory(article.category);

  useEffect(() => {
    document.title = `${article.title} | ImpTrax Intelligence Hub`;
    let el = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("name", "description");
      document.head.appendChild(el);
    }
    el.setAttribute("content", article.abstract);
  }, [article]);

  const pillar = article.pillar ? getArticle(article.pillar) : undefined;
  const related = articlesByCategory(article.category).filter((a) => a.slug !== article.slug).slice(0, 3);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Intelligence Hub", item: `${SITE_URL}/intelligence-hub` },
      ...(category
        ? [{ "@type": "ListItem", position: 3, name: category.name, item: `${SITE_URL}/intelligence-hub/${category.slug}` }]
        : []),
      { "@type": "ListItem", position: category ? 4 : 3, name: article.title, item: `${SITE_URL}/intelligence-hub/${article.slug}` },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.abstract,
    url: `${SITE_URL}/intelligence-hub/${article.slug}`,
    datePublished: article.date,
    author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: "ImpTrax", url: SITE_URL },
    articleSection: category?.name,
    keywords: article.tags.join(","),
  };

  return (
    <div className="min-h-screen bg-background ">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Header />
      <main>
        {article.heroDeck ? (
          <section className="bg-gradient-hero py-16 text-primary-foreground sm:py-20">
            <div className="container mx-auto px-4">
              <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-primary-foreground/70">
                <Link to="/" className="hover:text-primary-foreground">Home</Link>
                <span>/</span>
                <Link to="/intelligence-hub" className="hover:text-primary-foreground">Intelligence Hub</Link>
                {category && (
                  <>
                    <span>/</span>
                    <Link to={`/intelligence-hub/${category.slug}`} className="hover:text-primary-foreground">{category.name}</Link>
                  </>
                )}
              </nav>
              <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wide">
                <span className="rounded-full border border-white/40 px-3 py-1">{article.id}</span>
                {category && <span className="rounded-full border border-white/40 px-3 py-1">{category.name}</span>}
              </div>
              {article.heroEyebrow && (
                <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-[#8fdde2]">{article.heroEyebrow}</p>
              )}
              <h1 className="max-w-4xl">{article.heroTitle ?? article.title}</h1>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-primary-foreground/85">{article.heroDeck}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-primary-foreground/80">
                <span>By {article.author}</span>
                <span>·</span>
                <span>Chief Solution Architect</span>
                <span>·</span>
                <span>ImpTrax</span>
                <span>·</span>
                <span>{article.readTime}</span>
                <span>·</span>
                <span>Verified {article.verified}</span>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-full border border-white/50 bg-white/10 px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/20"
                >
                  Print / Save as PDF
                </button>
              </div>
            </div>
          </section>
        ) : (
        <section className="border-b border-border bg-secondary/40 py-10 ">
          <div className="container mx-auto px-4 ">
            <nav aria-label="Breadcrumb " className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground ">
              <Link to="/" className="hover:text-primary ">Home</Link>
              <span>/</span>
              <Link to="/intelligence-hub" className="hover:text-primary ">Intelligence Hub</Link>
              {category && (
                <>
                  <span>/</span>
                  <Link to={`/intelligence-hub/${category.slug}`} className="hover:text-primary ">{category.name}</Link>
                </>
              )}
              <span>/</span>
              <span className="text-foreground ">{article.title}</span>
            </nav>
            <div className="mb-3 flex flex-wrap items-center gap-2 ">
              <Badge variant="outline" className="border-primary/30 font-mono text-xs uppercase tracking-wide text-primary ">
                {article.id}
              </Badge>
              {category && (
                <Link to={`/intelligence-hub/${category.slug}`}>
                  <Badge variant="secondary" className="font-mono text-xs uppercase tracking-wide ">
                    {category.name}
                  </Badge>
                </Link>
              )}
            </div>
            <h1 className="max-w-4xl text-3xl font-bold leading-tight text-foreground sm:text-4xl ">
              {article.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground ">
              <span>Architect: {article.author}</span>
              <span>·</span>
              <span>{article.readTime}</span>
              <span>·</span>
              <span>Verified {article.verified}</span>
            </div>
          </div>
        </section>
        )}

        <article className="container mx-auto max-w-3xl px-4 py-12 ">
          <Markdown content={article.body} />

          {(pillar || article.service) && (
            <div className="mt-12 rounded-lg border border-primary/20 bg-secondary/40 p-6 ">
              <h2 className="mb-3 text-lg font-bold text-foreground ">Continue from here</h2>
              <ul className="space-y-2 text-sm ">
                {pillar && (
                  <li>
                    <Link to={`/intelligence-hub/${pillar.slug}`} className="inline-flex items-center gap-1 font-medium text-primary hover:underline ">
                      Pillar: {pillar.title} <ArrowRight className="h-4 w-4 " />
                    </Link>
                  </li>
                )}
                {article.service && (
                  <li>
                    <Link to={article.service} className="inline-flex items-center gap-1 font-medium text-primary hover:underline ">
                      Commercial service page <ArrowRight className="h-4 w-4 " />
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-12 ">
              <h2 className="mb-4 text-xl font-bold text-foreground ">More in {category?.name}</h2>
              <ul className="space-y-3 ">
                {related.map((a) => (
                  <li key={a.slug}>
                    <Link to={`/intelligence-hub/${a.slug}`} className="group flex items-baseline justify-between gap-4 rounded-lg border border-border p-4 transition-colors hover:border-primary/40 ">
                      <span className="font-medium text-foreground group-hover:text-primary ">{a.title}</span>
                      <span className="shrink-0 font-mono text-xs text-muted-foreground ">{a.id}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Link to="/intelligence-hub" className="mt-12 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline ">
            <ArrowLeft className="h-4 w-4 " /> Back to the Intelligence Hub
          </Link>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default IntelligenceArticle;
