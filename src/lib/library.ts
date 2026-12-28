import "server-only";
import { articleCategories, audienceOf } from "@content/articles/categories";
import { ebooks, libraryUi, videos, type Audience, type LibraryKind } from "@content/library";
import { salesPrompts } from "@content/sales-prompts";
import { tasks } from "@content/tasks";
import { ui } from "@content/ui";
import { getArticles } from "@/lib/articles";
import { localePath, type Locale } from "@/lib/i18n";

export type LibraryItem = {
  id: string;
  kind: LibraryKind;
  audience: Audience;
  topic: string;
  title: string;
  text: string;
  href?: string;
  prompt?: string;
  cover?: string;
};

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Everything in the library, newest kinds of work first. Placeholder articles are left out. */
export function getLibrary(locale: Locale): LibraryItem[] {
  const contact = localePath(locale, "/contact");
  return [
    ...videos.map((v) => ({ ...v, id: v.youtube, kind: "video" as const })),
    ...getArticles(locale).filter((a) => !a.placeholder).map((a) => ({
      id: a.key,
      kind: "article" as const,
      audience: audienceOf(a.category),
      topic: `${articleCategories[a.category][locale]}, ${ui[locale].readMin(a.minutes)}`,
      title: a.title,
      text: a.description,
      cover: a.cover,
      href: localePath(locale, `/learn/${a.slug}`),
    })),
    ...ebooks.map((e) => ({ ...e, kind: "ebook" as const, href: `${contact}?ebook=${e.id}` })),
    // Prompts are written in Vietnamese only.
    ...(locale !== "vi" ? [] : [
      ...tasks.map((t) => ({ id: t.id, kind: "prompt" as const, audience: t.role.audience, topic: capital(t.role.label), title: t.title, text: t.use, prompt: t.prompt })),
      ...salesPrompts.map((p) => ({ id: p.id, kind: "prompt" as const, audience: "business" as const, topic: libraryUi[locale].salesTopic, title: p.title, text: p.use, prompt: p.text })),
    ]),
  ];
}
