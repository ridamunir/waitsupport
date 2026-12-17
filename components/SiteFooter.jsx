"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteFooter() {
  const pathname = usePathname();
  // The admin panel has its own layout — never show the public footer
  // inside /admin.
  if (pathname && pathname.startsWith("/admin")) return null;
  return (
    <footer className="bg-[#0C2D4D] text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="text-lg font-bold text-white">WaitSupport</p>
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">Support First</p>
          <p className="mt-3 text-sm">
            Support letters while you wait for an autism or ADHD assessment. Support based on need,
            not diagnosis.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">Tools</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:underline">
                Support Letter Generator
              </Link>
            </li>
            <li>
              <Link href="/evidence-pack-builder" className="hover:underline">
                Evidence Pack Builder
              </Link>
            </li>
            <li>
              <Link href="/pack" className="hover:underline">
                Full Pack £19
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Learn</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/blog" className="hover:underline">
                Guides
              </Link>
            </li>
            <li>
              <Link href="/faqs" className="hover:underline">
                FAQs
              </Link>
            </li>
            <li>
              <Link href="/about-us" className="hover:underline">
                About
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Legal</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/privacy-policy" className="hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="hover:underline">
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link href="/disclaimer" className="hover:underline">
                Disclaimer
              </Link>
            </li>
            <li>
              <Link href="/cookie-policy" className="hover:underline">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-6xl px-4 py-5 text-sm">
          <p>
            WaitSupport is not affiliated with the NHS. This site is general information, not legal
            or medical advice. Letters strengthen a request — they are allowed, never a requirement,
            and never a guarantee of support.
          </p>
          <p className="mt-2 text-slate-400">© 2026 WaitSupport</p>
        </div>
      </div>
    </footer>
  );
}
