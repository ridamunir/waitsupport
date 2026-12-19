import { getPublishedPages, getTranslations, getLanguages } from "@/lib/data";
import { pageUrl, hreflangEntries } from "@/lib/languages";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

// Static public routes that exist as real Next.js pages (not only as
// CMS/fallback content pages), so they are always in the sitemap.
const STATIC_ROUTES = [
  "",
  "letter-generator",
  "pack",
  "evidence-pack-builder",
  "blog",
  "faqs",
  "about-us",
  "contact-us",
  "privacy-policy",
  "terms-and-conditions",
  "disclaimer",
  "cookie-policy",
  "blog/sen-support-without-diagnosis",
  "blog/how-to-request-ehcp-assessment",
  "blog/workplace-reasonable-adjustments",
  "blog/what-to-do-if-school-says-no",
  "blog/how-to-keep-an-evidence-diary",
];

// CMS entries are a bonus; the sitemap must never hang or fail because
// Supabase is slow/unreachable. Give the CMS lookup a short budget and
// fall back to the static routes alone.
function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((resolve) => setTimeout(() => resolve(null), ms)),
  ]).catch(() => null);
}

async function cmsEntries(base) {
  const pages = await withTimeout(getPublishedPages(), 4000);
  if (!pages || !pages.length) return [];
  const languages = (await withTimeout(getLanguages(), 4000)) || [];
  const entries = [];
  for (const p of pages) {
    const translations =
      (await withTimeout(getTranslations(p.translation_group_id || p.id), 4000)) || [];
    const langs = {};
    for (const e of hreflangEntries(p, translations, base, languages)) {
      langs[e.hreflang] = e.href;
    }
    entries.push({
      url: pageUrl(p, base, languages),
      lastModified: p.updated_at || p.publish_date || new Date(),
      alternates: { languages: langs },
    });
  }
  return entries;
}

export default async function sitemap() {
  // Correct live domain even when NEXT_PUBLIC_SITE_URL is missing or a
  // placeholder such as https://example.com (see lib/site-url.js).
  const base = siteUrl();
  const entries = (await withTimeout(cmsEntries(base), 6000)) || [];
  // Append the static routes, deduplicated against the CMS entries.
  const seen = new Set(entries.map((e) => String(e.url).replace(/\/+$/, "")));
  const root = String(base).replace(/\/+$/, "");
  for (const route of STATIC_ROUTES) {
    const url = route ? `${root}/${route}` : root;
    if (seen.has(url.replace(/\/+$/, ""))) continue;
    seen.add(url.replace(/\/+$/, ""));
    entries.push({ url, lastModified: new Date() });
  }
  return entries;
}
