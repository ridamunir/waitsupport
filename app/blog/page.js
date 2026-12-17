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
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-[#0C2D4D]">Guides</h1>
      <p className="mb-8 text-slate-600">
        Plain-English guides for while you wait. General information, not legal or medical advice.
      </p>
      <ul className="space-y-6">
        {BLOGS.map((post) => (
          <li key={post.slug} className="rounded-lg border border-slate-200 bg-white p-5">
            <h2 className="text-xl font-bold">
              <Link
                href={`/blog/${post.slug}`}
                className="text-[#0C2D4D] hover:text-[#0E9488] hover:underline"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-slate-600">{post.excerpt}</p>
            <p className="mt-3 text-sm text-slate-500">
              {formatDate(post.date)} · {post.readMinutes} min read
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
