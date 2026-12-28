import { defineConfig } from "@playwright/test";

/** Runs against the production build: run `npm run build` first. */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  timeout: 20_000,
  reporter: "list",
  use: { baseURL: "http://localhost:3210", trace: "off", screenshot: "off" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "tablet", use: { viewport: { width: 820, height: 1100 } } },
    { name: "mobile", use: { viewport: { width: 360, height: 740 }, hasTouch: true } },
  ],
  webServer: [
    { command: "node e2e/webhook.mjs", url: "http://localhost:3211" },
    { command: "npx next start -p 3210", url: "http://localhost:3210/vi", env: { CONTACT_WEBHOOK_URL: "http://localhost:3211" } },
    // Same build with every page open, so the ones hidden in content/launch.ts stay tested.
    { command: "npx next start -p 3212", url: "http://localhost:3212/en", env: { SHOW_HIDDEN_PAGES: "true", CONTACT_WEBHOOK_URL: "http://localhost:3211" } },
  ],
});
