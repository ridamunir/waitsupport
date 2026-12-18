import Link from "next/link";
import { BRAND, PACK_ITEMS } from "../../lib/brand";
import { TIMELINE_PROMPTS, DOCUMENTS_CHECKLIST } from "../../lib/letters";

export const metadata = {
  title: "The £19 Pack — WaitSupport",
  description:
    "The free School SENCO letter for everyone, plus the £19 one-time pack: Workplace letter, EHCP Section 36 request, Access to Work helper, follow-up letter, evidence diary, school meeting script and assessment prep checklist.",
};

// Who each item is for. Teaser copy only — no full letter text.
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

function Tick() {
  return (
    <span className="ws-tick-icon" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M2.5 7.5L5.5 10.5L11.5 3.5"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function PackPage() {
  return (
    <main className="ws-container">
      <section className="ws-section">
        <p className="ws-eyebrow">The £19 pack</p>
        <h1 className="ws-h1">The free letter, plus the £19 pack</h1>
        <p className="ws-lead">
          The free School SENCO letter is for everyone. The £19 pack adds the letters
          and tools for school, work and assessment — support while you wait, not
          assessment-only.
        </p>

        <div className="ws-card" style={{ marginTop: "1.5rem" }}>
          <p className="ws-h2" style={{ marginTop: 0 }}>
            £19 one-time
          </p>
          <p>
            One payment of £19 — not a subscription, and not per letter. Stripe fees
            (about 1.5% + 20p) apply when checkout goes live, and the price you see
            is what you pay: £19 in total, nothing added on top.
          </p>
          <p className="ws-notice ws-notice-amber" style={{ marginTop: "1rem" }}>
            Checkout is not live yet — nothing on this page takes payment. This page
            shows exactly what is included.
          </p>
          <p style={{ marginTop: "1rem" }}>
            <Link href="/letter-generator?letter=school" className="ws-btn ws-btn-primary">
              Start with my free School SENCO letter
            </Link>
          </p>
        </div>
      </section>

      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="What is inside">
        <p className="ws-eyebrow">What is inside</p>
        <h2 className="ws-h2">The free letter, plus the £19 pack</h2>
        <p>
          The School SENCO letter below is free for everyone and is not part of the
          paid pack. Everything marked as included is in the £19 pack.
        </p>
        <div className="ws-grid-2" style={{ marginTop: "1.5rem" }}>
          {PACK_ITEMS.map((item) => (
            <article key={item.id} className="ws-card">
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: "0.5rem",
                }}
              >
                <h3 style={{ marginTop: 0 }}>{item.title}</h3>
                {item.free ? (
                  <span className="ws-badge ws-badge-free">Free for everyone</span>
                ) : (
                  <span className="ws-badge ws-badge-pack">In the £19 pack</span>
                )}
              </div>
              <p>
                <strong>{WHO_FOR[item.id]}</strong>
              </p>
              <ul className="ws-tick-list">
                {item.teasers.map((t) => (
                  <li key={t} className="ws-tick">
                    <Tick />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              {item.free && (
                <p style={{ marginTop: "1rem" }}>
                  <Link href="/letter-generator?letter=school" className="ws-btn ws-btn-primary">
                    Get this letter free
                  </Link>
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="Evidence Pack Builder">
        <p className="ws-eyebrow">Inside the pack</p>
        <h2 className="ws-h2">Inside the Evidence Pack Builder</h2>
        <p>
          The Evidence Pack Builder is part of the £19 pack. It helps you gather your
          own notes and documents in one place, ready for a school meeting or an
          assessment. You can preview it now —{" "}
          <Link href="/evidence-pack-builder">open the Evidence Pack Builder →</Link>
        </p>
        <div className="ws-grid-3" style={{ marginTop: "1.5rem" }}>
          <article className="ws-card">
            <h3 style={{ marginTop: 0 }}>Evidence Diary</h3>
            <p>
              A blank diary template you fill in yourself. Five columns: When, Where,
              What happened, What it affected, What helped. One labelled teaching
              example shows the format — nothing is pre-filled.
            </p>
          </article>
          <article className="ws-card">
            <h3 style={{ marginTop: 0 }}>Developmental Timeline</h3>
            <p>Write-in prompts for each stage, in your own words:</p>
            <ul className="ws-tick-list">
              {TIMELINE_PROMPTS.map((p) => (
                <li key={p.stage} className="ws-tick">
                  <Tick />
                  <span>{p.stage}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="ws-card">
            <h3 style={{ marginTop: 0 }}>Documents Checklist</h3>
            <p>A tick list of documents to gather:</p>
            <ul className="ws-tick-list">
              {DOCUMENTS_CHECKLIST.map((d) => (
                <li key={d.label} className="ws-tick">
                  <Tick />
                  <span>{d.label}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="What happens after you get the free letter">
        <p className="ws-eyebrow">After the free letter</p>
        <h2 className="ws-h2">What happens after you get the free letter</h2>
        <p>
          When you ask for the free School SENCO letter, we send three short emails
          over the first week. Here is what each one says.
        </p>
        <div className="ws-grid-3" style={{ marginTop: "1.5rem" }}>
          <article className="ws-card">
            <span className="ws-badge ws-badge-free">Day 0</span>
            <h3>Your free letter is ready</h3>
            <p>
              Your School SENCO letter is attached. It explains what the letter asks
              for, how to send it to the SENCO — by email or printed — and why you
              should keep a copy and write down the date you sent it.
            </p>
          </article>
          <article className="ws-card">
            <span className="ws-badge ws-badge-free">Day 3</span>
            <h3>Getting ready for the school meeting</h3>
            <p>
              The school will often ask for a meeting. This email explains how to
              prepare: write down the 2 or 3 changes that would help most, start a
              short diary of what happens and what helps, and take your notes to the
              meeting. It points to the School Meeting Script in the £19 pack.
            </p>
          </article>
          <article className="ws-card">
            <span className="ws-badge ws-badge-free">Day 7</span>
            <h3>If you have not heard back</h3>
            <p>
              If the school has not replied, this email explains what to do next: send
              a short follow-up letter, ask for the reasons for the decision in
              writing, and ask for the next step. It explains what the Follow-up /
              Escalation Letter in the £19 pack does, and how to unsubscribe from
              these emails at any time.
            </p>
          </article>
        </div>
      </section>

      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="Before you buy">
        <div className="ws-card">
          <p className="ws-eyebrow">Honest, before you buy</p>
          <h2 className="ws-h2" style={{ marginTop: 0 }}>
            Before you buy
          </h2>
          <ul className="ws-tick-list ws-tick-list-2">
            <li className="ws-tick">
              <Tick />
              <span>
                <strong>One pack, one payment.</strong> £19 once — not a subscription,
                and not per letter.
              </span>
            </li>
            <li className="ws-tick">
              <Tick />
              <span>
                <strong>Checkout is not live yet.</strong> Nothing on this page takes
                payment.
              </span>
            </li>
            <li className="ws-tick">
              <Tick />
              <span>
                <strong>Letters strengthen a request.</strong> A letter is allowed —
                never a requirement, and never a guarantee of support.
              </span>
            </li>
            <li className="ws-tick">
              <Tick />
              <span>
                <strong>Not legal advice.</strong> This is general information, not
                legal or medical advice.
              </span>
            </li>
          </ul>
          <p style={{ marginTop: "1.25rem" }}>
            <Link href="/letter-generator?letter=school" className="ws-btn ws-btn-navy">
              Start with the free School SENCO letter
            </Link>{" "}
            <Link href="/evidence-pack-builder" className="ws-btn ws-btn-ghost">
              Preview the Evidence Pack Builder
            </Link>
          </p>
        </div>
        <p style={{ marginTop: "1.5rem" }}>
          {BRAND.name} — {BRAND.tagline} · {BRAND.domain}
        </p>
      </section>
    </main>
  );
}
