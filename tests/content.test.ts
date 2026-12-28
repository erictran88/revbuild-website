import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { founder } from "@content/founder";
import { about } from "@content/pages/about";
import { home } from "@content/pages/home";
import { contactForm } from "@content/contact-form";
import { offers } from "@content/offers";
import * as pages from "@content/pages/others";
import { liveLocales } from "@content/launch";
import { roles, tasks } from "@content/tasks";
import { leads, marketing, pipeline } from "@content/workflows";
import { products } from "@content/products";
import { useCases } from "@content/use-cases";
import { getArticles, getTranslation } from "@/lib/articles";
import { locales, localePath, switchLocalePath } from "@/lib/i18n";
import { isScene } from "@/components/scene";
import { getLibrary } from "@/lib/library";
import { isLivePage } from "@/lib/live";
import { formatVnd } from "@/lib/money";
import { matches } from "@/lib/search";
import sitemap from "@/app/sitemap";

/** Same shape in both languages: same keys and same list lengths. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]));
  return typeof value;
}

describe("bilingual content", () => {
  it("has matching structure in both languages", () => {
    if (home.en) expect(shape(home.vi)).toEqual(shape(home.en));
    expect(home.en || !liveLocales.includes("en"), "write home.en before opening English").toBeTruthy();
    expect(shape(about.vi)).toEqual(shape(about.en));
    expect(shape(founder.bio.vi)).toEqual(shape(founder.bio.en));
    expect(shape(contactForm.vi)).toEqual(shape(contactForm.en));
    for (const page of Object.values(pages)) expect(shape(page.vi)).toEqual(shape(page.en));
    for (const o of offers) expect(shape(o.deliverables.vi)).toEqual(shape(o.deliverables.en));
    for (const u of useCases) {
      for (const key of ["current", "workflow", "tools", "measures"] as const) expect(shape(u[key].vi), u.slug).toEqual(shape(u[key].en));
      expect(u.workflow.vi.map((s) => s.who)).toEqual(u.workflow.en.map((s) => s.who));
    }
    for (const p of products) expect(shape(p.detail.vi)).toEqual(shape(p.detail.en));
  });
  it("has every article in both languages, with matching metadata", () => {
    for (const locale of locales)
      for (const a of getArticles(locale))
        for (const other of locales) {
          const t = getTranslation(a, other);
          expect(t, `${a.key} is missing ${other}`).not.toBeNull();
          expect([t!.category, t!.date, t!.placeholder]).toEqual([a.category, a.date, a.placeholder]);
        }
  });
  it("keeps a person in charge of the decisions in every workflow", () => {
    for (const steps of [...useCases, ...products].flatMap((x) => (x.workflow ? [x.workflow.vi] : [])))
      expect(steps.filter((s) => s.who === "human").length).toBeGreaterThanOrEqual(2);
  });
  it("uses unique slugs and existing images", () => {
    for (const list of [products, useCases]) expect(new Set(list.map((p) => p.slug)).size).toBe(list.length);
    for (const p of products) if ("image" in p.cover) expect(fs.existsSync(path.join("public", p.cover.image))).toBe(true);
  });
  it("lists only open pages in the sitemap, never placeholders", () => {
    const urls = sitemap().map((e) => e.url.replace("https://revbuild.vn", ""));
    expect(urls).toContain("/vi");
    for (const url of urls) {
      const [, locale, ...rest] = url.split("/");
      expect(liveLocales, url).toContain(locale);
      expect(isLivePage(`/${rest.join("/")}`), url).toBe(true);
    }
    for (const x of [...products, ...getArticles("vi")].filter((x) => x.placeholder)) expect(urls.some((u) => u.endsWith(x.slug))).toBe(false);
  });
});

describe("homepage tasks and library", () => {
  it("lets every visitor finish the sentence and get a complete answer", () => {
    for (const r of roles) expect(r.tasks.length, r.id).toBeGreaterThanOrEqual(3);
    for (const t of tasks) {
      expect(t.id, "ids are used in links").toMatch(/^[a-z]+(-[a-z]+)*$/);
      expect(t.steps.map((s) => s.who), t.id).toEqual(["you", "ai", "you", "ai", "you"]);
      expect(t.prompt, t.id).toMatch(/\[[^\]]+\]/);
      expect(t.next.title && t.next.text, t.id).toBeTruthy();
      const article = getArticles("vi").find((a) => a.key === t.article);
      if (t.article) expect(article?.placeholder, `${t.id} → ${t.article}`).toBe(false);
    }
  });
  it("has articles and prompts, and no id twice", () => {
    const items = getLibrary("vi");
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
    for (const kind of ["article", "prompt"]) expect(items.filter((i) => i.kind === kind).length, kind).toBeGreaterThanOrEqual(3);
    for (const id of home.vi.library.first) expect(items.some((i) => i.id === id), id).toBe(true);
    for (const i of items) expect(i.href || i.prompt || i.kind === "video", i.id).toBeTruthy();
    expect(getLibrary("en").some((i) => i.kind === "prompt")).toBe(false);
  });
  it("gives every prompt enough to act on", () => {
    for (const i of getLibrary("vi")) if (i.prompt) expect(i.prompt.split("\n").length, i.id).toBeGreaterThanOrEqual(4);
  });
  it("draws a cover for every article that has no image", () => {
    for (const i of getLibrary("vi")) if (i.kind === "article" && !i.cover) expect(isScene(i.id), i.id).toBe(true);
  });
});

describe("areas of work", () => {
  it("starts and ends with a person, and leads to a prompt that exists", () => {
    for (const w of [marketing, leads, pipeline]) {
      expect([w.steps[0].who, w.steps[3].who], w.name).toEqual(["you", "you"]);
      expect(tasks.some((t) => t.id === w.task), w.name).toBe(true);
    }
  });
  it("adds up the forecast in the pipeline picture", () => {
    const million = (s: string) => Number(s.split(" ")[0]);
    const { stages, forecast } = pipeline.screen;
    const risky = stages.flatMap((s) => s.deals).filter((d) => d.risk).reduce((n, d) => n + million(d.value), 0);
    const safe = stages.slice(2).flatMap((s) => s.deals).filter((d) => !d.risk).reduce((n, d) => n + million(d.value), 0);
    expect(forecast.map((f) => million(f.value))).toEqual([safe, risky]);
  });
});

describe("helpers", () => {
  it("builds and switches language paths", () => {
    expect(localePath("vi")).toBe("/vi");
    expect(localePath("en", "/learn")).toBe("/en/learn");
    expect(localePath("vi", "/#register")).toBe("/vi#register");
    expect(switchLocalePath("/vi", "en")).toBe("/en");
    expect(switchLocalePath("/vi/build/x", "en")).toBe("/en/build/x");
  });
  it("formats prices for each language", () => {
    expect([formatVnd(499_000, "vi"), formatVnd(499_000, "en")]).toEqual(["499.000đ", "VND 499,000"]);
    expect([formatVnd(12_000_000, "vi"), formatVnd(12_000_000, "en")]).toEqual(["12 triệu đồng", "VND 12 million"]);
    expect(formatVnd(1_500_000, "vi")).toBe("1,5 triệu đồng");
  });
  it("searches Vietnamese with or without accents", () => {
    expect(matches("Tự động hóa đơn hàng", "tu dong don")).toBe(true);
    expect(matches("Tự động hóa", "động")).toBe(true);
    expect(matches("Hệ thống", "crm")).toBe(false);
  });
});
