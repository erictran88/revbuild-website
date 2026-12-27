import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { articleCategoryIds } from "@content/articles/categories";
import { founder } from "@content/founder";
import { locales, type Locale } from "@/lib/i18n";

const root = path.join(process.cwd(), "content/articles");

const frontmatter = z.object({
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use lowercase letters, digits and hyphens"),
  description: z.string().min(1),
  category: z.enum(articleCategoryIds),
  tags: z.array(z.string().min(1)).default([]),
  author: z.string().min(1).default(founder.name),
  date: z.coerce.date().transform((d) => d.toISOString().slice(0, 10)),
  updated: z.coerce.date().transform((d) => d.toISOString().slice(0, 10)).optional(),
  placeholder: z.boolean().default(false),
  /** Optional image under /public (16:9), shown on the article and when it is shared. */
  cover: z.string().startsWith("/").optional(),
});

export type Article = z.infer<typeof frontmatter> & {
  /** Folder name. Links the language versions of the same article. */
  key: string;
  locale: Locale;
  body: string;
  minutes: number;
};

function readArticle(key: string, locale: Locale): Article | null {
  const file = path.join(root, key, `${locale}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const parsed = frontmatter.safeParse(data);
  if (!parsed.success) {
    throw new Error(`Invalid frontmatter in content/articles/${key}/${locale}.md\n${z.prettifyError(parsed.error)}`);
  }
  const words = content.trim().split(/\s+/).length;
  return { ...parsed.data, key, locale, body: content, minutes: Math.max(1, Math.round(words / 220)) };
}

function load(): Article[] {
  const keys = fs.readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  const all = keys.flatMap((key) => locales.map((l) => readArticle(key, l)).filter((a) => a !== null));
  for (const locale of locales) {
    const slugs = all.filter((a) => a.locale === locale).map((a) => a.slug);
    const duplicate = slugs.find((s, i) => slugs.indexOf(s) !== i);
    if (duplicate) throw new Error(`Two ${locale} articles share the slug "${duplicate}"`);
  }
  return all.sort((a, b) => b.date.localeCompare(a.date) || a.key.localeCompare(b.key));
}

let cache: Article[] | null = null;
function allArticles(): Article[] {
  if (process.env.NODE_ENV === "development") return load();
  return (cache ??= load());
}

export const getArticles = (locale: Locale) => allArticles().filter((a) => a.locale === locale);

export const getArticle = (locale: Locale, slug: string) =>
  allArticles().find((a) => a.locale === locale && a.slug === slug) ?? null;

export const getTranslation = (article: Article, locale: Locale) =>
  allArticles().find((a) => a.key === article.key && a.locale === locale) ?? null;

/** Finds an article by a slug from any language, so the language switcher can redirect to the right one. */
export const findBySlugInAnyLocale = (slug: string) => allArticles().find((a) => a.slug === slug) ?? null;

export const getAllSlugs = () => [...new Set(allArticles().map((a) => a.slug))];
