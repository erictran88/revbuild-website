import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const paths = ["", "/learn", "/apply", "/apply/ai-prospecting", "/build", "/build/revbuild-website", "/build/quote-to-order-flow", "/services", "/about", "/contact"];
/** The same build with every page open, see playwright.config.ts */
const all = "http://localhost:3212";
const live = ["/vi", "/vi/contact"];
const pages = [
  ...["vi", "en"].flatMap((l) => paths.map((p) => `/${l}${p}`)),
  "/vi/learn/crm-khong-cuu-duoc-quy-trinh-chua-ro",
  "/en/learn/crm-wont-fix-an-unclear-process",
];

for (const path of [...live, ...pages.map((p) => all + p)]) {
  test(`${path} renders cleanly`, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(e.message));
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", path.replace(all, "").slice(1, 3));
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), "horizontal overflow").toBeLessThanOrEqual(0);
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes[0].target} ${v.nodes[0].failureSummary}`)).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test("every internal link works", async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of pages) {
    const html = await (await request.get(all + path)).text();
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) links.add(href);
  }
  expect(links.size).toBeGreaterThan(25);
  for (const href of links) expect((await request.get(all + href)).status(), href).toBe(200);
  await page.goto("/vi");
  for (const id of ["lo-trinh", "nguoi-va-ai", "giu-cho", "doanh-nghiep"]) await expect(page.locator(`#${id}`)).toHaveCount(1);
});

test("redirects to Vietnamese and returns real 404s", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/vi$/);
  for (const path of ["/en/nope", "/en/build/nope", "/en/apply/nope", "/en/learn/nope"]) expect((await request.get(all + path)).status(), path).toBe(404);
  expect((await request.get("/vi/nope")).status()).toBe(404);
  await page.goto(`${all}/en/nope`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page hasn't been built.");
});

test("the header leads to each part of the homepage", async ({ page, viewport }) => {
  await page.goto("/vi/contact");
  const banner = page.getByRole("banner");
  if (viewport!.width < 1024) await banner.getByRole("button", { name: "Menu" }).click();
  await banner.getByRole("link", { name: "Doanh nghiệp" }).click();
  await expect(page).toHaveURL(/\/vi#doanh-nghiep$/);
  await expect(page.locator("#doanh-nghiep h2")).toBeInViewport();
  await banner.getByRole("link", { name: "Giữ chỗ" }).click();
  await expect(page.locator("#giu-cho h2")).toBeInViewport();
});

test("articles can be searched without accents, filtered, and shared by URL", async ({ page }) => {
  await page.goto(`${all}/vi/learn`);
  await page.getByRole("searchbox").fill("quy trinh chua ro");
  await expect(page.locator("main article")).toHaveCount(1);
  await page.getByRole("searchbox").fill("");
  await page.getByRole("button", { name: "Năng suất" }).click();
  await expect(page).toHaveURL(/topic=productivity/);
  await page.reload();
  await expect(page.locator("main article")).toHaveCount(1);
  await page.getByRole("searchbox").fill("zzz");
  await page.getByRole("button", { name: "Xóa bộ lọc" }).click();
  await expect(page.locator("main article")).toHaveCount(8);
});

test("build page filters by category", async ({ page }) => {
  await page.goto(`${all}/en/build`);
  await page.getByRole("button", { name: "AI Agents" }).click();
  await expect(page.locator("main article")).toHaveCount(1);
});

test("the climb and the blocks open one week at a time", async ({ page }) => {
  await page.goto("/vi");
  const week = (n: number) => page.locator(`#noi-dung-${n}`);
  await expect(week(1)).toBeVisible();
  await page.getByRole("button", { name: /Tìm đúng khách để gọi/ }).click();
  await expect(week(2)).toBeVisible();
  await expect(week(1)).toBeHidden();
  // The same block works twice, even though the address does not change the second time.
  for (let click = 0; click < 2; click++) {
    await page.getByRole("link", { name: "Tuần 6 Quy trình" }).click();
    await expect(week(6)).toBeVisible();
    await expect(page.getByRole("button", { name: /Biến cách làm thành quy trình/ })).toBeInViewport();
    await page.getByRole("button", { name: /Biến cách làm thành quy trình/ }).click();
    await expect(week(6)).toBeHidden();
  }
  await page.goto("/vi/contact");
  await page.goto("/vi#tuan-4");
  await expect(week(4)).toBeVisible();
  await expect(page.getByRole("button", { name: /Theo sát mà không làm phiền/ })).toBeInViewport();
});

test("every open week is readable and accessible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const n of [3, 6]) {
    await page.goto("/vi/contact");
    await page.goto(`/vi#tuan-${n}`);
    await expect(page.locator(`#noi-dung-${n}`)).toBeVisible();
    const axe = await new AxeBuilder({ page }).include("#lo-trinh").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  }
});

