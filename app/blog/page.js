import Link from "next/link";
import { BLOGS } from "@/lib/blogs";

export const metadata = {
  title: "Guides — WaitSupport",
  description:
    "Plain-English guides on SEN support without a diagnosis, EHC needs assessments, reasonable adjustments at work, what to do if the school says no, and keeping an evidence diary.",
};

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogListPage() {
  return (
    <main className="ws-container">
      <section className="ws-section">
        <p className="ws-eyebrow">Guides</p>
        <h1 className="ws-h1">Guides for while you wait</h1>
        <p className="ws-lead">
          Plain-English guides for while you wait for an autism or ADHD assessment.
          General information, not legal or medical advice.
        </p>

        <div className="ws-grid-2" style={{ marginTop: "2rem" }}>
          {BLOGS.map((post) => (
            <article key={post.slug} className="ws-card">
              <p className="ws-eyebrow" style={{ marginBottom: "0.5rem" }}>
                {formatDate(post.date)} · {post.readMinutes} min read
              </p>
              <h2 className="ws-h2" style={{ marginTop: 0 }}>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
              <p style={{ marginTop: "1rem" }}>
                <Link href={`/blog/${post.slug}`} className="ws-btn ws-btn-ghost">
                  Read guide →
                </Link>
              </p>
            </article>
          ))}
        </div>

        <div className="ws-card" style={{ marginTop: "2rem", textAlign: "center" }}>
          <h2 className="ws-h2" style={{ marginTop: 0 }}>
            Need to ask for support now?
          </h2>
          <p>
            Your first School SENCO letter is free — support is based on need, not a
            diagnosis.
          </p>
          <p style={{ marginTop: "1rem" }}>
            <Link href="/letter-generator?letter=school" className="ws-btn ws-btn-primary">
              Get my free School SENCO letter
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
