// Canonical site origin. NEXT_PUBLIC_SITE_URL is respected when it is a
// real address (e.g. https://waitsupport.co.uk once the domain is
// attached). When it is missing or still a placeholder such as
// https://example.com, the live Vercel address is used instead, so the
// sitemap, canonical and Open Graph URLs are never placeholder URLs
// and no Vercel setting change is needed.
const FALLBACK_SITE_URL = "https://waitsupport.vercel.app";
const PLACEHOLDER_HOSTS = new Set([
  "example.com",
  "example.org",
  "example.net",
  "localhost",
  "127.0.0.1",
  "your-domain.com",
  "yourdomain.com",
]);

export function siteUrl() {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "").trim();
  if (raw) {
    try {
      const parsed = new URL(raw);
      if (
        (parsed.protocol === "https:" || parsed.protocol === "http:") &&
        !PLACEHOLDER_HOSTS.has(parsed.hostname.toLowerCase())
      ) {
        return raw.replace(/\/+$/, "");
      }
    } catch {
      // Not a valid URL — fall through to the live address.
    }
  }
  return FALLBACK_SITE_URL;
}
