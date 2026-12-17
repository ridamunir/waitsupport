import Link from "next/link";
import LetterGenerator from "../components/LetterGenerator";
import { BRAND, PACK_ITEMS } from "../lib/brand";

export const metadata = {
  title:
    "WaitSupport — Support First | Support letters while you wait for an autism or ADHD assessment",
  description:
    "WaitSupport helps parents and adults in the UK who are waiting for an autism or ADHD assessment. Support is based on need, not diagnosis. Your first School SENCO letter is free.",
};

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <header className="text-center">
        <img src="/logo.svg" alt="WaitSupport logo" className="mx-auto h-16 w-16" />
        <p className="mt-3 text-2xl font-bold text-[#0C2D4D]">{BRAND.name}</p>
        <p className="text-sm font-semibold tracking-wide text-[#0E9488] uppercase">
          {BRAND.tagline}
        </p>
        <h1 className="mt-4 text-3xl font-bold leading-tight text-[#0C2D4D] sm:text-4xl">
          Support letters while you wait for an autism or ADHD assessment
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">
          Waiting for an assessment can take a long time. Support should be based on
          need, not diagnosis — so you can ask for help now, while you wait. Your
          first School SENCO letter is free.
        </p>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
          For parents and adults on a long NHS wait who cannot afford private
          assessment, or who are blocked on Right to Choose.
        </p>
      </header>

      <div className="mt-8">
        <LetterGenerator />
      </div>

      <section className="mt-12" aria-label="What happens next">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">What happens next</h2>
        <p className="mt-2 text-slate-600">
          When you send a letter, the school will often ask for three things:
        </p>
        <ol className="mt-3 space-y-3">
          <li className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">1. Evidence</p>
            <p className="text-sm text-slate-600">
              Short, dated notes about what happened and what helped. The Evidence
              Diary in the paid pack is a blank template for exactly this.
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">2. A meeting</p>
            <p className="text-sm text-slate-600">
              A meeting with the SENCO to agree support and a date to review it. The
              School Meeting Script in the paid pack helps you prepare for it.
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">3. The EHCP question</p>
            <p className="text-sm text-slate-600">
              Whether your child needs more than the school can give on its own. The
              EHCP Section 36 Request Letter in the paid pack is ready for that step.
            </p>
          </li>
        </ol>
        <p className="mt-3 text-sm text-slate-600">
          The paid pack has all three ready — see{" "}
          <Link href="/pack" className="font-semibold text-[#0E9488] hover:underline">
            what is inside the £19 pack
          </Link>
          .
        </p>
      </section>

      <section className="mt-12" aria-label="How it works">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">How it works</h2>
        <ol className="mt-3 space-y-3">
          <li className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Step 1 — Choose your letter</p>
            <p className="text-sm text-slate-600">
              Pick the letter you need. The School SENCO letter is free.
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Step 2 — Tick what applies</p>
            <p className="text-sm text-slate-600">
              Tick the difficulties and adjustments that apply to you or your child.
              Only what you tick goes into the letter.
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Step 3 — Copy or download</p>
            <p className="text-sm text-slate-600">
              Copy the letter, or download it as a PDF or Word document, and send it
              to the school or employer yourself.
            </p>
          </li>
        </ol>
      </section>

      <section className="mt-12 rounded-xl bg-[#0C2D4D] p-6 text-white" aria-label="The paid pack">
        <h2 className="text-2xl font-bold">The £19 pack — one-time payment</h2>
        <p className="mt-2 text-sm text-slate-200">
          One pack, £19 once. It includes everything below — the free School SENCO
          letter plus seven more tools and letters for school, work and assessment.
        </p>
        <ul className="mt-4 space-y-1 text-sm">
          {PACK_ITEMS.map((item) => (
            <li key={item.id} className="flex gap-2">
              <span aria-hidden="true">✓</span>
              <span>
                {item.title}
                {item.free ? " — free" : " — included in the £19 pack"}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <Link
            href="/pack"
            className="inline-block rounded-md bg-[#0E9488] px-4 py-2 font-semibold text-white"
          >
            See what is inside the pack →
          </Link>
        </p>
        <p className="mt-2 text-xs text-slate-300">
          Checkout is not live yet — the pack page shows what is included.
        </p>
      </section>

      <section className="mt-12" aria-label="Trust">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">Why you can trust these letters</h2>
        <ul className="mt-3 space-y-2 text-slate-600">
          <li>
            <strong className="text-slate-900">Template-based.</strong> Every letter
            follows a fixed template with fixed legal wording. Nothing is written by
            AI, and there is no chatbot.
          </li>
          <li>
            <strong className="text-slate-900">Generated in your browser.</strong>{" "}
            Your letter is made on your own device. Nothing you type is sent
            anywhere, and nothing is stored.
          </li>
          <li>
            <strong className="text-slate-900">Not legal advice.</strong> This is
            general information, not legal or medical advice.
          </li>
          <li>
            <strong className="text-slate-900">Letters strengthen a request.</strong>{" "}
            A letter is allowed — never a requirement, and never a guarantee of
            support.
          </li>
        </ul>
      </section>

      <section className="mt-12 border-t border-slate-200 pt-6" aria-label="More tools">
        <h2 className="text-xl font-bold text-[#0C2D4D]">More from WaitSupport</h2>
        <ul className="mt-3 space-y-2">
          <li>
            <Link href="/evidence-pack-builder" className="font-semibold text-[#0E9488] hover:underline">
              Evidence Pack Builder →
            </Link>
            <span className="text-sm text-slate-600">
              {" "}— a blank evidence diary, a developmental timeline, a documents
              checklist, a school meeting script and an assessment prep checklist.
            </span>
          </li>
          <li>
            <Link href="/blog" className="font-semibold text-[#0E9488] hover:underline">
              Blog →
            </Link>
            <span className="text-sm text-slate-600">
              {" "}— plain-English guides about waiting for assessment and asking for
              support.
            </span>
          </li>
          <li>
            <Link href="/pack" className="font-semibold text-[#0E9488] hover:underline">
              The £19 pack →
            </Link>
            <span className="text-sm text-slate-600">
              {" "}— everything included, in one place.
            </span>
          </li>
        </ul>
      </section>

      <footer className="mt-12 border-t border-slate-200 pt-4 text-sm text-slate-500">
        <p>
          {BRAND.name} — {BRAND.tagline} · {BRAND.domain}
        </p>
        <p className="mt-1">
          This is general information, not legal or medical advice.
        </p>
      </footer>
    </main>
  );
}
