/** Public URL of the site, without a trailing slash. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://revbuild.vn").replace(/\/+$/, "");

/**
 * Search engines are kept out until ALLOW_INDEXING=true, so the site can be reviewed on its real domain first.
 * Preview deployments on Vercel are never indexed.
 */
export const isIndexable =
  process.env.ALLOW_INDEXING === "true" && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

const match = (value: string | undefined, pattern: RegExp) => (value && pattern.test(value) ? value : null);

export const gaId = match(process.env.NEXT_PUBLIC_GA_ID, /^G-[A-Z0-9]+$/);
export const metaPixelId = match(process.env.NEXT_PUBLIC_META_PIXEL_ID, /^\d{10,20}$/);
export const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION || undefined;
