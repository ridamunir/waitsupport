import Link from "next/link";
import { BLOGS } from "@/lib/blogs";
import { ArrowRightIcon, MailIcon } from "@/components/Icons";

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
  // Approved Design v1: the first guide is the large featured panel at
  // the top of the Guides page; the remaining guides sit in the card
  // grid below it (featured guide is not duplicated in the grid).
  const featured =
    BLOGS.find((post) => post.slug === "sen-support-without-diagnosis") ||
    BLOGS[0];
  const rest = BLOGS.filter((post) => post.slug !== featured.slug);

  return (
    <main className="ws-container">
      <section className="ws-section">
        <p className="ws-eyebrow">Guides</p>
        <h1 className="ws-h1 mt-3">Guides for while you wait</h1>
        <p className="ws-lead mt-4 max-w-2xl">
          Plain-English guides for while you wait for an autism or ADHD
          assessment. General information, not legal or medical advice.
        </p>

        {/* Featured guide — Approved Design v1 designed panel, no
            featured image/photo. */}
        <article className="ws-featured-guide mt-10 grid overflow-hidden rounded-[28px] shadow-[0_16px_40px_rgba(12,45,77,0.16)] lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#0C2D4D] p-8 sm:p-12">
            <span className="inline-flex w-fit items-center rounded-full bg-[#D9F2EE] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0b7a70]">
              Start here · {featured.readMinutes} min read
            </span>
            <h2 className="mt-6 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl">
              <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-200">
              {featured.excerpt}
            </p>
            <Link
              href={`/blog/${featured.slug}`}
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-bold text-[#0C2D4D] transition-colors duration-150 hover:bg-[#D9F2EE]"
            >
              Read the guide
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex items-center bg-[linear-gradient(140deg,#17A398_0%,#0E9488_42%,#0B5563_78%,#0C2D4D_130%)] p-8 sm:p-12">
            <div className="mx-auto w-full max-w-md rounded-3xl bg-[#F4FAF9] p-7 shadow-[0_16px_36px_rgba(12,45,77,0.22)] sm:p-8">
              <span className="ws-icon-badge">
                <MailIcon className="h-6 w-6" />
              </span>
              <span className="mt-5 inline-flex items-center rounded-full bg-[#0E9488] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                Needs-led
              </span>
              <p className="mt-4 font-serif text-[26px] font-bold leading-snug text-[#0C2D4D]">
                Support should be based on need, not a diagnosis.
              </p>
              <p className="mt-3 leading-relaxed text-slate-600">
                What that means in school, and what to ask for first.
              </p>
            </div>
          </div>
        </article>

        {/* Remaining guide cards — same design as the homepage guides,
            no featured images (Approved Design v1). */}
        <div className="ws-grid-3 mt-8">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="ws-card group flex h-full flex-col transition duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(12,45,77,0.12)]"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#0E9488]">
                Guide · {post.readMinutes} min read
              </span>
              <span className="ws-h3 mt-2">{post.title}</span>
              <span className="ws-muted mt-2">{post.excerpt}</span>
              <span className="mt-auto flex items-center justify-between gap-3 pt-5">
                <span className="text-sm text-slate-500">{formatDate(post.date)}</span>
                <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0b7a70]">
                  Read this guide
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          ))}
        </div>

        <div className="ws-card mt-10 p-6 text-center sm:p-8">
          <h2 className="ws-h2">Need to ask for support now?</h2>
          <p className="ws-lead mx-auto mt-3 max-w-xl">
            Your first School SENCO letter is free — support is based on need,
            not a diagnosis.
          </p>
          <Link
            href="/letter-generator?letter=school"
            className="ws-btn ws-btn-primary mt-6"
          >
            Get my free School SENCO letter
            <ArrowRightIcon className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
