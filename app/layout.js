import "./globals.css";
import { headers } from "next/headers";
import { Open_Sans } from "next/font/google";
import { fullCodeForShort } from "@/lib/languages";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

// Open Sans: self-hosted at build time by next/font, so no Google
// Fonts request happens at runtime.
const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// force-dynamic: this layout reads the x-lang request header (set by
// middleware for language-prefixed URLs), so it must render per
// request. That is what keeps the admin panel's language-header
// behaviour working — see middleware.js.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "WaitSupport — Support First",
  description:
    "Support letters while you wait for an autism or ADHD assessment. Support based on need, not diagnosis. First School SENCO letter free.",
  // waitsupport.co.uk is not bought yet — the live URL comes from the
  // environment, never hardcoded here.
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { metadataBase: process.env.NEXT_PUBLIC_SITE_URL }
    : {}),
  icons: { icon: "/favicon.svg" },
};

// <html lang> follows the page language: middleware marks prefixed
// requests with x-lang (short code, e.g. "es"); no prefix = English.
// WaitSupport is a UK site, so unprefixed English is en-GB.
export default function RootLayout({ children }) {
  const short = headers().get("x-lang") || "en";
  const lang = short === "en" ? "en-GB" : fullCodeForShort(short);
  return (
    <html lang={lang}>
      <body className={`${openSans.className} min-h-screen bg-[#FAF7F2] text-slate-800 antialiased`}>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
