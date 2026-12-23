export interface HubConfig {
  title: string;
  subhead: string;
  description: string;
  featured: string;
  body: string;
}

export interface Category {
  slug: string;
  name: string;
  purpose: string;
  description: string;
  order: number;
  body: string;
}

export interface Article {
  slug: string;
  id: string;
  title: string;
  category: string;
  abstract: string;
  author: string;
  readTime: string;
  verified: string;
  date: string;
  featured: boolean;
  tags: string[];
  pillar: string;
  service: string;
  heroEyebrow?: string;
  heroTitle?: string;
  heroDeck?: string;
  body: string;
}

const parseFrontmatter = (raw: string): { meta: Record<string, string>; body: string } => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    if (key) meta[key] = value;
  }
  return { meta, body: match[2] };
};

const slugFromPath = (path: string) => (path.split("/").pop() ?? "").replace(/\.md$/, "");

const categoryModules = import.meta.glob("../../.mds/intelligence-hub/categories/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const articleModules = import.meta.glob("../../.mds/intelligence-hub/articles/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const hubModules = import.meta.glob("../../.mds/intelligence-hub/hub.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const hubRaw = Object.values(hubModules)[0] ?? "";
const hubParsed = parseFrontmatter(hubRaw);

export const hub: HubConfig = {
  title: hubParsed.meta.title ?? "ImpTrax Intelligence Hub",
  subhead: hubParsed.meta.subhead ?? "",
  description: hubParsed.meta.description ?? "",
  featured: hubParsed.meta.featured ?? "",
  body: hubParsed.body,
};

export const categories: Category[] = Object.entries(categoryModules)
  .map(([path, raw]) => {
    const { meta, body } = parseFrontmatter(raw);
    return {
      slug: meta.slug ?? slugFromPath(path),
      name: meta.name ?? "",
      purpose: meta.purpose ?? "",
      description: meta.description ?? "",
      order: Number(meta.order ?? 99),
      body,
    };
  })
  .sort((a, b) => a.order - b.order);

export const articles: Article[] = Object.entries(articleModules)
  .map(([path, raw]) => {
    const { meta, body } = parseFrontmatter(raw);
    return {
      slug: slugFromPath(path),
      id: meta.id ?? "",
      title: meta.title ?? "",
      category: meta.category ?? "",
      abstract: meta.abstract ?? "",
      author: meta.author ?? "ImpTrax",
      readTime: meta.readTime ?? "",
      verified: meta.verified ?? "",
      date: meta.date ?? "",
      featured: meta.featured === "true",
      tags: (meta.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean),
      pillar: meta.pillar ?? "",
      service: meta.service ?? "",
      heroEyebrow: meta.heroEyebrow,
      heroTitle: meta.heroTitle,
      heroDeck: meta.heroDeck,
      body,
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const articlesByCategory = (slug: string) => articles.filter((a) => a.category === slug);

export const featuredArticle = () => articles.find((a) => a.slug === hub.featured) ?? articles.find((a) => a.featured) ?? articles[0];
