import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const paths = ["", "/learn", "/personal", "/business", "/apply", "/apply/ai-prospecting", "/build", "/build/revbuild-website", "/build/quote-to-order-flow", "/services", "/about", "/contact"];
/** The same build with every page open, see playwright.config.ts */
const all = "http://localhost:3212";
const live = ["/vi", "/vi/learn", "/vi/personal", "/vi/business", "/vi/contact", "/vi/learn/du-lieu-nao-khong-nen-dua-vao-ai"];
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
  await expect(page.locator("#eric")).toHaveCount(1);
});

test("redirects to Vietnamese and returns real 404s", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/vi$/);
  for (const path of ["/en/nope", "/en/build/nope", "/en/apply/nope", "/en/learn/nope"]) expect((await request.get(all + path)).status(), path).toBe(404);
  expect((await request.get("/vi/nope")).status()).toBe(404);
  await page.goto(`${all}/en/nope`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page hasn't been built.");
});

test("the header leads to each part of the site", async ({ page, viewport }) => {
  await page.goto("/vi/contact");
  const banner = page.getByRole("banner");
  const menu = async () => { if (viewport!.width < 1024) await banner.getByRole("button", { name: "Menu" }).click(); };
  await menu();
  await banner.getByRole("link", { name: "Về Eric" }).click();
  await expect(page).toHaveURL(/\/vi#eric$/);
  await expect(page.locator("#eric h2")).toBeInViewport();
  await menu();
  await banner.getByRole("link", { name: "Doanh nghiệp" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Quy trình bán hàng rõ trước");
  await banner.getByRole("link", { name: "Nhận tư vấn" }).click();
  await expect(page).toHaveURL(/\/vi\/contact$/);
});

test("the sentence on the homepage answers each job and each pain", async ({ page, context, viewport }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/vi");
  const finder = page.locator(".finder");
  await expect(finder.locator("ol > li")).toHaveCount(5);
  // The copy button is worth more than anything else on this page: no scrolling to reach it.
  if (viewport!.width >= 1024) await expect(finder.getByRole("button", { name: "Chép mẫu" })).toBeInViewport({ ratio: 1 });
  const open = await finder.getByRole("link", { name: /Mở trong Claude/ }).getAttribute("href");
  expect(new URL(open!).searchParams.get("q")).toContain("Soạn nháp giáo án 45 phút");
  expect(open!.length, "very long links are refused by some browsers and servers").toBeLessThan(4000);
  await page.getByLabel("Nghề của bạn").selectOption("nhân viên văn phòng");
  await expect(finder).toContainText("Viết báo cáo tuần gửi");
  await page.getByLabel("Việc đang vướng").selectOption("gộp bảng tính");
  await expect(page).toHaveURL(/#bang-tinh$/);
  await finder.getByRole("button", { name: "Chép mẫu" }).click();
  await expect(finder.getByRole("status")).toContainText("Đã chép");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("file Excel");
  await finder.getByRole("link", { name: "Nhận tư vấn 1:1" }).click();
  await expect(page.getByLabel("Việc bạn muốn làm cùng Claude")).toHaveValue("Tôi muốn làm cùng Claude: gộp bảng tính.");

  await page.goto("/vi");
  await page.getByLabel("Nghề của bạn").selectOption("chủ doanh nghiệp");
  await finder.getByRole("link", { name: "Trao đổi 30 phút" }).click();
  await expect(page.getByLabel("Tên công ty")).toBeVisible();
  await expect(page.getByLabel("Chỗ đội bạn đang vướng")).toHaveValue("Công ty tôi đang gặp: lead không ai theo.");
});

test("a task can be shared by link, and every answer fits the screen", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/vi/personal");
  await page.getByRole("link", { name: "đọc tài liệu dài" }).click();
  await expect(page.getByLabel("Việc đang vướng")).toHaveValue("tai-lieu");
  await expect(page.locator(".finder-sentence")).toBeInViewport();
  for (const id of ["ra-de", "nhan-xet", "crm", "du-bao"]) {
    await page.goto("/vi/contact");
    await page.goto(`/vi#${id}`);
    await expect(page.getByLabel("Việc đang vướng")).toHaveValue(id);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), id).toBeLessThanOrEqual(0);
    const axe = await new AxeBuilder({ page }).include(".finder").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
  }
});

test("the library is split by audience, filtered by type, and searched without accents", async ({ page }) => {
  await page.goto("/vi/learn");
  const rows = page.locator("main li h3");
  await expect(page.getByRole("link", { name: "Dữ liệu nào không nên đưa vào AI?" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Video" })).toHaveCount(0);
  await page.getByRole("button", { name: "Mẫu cho Claude" }).click();
  await expect(rows).toHaveCount(9);
  await page.getByRole("button", { name: "Soạn nháp giáo án một tiết" }).click();
  await expect(page.getByText("Soạn nháp giáo án 45 phút")).toBeVisible();
  await page.getByRole("button", { name: "Cho doanh nghiệp" }).click();
  await expect(page).toHaveURL(/cho=doanh-nghiep/);
  await page.reload();
  await page.getByRole("searchbox").fill("quy trinh chua ro");
  await expect(rows).toHaveCount(1);
  await page.getByRole("searchbox").fill("zzz");
  await page.getByRole("button", { name: "Xóa bộ lọc" }).click();
  await expect(rows).toHaveCount(20);
});

test("the homepage shows a few pieces of each audience", async ({ page }) => {
  await page.goto("/vi");
  const shelf = page.locator("#thu-vien");
  await expect(shelf.getByRole("listitem")).toHaveCount(7);
  await shelf.getByRole("button", { name: "Cho doanh nghiệp" }).click();
  await expect(shelf.getByRole("link", { name: "CRM không cứu được một quy trình chưa rõ" })).toBeVisible();
  await shelf.getByRole("link", { name: "Xem cả thư viện" }).click();
  await expect(page).toHaveURL(/\/vi\/learn$/);
});

test("build page filters by category", async ({ page }) => {
  await page.goto(`${all}/en/build`);
  await page.getByRole("button", { name: "AI Agents" }).click();
  await expect(page.locator("main article")).toHaveCount(1);
});

test("a person can ask with a name, a Zalo number and one task", async ({ page, request }, info) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.2.0.${info.workerIndex}` });
  await page.goto("/vi/personal");
  await page.evaluate(() => ((window as Window & { dataLayer?: unknown[] }).dataLayer = []));
  await page.getByRole("button", { name: "Gửi cho Eric" }).click();
  await expect(page.getByLabel("Tên của bạn")).toBeFocused();
  await expect(page.getByText("Vui lòng điền mục này.")).toHaveCount(3);

  const name = `Người Thử ${info.project.name} ${Date.now()}`;
  await page.getByLabel("Tên của bạn").fill(name);
  await page.getByLabel("Số Zalo").fill("0900 000 000");
  await page.getByLabel("Việc bạn muốn làm cùng Claude").fill("Báo giá");
  await page.getByLabel(/liên hệ với tôi qua Zalo/).check();
  await page.waitForTimeout(3100); // the form rejects submissions faster than a person can type
  await page.getByRole("button", { name: "Gửi cho Eric" }).click();
  await expect(page.getByText("Eric đã nhận được.")).toBeVisible();

  const received: { fullName: string }[] = await (await request.get("http://localhost:3211")).json();
  expect(received.find((r) => r.fullName === name)).toMatchObject({ inquiryType: "one-on-one", contactMethod: "zalo", phone: "0900 000 000", email: "", goal: "Báo giá", emailKind: "none" });
  const events = await page.evaluate(() => (window as Window & { dataLayer?: unknown[] }).dataLayer);
  expect(events).toEqual([{ event: "generate_lead", inquiry_type: "one-on-one", audience: "individual", locale: "vi" }]);
});

test("a company can ask from the contact page", async ({ page, request }, info) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.3.0.${info.workerIndex}` });
  await page.goto("/vi/contact");
  await expect(page.getByLabel("Tên công ty")).toHaveCount(0);
  await page.getByRole("button", { name: "Doanh nghiệp" }).click();
  const name = `Công ty Thử ${info.project.name} ${Date.now()}`;
  await page.getByLabel("Tên của bạn").fill("Người Thử");
  await page.getByLabel("Số Zalo").fill("0900 000 000");
  await page.getByLabel("Chỗ đội bạn đang vướng").fill("Dự báo lệch");
  await page.getByLabel(/liên hệ với tôi qua Zalo/).check();
  await page.waitForTimeout(3100);
  await page.getByRole("button", { name: "Gửi cho Eric" }).click();
  await expect(page.getByLabel("Tên công ty")).toBeFocused();
  await page.getByLabel("Tên công ty").fill(name);
  await page.getByRole("button", { name: "Gửi cho Eric" }).click();
  await expect(page.getByText("Eric đã nhận được.")).toBeVisible();
  const received: { company: string }[] = await (await request.get("http://localhost:3211")).json();
  expect(received.find((r) => r.company === name)).toMatchObject({ inquiryType: "sme-consulting", goal: "Dự báo lệch" });
});

test("pages that are not open yet lead to the homepage", async ({ request }) => {
  const target = async (path: string) => (await request.get(path, { maxRedirects: 0 })).headers().location?.replace(/^https?:\/\/[^/]+/, "");
  for (const path of ["/vi/services", "/vi/build/revbuild-website", "/about", "/en", "/en/services"]) expect(await target(path), path).toBe("/vi");
  expect(await target("/en/contact")).toBe("/vi/contact");
  expect(await target("/contact")).toBe("/vi/contact");
  const html = await (await request.get("/vi")).text();
  expect(html).not.toMatch(/href="\/(en|vi\/(apply|build|services|about))/);
});

test("no tracking script or banner without configured IDs", async ({ page }) => {
  const external: string[] = [];
  page.on("request", (r) => !r.url().startsWith("http://localhost") && external.push(r.url()));
  await page.goto("/vi", { waitUntil: "networkidle" });
  expect(external).toEqual([]);
  await expect(page.getByRole("button", { name: "Đồng ý" })).toHaveCount(0);
});

async function fill(page: Page, goal: string) {
  await page.getByLabel("Full name").fill("Người Thử");
  await page.getByLabel("Company").fill("Công ty Thử Nghiệm");
  await page.getByLabel("Email", { exact: true }).fill("thu@example.com");
  await page.getByLabel("What are you trying to achieve?").fill(goal);
  await page.getByLabel(/I agree that RevBuild/).check();
}

test("contact form validates, sends to the destination, and records a conversion", async ({ page, request }, info) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.0.0.${info.workerIndex}` });
  await page.goto(`${all}/en/contact?type=ai-workflow`);
  await page.evaluate(() => ((window as Window & { dataLayer?: unknown[] }).dataLayer = []));
  await expect(page.getByLabel("What are you interested in?")).toHaveValue("ai-workflow");

  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByLabel("Full name")).toBeFocused();
  await expect(page.getByText("Please fill in this field.")).toHaveCount(4);

  await expect(page.getByText("We need your agreement")).toBeVisible();

  const message = `Kiểm tra gửi form từ ${info.project.name} lúc ${Date.now()}`;
  await fill(page, message);
  await page.waitForTimeout(3100); // the form rejects submissions faster than a person can type
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("Thank you for reaching out.")).toBeVisible();

  const received: { goal: string }[] = await (await request.get("http://localhost:3211")).json();
  expect(received.find((r) => r.goal === message)).toMatchObject({ inquiryType: "ai-workflow", company: "Công ty Thử Nghiệm", contactMethod: "email", consent: true, locale: "en", emailKind: "business" });
  const events = await page.evaluate(() => (window as Window & { dataLayer?: unknown[] }).dataLayer);
  expect(events).toEqual([{ event: "generate_lead", inquiry_type: "ai-workflow", audience: "business", locale: "en" }]);
});

test("contact form keeps the text when sending fails", async ({ page }) => {
  await page.route("**/api/contact", (r) => r.fulfill({ status: 503, json: { ok: false, error: "not_configured" } }));
  await page.goto(`${all}/en/contact?type=other`);
  await fill(page, "Nội dung này không được mất.");
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText(/This form isn't connected yet/)).toBeVisible();
  await expect(page.getByLabel("What are you trying to achieve?")).toHaveValue("Nội dung này không được mất.");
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

test("www leads to the one public address", async ({ request }) => {
  for (const path of ["/", "/vi/contact?type=sme-consulting"]) {
    const res = await request.get(path, { headers: { host: "www.revbuild.vn" }, maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(new URL(res.headers().location).href).toBe(`https://revbuild.vn${path}`);
  }
  expect((await request.get("/vi", { maxRedirects: 0 })).status()).toBe(200);
});
