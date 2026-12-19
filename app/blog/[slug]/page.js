import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOGS } from "@/lib/blogs";
import { ArrowRightIcon } from "@/components/Icons";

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
        {/* One aligned article column: back link, article, CTA and
            related guides all share the same width and left edge. */}
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0b7a70] hover:underline hover:underline-offset-4"
          >
            <span aria-hidden="true">←</span> All guides
          </Link>

          {/* No featured image — clean article design (Approved Design v1). */}
          <article className="ws-card mt-5 p-6 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0E9488]">
              Guide · {formatDate(post.date)} · {post.readMinutes} min read
            </p>
            <h1 className="mt-3 text-[32px] font-bold leading-[1.15] tracking-tight text-[#0C2D4D] sm:text-[40px]">
              {post.title}
            </h1>
            <p className="ws-lead mt-4">{post.excerpt}</p>
            <div
              className="content-html mt-6"
              dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
            />
            {/* AdSense slot — add your publisher code here after organic proof.
                AdSense only ever belongs on blog/guide pages like this one,
                never on the letter generator. No live ad code yet. */}
            <p className="ws-notice mt-8">
              This guide is general information, not legal or medical advice. A
              letter strengthens a request — it is allowed, never a
              requirement, and never a guarantee of support.
            </p>
          </article>

          <div className="ws-card mt-6 p-6 text-center sm:p-8">
            <h2 className="ws-h2">Ask for support while you wait</h2>
            <p className="ws-lead mx-auto mt-3 max-w-xl">
              Your first School SENCO letter is free, in exchange for an email
              address.
            </p>
            <Link
              href="/letter-generator?letter=school"
              className="ws-btn ws-btn-primary mt-6"
            >
              Get my free School SENCO letter
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </div>

          <section aria-label="Related guides" className="mt-12">
            <p className="ws-eyebrow">Keep reading</p>
            <h2 className="ws-h2 mt-3">Related guides</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="ws-card group flex h-full flex-col transition duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(12,45,77,0.12)]"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0E9488]">
                    Guide · {item.readMinutes} min read
                  </span>
                  <span className="ws-h3 mt-2">{item.title}</span>
                  <span className="ws-muted mt-2">{item.excerpt}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-semibold text-[#0b7a70]">
                    Read this guide
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
