import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const paths = ["", "/learn", "/apply", "/apply/ai-prospecting", "/build", "/build/revbuild-website", "/build/quote-to-order-flow", "/services", "/about", "/contact"];
const pages = [
  ...["vi", "en"].flatMap((l) => paths.map((p) => `/${l}${p}`)),
  "/vi/learn/crm-khong-cuu-duoc-quy-trinh-chua-ro",
  "/en/learn/crm-wont-fix-an-unclear-process",
];

for (const path of pages) {
  test(`${path} renders cleanly`, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(e.message));
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", path.slice(1, 3));
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), "horizontal overflow").toBeLessThanOrEqual(0);
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes[0].target} ${v.nodes[0].failureSummary}`)).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test("every internal link works", async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of pages) {
    const html = await (await request.get(path)).text();
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) links.add(href);
  }
  expect(links.size).toBeGreaterThan(25);
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
  await page.goto("/vi/services");
  for (const id of ["individual", "business"]) await expect(page.locator(`#${id}`)).toHaveCount(1);
});

test("redirects to Vietnamese and returns real 404s", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/vi$/);
  for (const path of ["/en/nope", "/en/build/nope", "/en/apply/nope", "/en/learn/nope"]) expect((await request.get(path)).status(), path).toBe(404);
  await page.goto("/en/nope");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page hasn't been built.");
});

test("navigation and language switch keep the visitor on the same page", async ({ page, viewport }) => {
  await page.goto("/vi");
  if (viewport!.width < 1024) {
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.click();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await menu.click();
  }
  await page.getByRole("banner").getByRole("link", { name: "Học", exact: true }).click();
  await expect(page).toHaveURL(/\/vi\/learn$/);
  await page.getByRole("link", { name: /CRM không cứu được/ }).click();
  await expect(page).toHaveURL(/crm-khong-cuu-duoc/);
  await page.getByRole("banner").getByRole("link", { name: /English/ }).click();
  await expect(page).toHaveURL(/\/en\/learn\/crm-wont-fix-an-unclear-process$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("articles can be searched without accents, filtered, and shared by URL", async ({ page }) => {
  await page.goto("/vi/learn");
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
  await page.goto("/en/build");
  await page.getByRole("button", { name: "AI Agents" }).click();
  await expect(page.locator("main article")).toHaveCount(1);
});

test("workflow examples can be switched, also by keyboard", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByText("Write the criteria")).toBeVisible();
  await page.locator("label", { hasText: "AI Content Workflow" }).click();
  await expect(page.getByText("Choose topic and angle")).toBeVisible();
  await expect(page.getByText("Write the criteria")).toBeHidden();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByText("Brief on the customer")).toBeVisible();
});

test("each audience has its own path to the form", async ({ page }) => {
  await page.goto("/vi/services");
  await page.locator("#individual").getByRole("link", { name: "Nhận lịch workshop" }).click();
  await expect(page.getByLabel("Bạn quan tâm đến điều gì?")).toHaveValue("public-workshop");
  await expect(page.getByLabel("Công ty")).not.toHaveAttribute("required");
  await page.goto("/vi/services");
  await page.locator("#business").getByRole("link", { name: /Workshop AI cho doanh nghiệp/ }).click();
  await expect(page.getByLabel("Bạn quan tâm đến điều gì?")).toHaveValue("corporate-workshop");
  await expect(page.getByLabel("Công ty")).toHaveAttribute("required");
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
