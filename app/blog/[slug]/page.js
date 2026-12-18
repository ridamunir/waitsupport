import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOGS } from "@/lib/blogs";

export function generateStaticParams() {
  return BLOGS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const post = BLOGS.find((p) => p.slug === params.slug);
  if (!post) return { title: "Not found — WaitSupport" };
  return {
    title: `${post.title} — WaitSupport`,
    description: post.excerpt,
  };
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPostPage({ params }) {
  const post = BLOGS.find((p) => p.slug === params.slug);
  if (!post) notFound();
  const related = BLOGS.filter((p) => p.slug !== post.slug);
  return (
    <main className="ws-container">
      <section className="ws-section">
        <p>
          <Link href="/blog" className="ws-btn ws-btn-ghost">
            ← Back to guides
          </Link>
        </p>

        {/* No featured image — clean article design (Approved Design v1). */}
        <article className="ws-card" style={{ marginTop: "1.5rem", maxWidth: "52rem", marginInline: "auto" }}>
          <p className="ws-eyebrow">
            Guide · {formatDate(post.date)} · {post.readMinutes} min read
          </p>
          <h1 className="ws-h1">{post.title}</h1>
          <div
            className="content-html"
            dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
          />
          {/* AdSense slot — add your publisher code here after organic proof.
              AdSense only ever belongs on blog/guide pages like this one,
              never on the letter generator. No live ad code yet. */}
          <p className="ws-notice" style={{ marginTop: "1.5rem" }}>
            This guide is general information, not legal or medical advice. A letter
            strengthens a request — it is allowed, never a requirement, and never a
            guarantee of support.
          </p>
        </article>

        <div className="ws-card" style={{ marginTop: "1.5rem", textAlign: "center" }}>
          <h2 className="ws-h2" style={{ marginTop: 0 }}>
            Ask for support while you wait
          </h2>
          <p>
            Your first School SENCO letter is free, in exchange for an email address.
          </p>
          <p style={{ marginTop: "1rem" }}>
            <Link href="/letter-generator?letter=school" className="ws-btn ws-btn-primary">
              Get my free School SENCO letter
            </Link>
          </p>
        </div>

        <section aria-label="Related guides" style={{ marginTop: "2.5rem" }}>
          <p className="ws-eyebrow">Keep reading</p>
          <h2 className="ws-h2">Related guides</h2>
          <div className="ws-grid-2" style={{ marginTop: "1rem" }}>
            {related.map((item) => (
              <article key={item.slug} className="ws-card">
                <p className="ws-eyebrow" style={{ marginBottom: "0.5rem" }}>
                  {formatDate(item.date)} · {item.readMinutes} min read
                </p>
                <h3 style={{ marginTop: 0 }}>
                  <Link href={`/blog/${item.slug}`}>{item.title}</Link>
                </h3>
                <p>{item.excerpt}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/blog" className="ws-btn ws-btn-ghost">
              ← All guides
            </Link>
          </p>
        </section>
      </section>
    </main>
  );
}
