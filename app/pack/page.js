import Link from "next/link";
import { BRAND, PACK_ITEMS } from "../../lib/brand";
import { TIMELINE_PROMPTS, DOCUMENTS_CHECKLIST } from "../../lib/letters";

export const metadata = {
  title: "The £19 Pack — WaitSupport",
  description:
    "One pack, £19 one-time. The School SENCO letter, Workplace letter, EHCP Section 36 request, Access to Work helper, follow-up letter, evidence diary, school meeting script and assessment prep checklist.",
};

// Who each pack item is for. Teaser copy only — no full letter text.
const WHO_FOR = {
  school: "Parents — for a child at school",
  workplace: "Adults — for work",
  ehcp: "Parents — for a child who needs more than school SEN support",
  "access-to-work": "Adults — for work",
  followup: "Parents or adults — after a first letter has been sent",
  "evidence-diary": "Parents and adults — for school, work or assessment",
  "meeting-script": "Parents — for a school meeting",
  "assessment-prep": "Parents — for the assessment",
};

export default function PackPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <p>
        <Link href="/" className="text-sm font-semibold text-[#0E9488] hover:underline">
          ← Back to the letter generator
        </Link>
      </p>
      <header className="mt-4">
        <h1 className="text-3xl font-bold text-[#0C2D4D]">The £19 pack</h1>
        <p className="mt-2 text-slate-600">
          One pack, £19 one-time. The free School SENCO letter plus seven more tools
          and letters for school, work and assessment — never described as
          assessment-only, because most of the pack is about support while you wait.
        </p>
        <p className="mt-3 rounded-lg bg-amber-50 px-4 py-3 font-semibold text-amber-800">
          Checkout is not live yet — this page shows what is included.
        </p>
        <p className="mt-3 text-2xl font-bold text-[#0C2D4D]">£19 one-time</p>
        <p className="mt-1 text-sm text-slate-600">
          £19 one-time. Stripe fees (about 1.5% + 20p) apply when checkout goes live
          — the price you see is what you pay.
        </p>
      </header>

      <section className="mt-8" aria-label="What is inside the pack">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">What is inside</h2>
        <div className="mt-4 space-y-4">
          {PACK_ITEMS.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                {item.free ? (
                  <span className="rounded-full bg-[#0E9488] px-2 py-0.5 text-xs font-bold text-white">
                    FREE
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                    Included in the £19 pack
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-700">
                {WHO_FOR[item.id]}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                {item.teasers.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-label="Evidence Pack Builder">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">Inside the Evidence Pack Builder</h2>
        <p className="mt-2 text-slate-600">
          The Evidence Pack Builder is part of the pack. It helps you gather your own
          notes and documents in one place, ready for a school meeting or an
          assessment. Try the builder now —{" "}
          <Link href="/evidence-pack-builder" className="font-semibold text-[#0E9488] hover:underline">
            open the Evidence Pack Builder →
          </Link>
        </p>
        <div className="mt-4 space-y-4">
          <article className="rounded-lg border border-slate-200 bg-white p-4">
            <h3 className="font-bold text-slate-900">Evidence Diary</h3>
            <p className="mt-1 text-sm text-slate-600">
              A blank diary template you fill in yourself. Five columns: When, Where,
              What happened, What it affected, What helped. One labelled teaching
              example shows the format — nothing is pre-filled.
            </p>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-4">
            <h3 className="font-bold text-slate-900">Developmental Timeline</h3>
            <p className="mt-1 text-sm text-slate-600">
              Write-in prompts for each stage, in your own words:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
              {TIMELINE_PROMPTS.map((p) => (
                <li key={p.stage}>{p.stage}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-4">
            <h3 className="font-bold text-slate-900">Documents Checklist</h3>
            <p className="mt-1 text-sm text-slate-600">
              A tick list of documents to gather:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
              {DOCUMENTS_CHECKLIST.map((d) => (
                <li key={d.label}>{d.label}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section
        className="mt-10 rounded-xl border border-slate-200 bg-white p-6"
        aria-label="What happens after you get the free letter"
      >
        <h2 className="text-2xl font-bold text-[#0C2D4D]">
          What happens after you get the free letter
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          When you ask for the free School SENCO letter, we send three short emails
          over the first week. Here is what each one says.
        </p>
        <div className="mt-4 space-y-4">
          <article className="rounded-lg bg-slate-50 p-4">
            <h3 className="font-bold text-slate-900">Day 0 — Your free letter is ready</h3>
            <p className="mt-1 text-sm text-slate-600">
              Your School SENCO letter is attached. It explains what the letter asks
              for, how to send it to the SENCO — by email or printed — and why you
              should keep a copy and write down the date you sent it.
            </p>
          </article>
          <article className="rounded-lg bg-slate-50 p-4">
            <h3 className="font-bold text-slate-900">Day 3 — Getting ready for the school meeting</h3>
            <p className="mt-1 text-sm text-slate-600">
              The school will often ask for a meeting. This email explains how to
              prepare: write down the 2 or 3 changes that would help most, start a
              short diary of what happens and what helps, and take your notes to the
              meeting. It points to the School Meeting Script in the £19 pack.
            </p>
          </article>
          <article className="rounded-lg bg-slate-50 p-4">
            <h3 className="font-bold text-slate-900">Day 7 — If you have not heard back</h3>
            <p className="mt-1 text-sm text-slate-600">
              If the school has not replied, this email explains what to do next: send
              a short follow-up letter, ask for the reasons for the decision in
              writing, and ask for the next step. It explains what the Follow-up /
              Escalation Letter in the £19 pack does, and how to unsubscribe from
              these emails at any time.
            </p>
          </article>
        </div>
      </section>

      <section className="mt-10" aria-label="Before you buy">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">Before you buy</h2>
        <ul className="mt-3 space-y-2 text-slate-600">
          <li>
            <strong className="text-slate-900">One pack, one payment.</strong> £19
            once — not a subscription, and not per letter.
          </li>
          <li>
            <strong className="text-slate-900">Checkout is not live yet.</strong>{" "}
            Nothing on this page takes payment.
          </li>
          <li>
            <strong className="text-slate-900">Letters strengthen a request.</strong>{" "}
            A letter is allowed — never a requirement, and never a guarantee of
            support.
          </li>
          <li>
            <strong className="text-slate-900">Not legal advice.</strong> This is
            general information, not legal or medical advice.
          </li>
        </ul>
        <p className="mt-6">
          <Link
            href="/"
            className="inline-block rounded-md bg-[#0C2D4D] px-4 py-2 font-semibold text-white"
          >
            ← Back to the free letter generator
          </Link>
        </p>
      </section>

      <footer className="mt-12 border-t border-slate-200 pt-4 text-sm text-slate-500">
        <p>
          {BRAND.name} — {BRAND.tagline} · {BRAND.domain}
        </p>
      </footer>
    </main>
  );
}
