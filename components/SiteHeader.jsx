"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseIcon, LogoMark, MenuIcon } from "./Icons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/letter-generator", label: "Letter Generator" },
  { href: "/pack", label: "£19 Pack" },
  { href: "/evidence-pack-builder", label: "Evidence Pack Builder" },
  { href: "/blog", label: "Guides" },
  { href: "/faqs", label: "FAQs" },
  { href: "/about-us", label: "About" },
  { href: "/contact-us", label: "Contact" },
];

const CTA_HREF = "/letter-generator?letter=school";
// Demo header CTA label (Approved Design v1 screenshot).
const CTA_LABEL = "Free SENCO letter";

function isActive(pathname, href) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes, and on Escape.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // The admin panel has its own sidebar layout — never show the public
  // header inside /admin.
  if (pathname && pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-[#EDE6DA] bg-white/90 shadow-[0_1px_8px_rgba(12,45,77,0.05)] backdrop-blur">
      <div className="ws-container flex items-center justify-between gap-4 py-3">
        <Link
          href="/"
          className="flex flex-none items-center gap-3"
          aria-label="WaitSupport — Support First, home"
          onClick={() => setOpen(false)}
        >
          <LogoMark className="h-11 w-11" />
          <span className="leading-tight">
            <span className="block text-xl font-bold tracking-tight text-[#0C2D4D]">
              WaitSupport
            </span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#0E9488]">
              Support First
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`ws-nav-pill whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] transition-colors duration-150 hover:bg-[#0C2D4D] hover:text-white focus-visible:bg-[#0C2D4D] focus-visible:text-white ${
                  active
                    ? "bg-[#0C2D4D] font-bold text-white"
                    : "font-medium text-slate-600"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href={CTA_HREF}
            className="ws-btn ws-btn-primary whitespace-nowrap px-4 py-2.5 text-sm"
          >
            {CTA_LABEL}
          </Link>
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <Link
            href={CTA_HREF}
            className="ws-btn ws-btn-primary hidden whitespace-nowrap px-4 py-2.5 text-sm md:inline-flex"
          >
            {CTA_LABEL}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="ws-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9E1D3] bg-white text-[#0C2D4D] hover:border-[#0E9488] hover:text-[#0b7a70]"
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="ws-mobile-menu"
          aria-label="Main"
          className="border-t border-[#EDE6DA] bg-white xl:hidden"
        >
          <div className="ws-container grid gap-1 py-4">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`ws-nav-pill rounded-full px-4 py-2.5 text-[15px] transition-colors duration-150 hover:bg-[#0C2D4D] hover:text-white focus-visible:bg-[#0C2D4D] focus-visible:text-white ${
                    active
                      ? "bg-[#0C2D4D] font-bold text-white"
                      : "font-medium text-slate-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href={CTA_HREF}
              onClick={() => setOpen(false)}
              className="ws-btn ws-btn-primary mt-3 w-full"
            >
              {CTA_LABEL}
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
