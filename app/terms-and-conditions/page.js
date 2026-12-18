import Link from "next/link";

export const metadata = {
  title: "Terms and Conditions — WaitSupport",
  description:
    "Terms for using WaitSupport: the free School SENCO letter, the £19 Full Pack, template use, and what our letters can and cannot do.",
};

export default function TermsPage() {
  return (
    <main className="ws-container">
      <section className="ws-section">
      <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
        <p className="ws-eyebrow">Terms</p>
        <h1 className="ws-h1">Terms and Conditions</h1>
        <p>Last updated: 5 December 2026.</p>
        <p>
          By using WaitSupport, you agree to these terms. Please read them. They are written in
          plain English on purpose.
        </p>

        <h2>The free letter</h2>
        <p>
          The first School SENCO letter is free, in exchange for an email address. We use that
          address to send you the letter and three short follow-up emails (Day 0, Day 3 and Day 7).
          Every email has an unsubscribe link. See our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> for how your email address is handled.
        </p>

        <h2>The £19 Full Pack</h2>
        <p>
          The Full Pack costs £19, as a one-time payment. It includes the Workplace Reasonable
          Adjustments Letter, the EHCP Section 36 Request Letter, the Access to Work Helper, the
          Follow-up / Escalation Letter, the Evidence Diary, the School Meeting Script, and the
          Assessment Prep Checklist (including the Developmental Timeline and Documents Checklist).
          The School SENCO letter is free and is not part of the paid pack.
        </p>
        <p>
          Payment is taken at checkout. The pack is for your own personal use.
        </p>

        <h2>Refunds</h2>
        <p>
          Our refund policy will be confirmed when checkout launches. Until then, no payments are
          taken, so there is nothing to refund. When checkout is live, the refund terms will be
          shown on the checkout page before you pay.
        </p>

        <h2>What our letters are — and are not</h2>
        <p>
          Our letters are templates. They are made in your browser, using fixed, plain-English
          wording, with your details filled in. They help you make a clear, calm request for
          support.
        </p>
        <p>
          A letter strengthens a request. It is allowed, never a requirement, and never a
          guarantee of support. A school, an employer, or a Local Authority makes its own
          decision. We cannot promise any outcome.
        </p>
        <p>
          Nothing on this site is legal advice or medical advice. The legal wording in our
          templates is fixed and plain-English, and it should be finally checked by a UK
          SEND/employment lawyer before you rely on it. See our{" "}
          <Link href="/disclaimer">Disclaimer</Link>.
        </p>

        <h2>Using the templates</h2>
        <p>
          You are responsible for checking the details in your letter before you send it — names,
          dates, and the difficulties you describe. Edit your own details freely. The fixed legal
          wording is not editable, so the letter stays accurate.
        </p>
        <p>
          Do not use a letter to mislead anyone, and do not present a template letter as a letter
          written by a lawyer, a clinician, or the NHS.
        </p>

        <h2>Your use of the site</h2>
        <p>
          You may use the site for your own personal use, or on behalf of your child as their
          parent or guardian. You may not resell the letters or the pack, and you may not copy the
          site&apos;s content to sell it as your own.
        </p>

        <h2>Availability</h2>
        <p>
          We aim to keep the site available, but we do not promise it will never be down. The
          letters are made in your browser, so a letter you have already downloaded is yours to
          keep whatever happens to the site.
        </p>

        <h2>Changes to these terms</h2>
        <p>
          We may update these terms, for example when checkout launches. If we do, we will update
          this page and change the date at the top.
        </p>
      </article>
      </section>
    </main>
  );
}
