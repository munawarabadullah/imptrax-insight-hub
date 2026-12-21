import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Markdown from "@/components/Markdown";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, FileText } from "lucide-react";
import {
  articles,
  articlesByCategory,
  categories,
  featuredArticle,
  getCategory,
  hub,
  type Article,
  type Category,
} from "@/lib/intelligenceHub";
import IntelligenceArticle from "./IntelligenceArticle";
import NotFound from "./NotFound";

const SITE_URL = "https://www.imptrax.com";

const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);

const FeedCard = ({ article }: { article: Article }) => {
  const category = getCategory(article.category);
  return (
    <Link to={`/intelligence-hub/${article.slug}`} className="block h-full ">
      <Card className="h-full border-border transition-colors hover:border-primary/40 ">
        <CardContent className="flex h-full flex-col p-6 ">
          <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wide ">
            <span className="text-primary ">{article.id}</span>
            <span className="text-muted-foreground/60 ">·</span>
            <span className="text-muted-foreground ">{category?.name ?? article.category}</span>
          </div>
          <h3 className="mb-3 text-lg font-semibold leading-snug text-foreground ">
            {article.title}
          </h3>
          <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground ">
            {article.abstract}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 text-xs text-muted-foreground ">
            <span>{article.author}</span>
            <span>·</span>
            <span>{article.readTime}</span>
            <span>·</span>
            <span>Verified {article.verified}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

const PillarFilter = ({ active }: { active?: string }) => (
  <div className="sticky top-16 z-40 border-b border-border bg-background/95 backdrop-blur ">
    <div className="container mx-auto flex gap-2 overflow-x-auto px-4 py-3 ">
      <Link
        to="/intelligence-hub"
        className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
          !active
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border text-foreground hover:border-primary/40 hover:text-primary"
        }`}
      >
        All Dispatches
      </Link>
      {categories.map((c) => (
        <Link
          key={c.slug}
          to={`/intelligence-hub/${c.slug}`}
          className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
            active === c.slug
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border text-foreground hover:border-primary/40 hover:text-primary"
          }`}
        >
          {c.name}
        </Link>
      ))}
    </div>
  </div>
);

