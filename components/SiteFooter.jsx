"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "./Icons";

const COLUMNS = [
  {
    heading: "Tools",
    links: [
      { href: "/letter-generator", label: "Support Letter Generator" },
      { href: "/evidence-pack-builder", label: "Evidence Pack Builder" },
      { href: "/pack", label: "The £19 Pack" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { href: "/blog", label: "Guides" },
      { href: "/faqs", label: "FAQs" },
      { href: "/about-us", label: "About" },
      { href: "/contact-us", label: "Contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-and-conditions", label: "Terms and Conditions" },
      { href: "/disclaimer", label: "Disclaimer" },
      { href: "/cookie-policy", label: "Cookie Policy" },
    ],
  },
];

export default function SiteFooter() {
  const pathname = usePathname();
  // The admin panel has its own layout — never show the public footer
  // inside /admin.
  if (pathname && pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-[#0C2D4D] text-slate-300">
      <div className="ws-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link
            href="/"
            className="inline-flex items-center gap-3"
            aria-label="WaitSupport — Support First, home"
          >
            <LogoMark className="h-11 w-11" />
            <span className="leading-tight">
              <span className="block text-xl font-bold tracking-tight text-white">
                WaitSupport
              </span>
              <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300">
                Support First
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed">
            Support letters while you wait for an autism or ADHD assessment.
            Support based on need, not diagnosis — and nothing you type into
            a letter is stored.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <p className="text-sm font-bold uppercase tracking-wider text-white">
              {column.heading}
            </p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/15">
        <div className="ws-container py-6 text-sm leading-relaxed">
          <p>
            WaitSupport is not affiliated with the NHS. This site is general
            information, not legal or medical advice. A letter strengthens a
            request — it is allowed, never legally required, and never a
            guarantee of support.
          </p>
          <p className="mt-3 text-slate-400">
            © {new Date().getFullYear()} WaitSupport — Support First
          </p>
        </div>
      </div>
    </footer>
  );
}