test("a prompt can be chosen and copied", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/vi");
  const week = page.locator("#noi-dung-1");
  await week.getByRole("button", { name: "Bắt AI tự soát lỗi" }).click();
  await week.getByRole("button", { name: "Chép mẫu này" }).click();
  await expect(week.getByRole("status")).toContainText("Đã chép");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Soát lại câu trả lời vừa rồi");
});

test("a job shows which steps are yours and which are AI's", async ({ page }) => {
  await page.goto("/vi");
  const section = page.locator("#nguoi-va-ai");
  await expect(section.getByRole("listitem")).toHaveCount(5);
  await section.getByRole("button", { name: "Trợ lý AI cho đội sales" }).click();
  await expect(section.getByRole("listitem").first()).toContainText("Tóm tắt hồ sơ khách");
  await expect(section.locator('[data-who="human"]')).toHaveCount(2);
});

test("a seat can be saved with a name, a Zalo number and one task", async ({ page, request }, info) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.2.0.${info.workerIndex}` });
  await page.goto("/vi");
  await page.evaluate(() => ((window as Window & { dataLayer?: unknown[] }).dataLayer = []));
  await page.locator("#giu-cho").getByRole("button", { name: "Giữ chỗ" }).click();
  await expect(page.getByLabel("Tên của bạn")).toBeFocused();
  await expect(page.getByText("Vui lòng điền mục này.")).toHaveCount(3);

  const name = `Người Thử ${info.project.name} ${Date.now()}`;
  await page.getByLabel("Tên của bạn").fill(name);
  await page.getByLabel("Số Zalo").fill("0900 000 000");
  await page.getByLabel("Việc bạn muốn làm cùng AI").fill("Báo giá");
  await page.getByLabel(/liên hệ với tôi qua Zalo/).check();
  await page.waitForTimeout(3100);
  await page.locator("#giu-cho").getByRole("button", { name: "Giữ chỗ" }).click();
  await expect(page.getByText("Đã giữ chỗ cho bạn.")).toBeVisible();

  const received: { fullName: string }[] = await (await request.get("http://localhost:3211")).json();
  expect(received.find((r) => r.fullName === name)).toMatchObject({ inquiryType: "public-workshop", contactMethod: "zalo", phone: "0900 000 000", email: "", goal: "Báo giá", emailKind: "none" });
  const events = await page.evaluate(() => (window as Window & { dataLayer?: unknown[] }).dataLayer);
  expect(events).toEqual([{ event: "generate_lead", inquiry_type: "public-workshop", audience: "individual", locale: "vi" }]);
});

test("companies go to the contact form with the right request chosen", async ({ page }) => {
  await page.goto("/vi");
  await page.locator("#doanh-nghiep").getByRole("link", { name: "Trao đổi dự án AI" }).click();
  await expect(page.getByLabel("Bạn quan tâm đến điều gì?")).toHaveValue("corporate-workshop");
  await expect(page.getByLabel("Công ty")).toHaveAttribute("required");
  await page.getByLabel("Bạn quan tâm đến điều gì?").selectOption("public-workshop");
  await expect(page.getByLabel("Công ty")).not.toHaveAttribute("required");
});

test("pages that are not open yet lead to the homepage", async ({ request }) => {
  const target = async (path: string) => (await request.get(path, { maxRedirects: 0 })).headers().location?.replace(/^https?:\/\/[^/]+/, "");
  for (const path of ["/vi/learn", "/vi/build/revbuild-website", "/about", "/en", "/en/services"]) expect(await target(path), path).toBe("/vi");
  expect(await target("/en/contact")).toBe("/vi/contact");
  expect(await target("/contact")).toBe("/vi/contact");
  const html = await (await request.get("/vi")).text();
  expect(html).not.toMatch(/href="\/(en|vi\/(learn|apply|build|services|about))/);
});

test("no tracking script or banner without configured IDs", async ({ page }) => {
  const external: string[] = [];
  page.on("request", (r) => !r.url().startsWith("http://localhost") && external.push(r.url()));
  await page.goto("/vi", { waitUntil: "networkidle" });
  expect(external).toEqual([]);
  await expect(page.getByRole("button", { name: "Đồng ý" })).toHaveCount(0);
});

async function fill(page: Page, goal: string) {
  await page.getByLabel("Họ và tên").fill("Người Thử");
  await page.getByLabel("Công ty").fill("Công ty Thử Nghiệm");
  await page.getByLabel("Email", { exact: true }).fill("thu@example.com");
  await page.getByLabel("Bạn đang muốn đạt được điều gì?").fill(goal);
  await page.getByLabel(/Tôi đồng ý/).check();
}

test("contact form validates, sends to the destination, and records a conversion", async ({ page, request }, info) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.0.0.${info.workerIndex}` });
  await page.goto("/vi/contact?type=ai-workflow");
  await page.evaluate(() => ((window as Window & { dataLayer?: unknown[] }).dataLayer = []));
  await expect(page.getByLabel("Bạn quan tâm đến điều gì?")).toHaveValue("ai-workflow");

  await page.getByRole("button", { name: "Gửi yêu cầu" }).click();
  await expect(page.getByLabel("Họ và tên")).toBeFocused();
  await expect(page.getByText("Vui lòng điền mục này.")).toHaveCount(4);

  await expect(page.getByText("RevBuild cần bạn đồng ý")).toBeVisible();

  const message = `Kiểm tra gửi form từ ${info.project.name} lúc ${Date.now()}`;
  await fill(page, message);
  await page.waitForTimeout(3100); // the form rejects submissions faster than a person can type
  await page.getByRole("button", { name: "Gửi yêu cầu" }).click();
  await expect(page.getByText("Cảm ơn bạn đã liên hệ.")).toBeVisible();

  const received: { goal: string }[] = await (await request.get("http://localhost:3211")).json();
  expect(received.find((r) => r.goal === message)).toMatchObject({ inquiryType: "ai-workflow", company: "Công ty Thử Nghiệm", contactMethod: "email", consent: true, locale: "vi", emailKind: "business" });
  const events = await page.evaluate(() => (window as Window & { dataLayer?: unknown[] }).dataLayer);
  expect(events).toEqual([{ event: "generate_lead", inquiry_type: "ai-workflow", audience: "business", locale: "vi" }]);
});

