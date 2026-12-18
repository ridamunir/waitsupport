import Link from "next/link";
import { pageUrl } from "@/lib/languages";

// Shared public rendering for a content page in any language.
// Approved Design v1 wrapper: warm background comes from the layout,
// content sits in white .ws-card sections. Props/API unchanged.
export default function PublicPage({ page, subPages = [], demoBanner, homeHref, homeLabel = "← Home" }) {
  const publishedSubPages = subPages.filter((p) => p.status === "published");
  return (
    <main className="ws-container">
      <section className="ws-section">
        {demoBanner}
        {page.sections?.length ? (
          page.sections.map((section) => (
            <article key={section.id} className="ws-card" style={{ marginBottom: "1.5rem" }}>
              {section.variables.map((v) => (
                <div key={v.id} className="content-html" dangerouslySetInnerHTML={{ __html: v.value_html || "" }} />
              ))}
            </article>
          ))
        ) : (
          <article className="ws-card content-html">
            <h1 className="ws-h1">{page.title || page.slug}</h1>
            <p>Content coming soon.</p>
          </article>
        )}
        {publishedSubPages.length > 0 && (
          <div className="ws-card" style={{ marginTop: "1.5rem" }}>
            <p className="ws-eyebrow">In this guide</p>
            <h2 className="ws-h2" style={{ marginTop: 0 }}>In this guide</h2>
            <ul className="ws-tick-list">
              {publishedSubPages.map((sp) => (
                <li key={sp.id} className="ws-tick">
                  <span className="ws-tick-icon" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <Link href={pageUrl(sp)}>{sp.title || sp.slug}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p style={{ marginTop: "2rem" }}>
          <Link href={homeHref} className="ws-btn ws-btn-ghost">{homeLabel}</Link>
        </p>
      </section>
    </main>
  );
}

export function DemoBanner({ configured }) {
  if (configured) return null;
  return (
    <div className="ws-notice ws-notice-amber" style={{ marginBottom: "1.5rem" }}>
      Demo data — connect Supabase to save changes
    </div>
  );
}
