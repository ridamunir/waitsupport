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
    <main className="mx-auto max-w-3xl px-4 py-10">
      <p className="mb-2 text-sm text-slate-500">
        {formatDate(post.date)} · {post.readMinutes} min read
      </p>
      <h1 className="mb-6 text-3xl font-bold text-[#0C2D4D]">{post.title}</h1>
      <article className="content-html" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
      {/* AdSense slot — add your publisher code here after organic proof */}
      <hr className="my-10 border-slate-200" />
      <h2 className="mb-4 text-xl font-bold text-[#0C2D4D]">Related guides</h2>
      <ul className="space-y-2">
        {related.map((item) => (
          <li key={item.slug}>
            <Link href={`/blog/${item.slug}`} className="text-[#0E9488] hover:underline">
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <Link href="/blog" className="text-[#0E9488] hover:underline">
          ← All guides
        </Link>
      </p>
    </main>
  );
}