test("contact form keeps the text when sending fails", async ({ page }) => {
  await page.route("**/api/contact", (r) => r.fulfill({ status: 503, json: { ok: false, error: "not_configured" } }));
  await page.goto("/vi/contact?type=other");
  await fill(page, "Nội dung này không được mất.");
  await page.getByRole("button", { name: "Gửi yêu cầu" }).click();
  await expect(page.getByText(/Form chưa được kết nối/)).toBeVisible();
  await expect(page.getByLabel("Bạn đang muốn đạt được điều gì?")).toHaveValue("Nội dung này không được mất.");
});

test("contact API rejects other origins and bots", async ({ request, baseURL }, info) => {
  const data = { fullName: "Bot", company: "Bot", email: "b@example.com", inquiryType: "other", consent: true, goal: "spam spam spam", elapsedMs: 9999 };
  const send = (body: object, origin: string) =>
    request.post("/api/contact", { data: body, headers: { origin, "x-forwarded-for": `10.1.0.${info.workerIndex}` } });
  expect((await send(data, "https://evil.example")).status()).toBe(403);
  expect((await send({ ...data, rb_ref_code: "x" }, baseURL!)).status()).toBe(422);
  expect((await send({ ...data, elapsedMs: 10 }, baseURL!)).status()).toBe(422);
  expect((await send({ ...data, email: "no" }, baseURL!)).status()).toBe(422);
});

test("search engines are kept out until indexing is allowed", async ({ request }) => {
  const page = await request.get("/vi");
  expect(page.headers()["x-robots-tag"]).toBe("noindex");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).not.toMatch(/^Disallow: \/$/m);
  expect(robots).not.toContain("Sitemap:");
});
