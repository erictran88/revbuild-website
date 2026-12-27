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
import { projects, weeks } from "@content/roadmap";
import { products } from "@content/products";
import { useCases } from "@content/use-cases";
import { getArticles, getTranslation } from "@/lib/articles";
import { locales, localePath, switchLocalePath } from "@/lib/i18n";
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

describe("roadmap", () => {
  it("shows the real number of weeks, sessions and prompts", () => {
    const { stats } = home.vi.hero;
    expect(stats.slice(0, 3).map((s) => Number(s.value))).toEqual([weeks.length, weeks.flatMap((w) => w.sessions).length, weeks.flatMap((w) => w.prompts).length]);
  });
  it("gives every prompt its own id and something to fill in or act on", () => {
    const prompts = weeks.flatMap((w) => w.prompts);
    expect(new Set(prompts.map((p) => p.id)).size).toBe(prompts.length);
    for (const p of prompts) expect(p.text.split("\n").length, p.id).toBeGreaterThanOrEqual(4);
    for (const p of projects) expect(weeks[p.week - 1], p.name).toBeDefined();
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
