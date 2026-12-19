import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default function robots() {
  const base = siteUrl();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/admin/" }],
    sitemap: `${base}/sitemap.xml`,
  };
}
