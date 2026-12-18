import { getPublishedPages, getTranslations, getLanguages } from "@/lib/data";
import { pageUrl, hreflangEntries } from "@/lib/languages";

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
];

export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  const pages = await getPublishedPages();
  const languages = await getLanguages();
  const entries = [];
  for (const p of pages) {
    const translations = await getTranslations(p.translation_group_id || p.id);
    const langs = {};
    for (const e of hreflangEntries(p, translations, base, languages)) langs[e.hreflang] = e.href;
    entries.push({
      url: pageUrl(p, base, languages),
      lastModified: p.updated_at || p.publish_date || new Date(),
      alternates: { languages: langs },
    });
  }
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