const HubPage = ({ category }: { category?: Category }) => {
  const featured = featuredArticle();
  const feed = category ? articlesByCategory(category.slug) : articles;

  useEffect(() => {
    const title = category
      ? `${category.name} | ImpTrax Intelligence Hub`
      : `${hub.title} | ImpTrax`;
    document.title = title;
    const desc = category ? category.description : hub.description;
    let el = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("name", "description");
      document.head.appendChild(el);
    }
    el.setAttribute("content", desc);
  }, [category]);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Intelligence Hub", item: `${SITE_URL}/intelligence-hub` },
      ...(category
        ? [{ "@type": "ListItem", position: 3, name: category.name, item: `${SITE_URL}/intelligence-hub/${category.slug}` }]
        : []),
    ],
  };

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category ? category.name : hub.title,
    description: category ? category.description : hub.description,
    url: category ? `${SITE_URL}/intelligence-hub/${category.slug}` : `${SITE_URL}/intelligence-hub`,
    isPartOf: { "@type": "WebSite", name: "ImpTrax", url: SITE_URL },
    hasPart: feed.map((a) => ({
      "@type": "Article",
      headline: a.title,
      url: `${SITE_URL}/intelligence-hub/${a.slug}`,
      datePublished: a.date,
    })),
  };

  return (
    <div className="min-h-screen bg-background ">
      <JsonLd data={breadcrumb} />
      <JsonLd data={collection} />
      <Header />
      <main>
        <section className="bg-primary py-16 text-primary-foreground sm:py-20 ">
          <div className="container mx-auto px-4 ">
            <nav aria-label="Breadcrumb " className="mb-5 flex flex-wrap items-center gap-2 text-sm text-primary-foreground/70 ">
              <Link to="/" className="hover:text-primary-foreground ">Home</Link>
              <span>/</span>
              {category ? (
                <>
                  <Link to="/intelligence-hub" className="hover:text-primary-foreground ">Intelligence Hub</Link>
                  <span>/</span>
                  <span className="text-primary-foreground ">{category.name}</span>
                </>
              ) : (
                <span className="text-primary-foreground ">Intelligence Hub</span>
              )}
            </nav>
            <h1 className="mb-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl ">
              {category ? category.name : hub.title}
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-primary-foreground/85 ">
              {category ? category.purpose : hub.subhead}
            </p>
          </div>
        </section>

        <PillarFilter active={category?.slug} />

        <div className="container mx-auto px-4 py-12 ">
          {category ? (
            <div className="mb-10 max-w-3xl ">
              <Markdown content={category.body} />
            </div>
          ) : (
            <>
              <div className="mb-10 max-w-3xl ">
                <Markdown content={hub.body} />
              </div>
              {featured && (
                <Link to={`/intelligence-hub/${featured.slug}`} className="mb-12 block ">
                  <Card className="border-primary/30 bg-secondary/40 transition-colors hover:border-primary ">
                    <CardContent className="p-6 sm:p-8 ">
                      <div className="mb-3 flex flex-wrap items-center gap-2 ">
                        <Badge className="bg-primary text-primary-foreground ">Flagship</Badge>
                        <span className="font-mono text-xs uppercase tracking-wide text-primary ">{featured.id}</span>
                        <span className="font-mono text-xs uppercase tracking-wide text-muted-foreground ">· {getCategory(featured.category)?.name}</span>
                      </div>
                      <h2 className="mb-3 text-2xl font-bold text-foreground sm:text-3xl ">{featured.title}</h2>
                      <p className="mb-4 max-w-3xl leading-relaxed text-muted-foreground ">{featured.abstract}</p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary ">
                        Read the specification <ArrowRight className="h-4 w-4 " />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              )}
            </>
          )}

          {!category && (
            <section className="mb-12" aria-label="X-Y-T series">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge className="bg-primary text-primary-foreground">X-Y-T Series</Badge>
                <span className="font-mono text-xs uppercase tracking-wide text-muted-foreground">Trust & Exposure Matrix · Munawar Abadullah</span>
              </div>
              <h2 className="mb-2 text-xl font-bold text-foreground">The X-Y-T Trust & Exposure Matrix</h2>
              <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                A three-part specification for governing AI agents across personal and professional life: the
                foundational framework, the research thesis behind it, and the technical architecture for builders.
              </p>
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  { to: "/intelligence-hub/xyt-framework", num: "01 / 03", title: "The X-Y-T Framework", desc: "Classification is not authorization: the sixteen-cell boundary model, DET calibration and information-flow transitions." },
                  { to: "/intelligence-hub/xyt-research-thesis", num: "02 / 03", title: "The X-Y-T Research Thesis", desc: "Formal model, hypotheses H1-H6, design-science methodology and the four-part experimental programme." },
                  { to: "/intelligence-hub/xyt-technical-architecture", num: "03 / 03", title: "The X-Y-T Technical Architecture", desc: "Components, schemas, policy precedence, lifecycle, fail-closed controls and conformance tests CT-01 to CT-12." },
                ].map((p) => (
                  <Link key={p.to} to={p.to} className="group block h-full">
                    <Card className="h-full border-border transition-colors group-hover:border-primary/40">
                      <CardContent className="flex h-full flex-col p-6">
                        <span className="mb-3 font-mono text-xs uppercase tracking-wide text-primary">{p.num}</span>
                        <h3 className="mb-3 text-lg font-semibold leading-snug text-foreground group-hover:text-primary">{p.title}</h3>
                        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                          Read the paper <ArrowRight className="h-4 w-4" />
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <h2 className="mb-6 text-xl font-bold text-foreground ">
            {category ? `All ${category.name} dispatches` : "All dispatches"}
          </h2>
          {feed.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border p-10 text-center text-muted-foreground ">
              <FileText className="mx-auto mb-3 h-8 w-8 " />
              No dispatches in this vertical yet.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
              {feed.map((a) => (
                <FeedCard key={a.slug} article={a} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

const IntelligenceHub = () => {
  const { slug } = useParams<{ slug: string }>();
  if (!slug) return <HubPage />;
  const category = getCategory(slug);
  if (category) return <HubPage category={category} />;
  const article = articles.find((a) => a.slug === slug);
  if (article) return <IntelligenceArticle article={article} />;
  return <NotFound />;
};

export default IntelligenceHub;
