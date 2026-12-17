"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/", label: "Support Letter Generator" },
  { href: "/evidence-pack-builder", label: "Evidence Pack Builder" },
  { href: "/pack", label: "Full Pack £19" },
  { href: "/blog", label: "Guides" },
  { href: "/faqs", label: "FAQs" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  // The admin panel has its own sidebar layout — never show the public
  // header inside /admin.
  if (pathname && pathname.startsWith("/admin")) return null;
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="WaitSupport logo" className="h-10 w-auto" />
          <span className="leading-tight">
            <span className="block text-xl font-bold text-[#0C2D4D]">WaitSupport</span>
            <span className="block text-xs font-semibold uppercase tracking-widest text-[#0E9488]">
              Support First
            </span>
          </span>
        </Link>
        <nav aria-label="Main" className="flex flex-col gap-1 md:flex-row md:items-center md:gap-5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-700 hover:text-[#0E9488]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/"
            className="mt-2 inline-block rounded-md bg-[#0E9488] px-4 py-2 text-center text-sm font-semibold text-white hover:bg-[#0b7a70] md:mt-0"
          >
            Get the free letter
          </Link>
        </nav>
      </div>
    </header>
  );
}
