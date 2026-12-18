export const metadata = {
  title: "Disclaimer — WaitSupport",
  description:
    "WaitSupport is general information, not legal or medical advice. Letters strengthen a request — they are allowed, never a requirement, and never a guarantee of support.",
};

export default function DisclaimerPage() {
  return (
    <main className="ws-container">
      <section className="ws-section">
      <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
        <p className="ws-eyebrow">Disclaimer</p>
        <h1 className="ws-h1">Disclaimer</h1>
        <p>Last updated: 5 December 2026.</p>
        <p>
          WaitSupport is general information. It is not legal advice, and it is not medical advice.
        </p>

        <h2>Not legal advice</h2>
        <p>
          Our letters are templates with fixed, plain-English wording. They are written to help
          you make a clear request for support. They are not legal advice, and they do not create a
          lawyer–client relationship.
        </p>
        <p>
          The legal wording in our templates should be finally checked by a UK SEND/employment
          lawyer before you rely on it. If your situation is complex, or if you are taking a formal
          step such as a Tribunal appeal, get advice first — from SENDIASS or IPSEA for SEN
          matters, or from a qualified adviser for employment matters.
        </p>

        <h2>Not medical advice</h2>
        <p>
          Nothing on this site diagnoses autism or ADHD, or advises on health or treatment. Only a
          qualified clinician, through an assessment, can diagnose autism or ADHD. For health
          concerns, speak to your GP.
        </p>

        <h2>Workplace adjustments and the Equality Act</h2>
        <p>
          Under the Equality Act 2010, an employer&apos;s duty to make reasonable adjustments
          applies where the person meets the Equality Act disability definition and the employer
          knows, or could reasonably be expected to know, about it. It does not apply
          automatically in every case. That is why our Workplace letter helps you tell your
          employer, in writing, what is hard and what helps.
        </p>

        <h2>No promise of an outcome</h2>
        <p>
          A letter strengthens a request. It is allowed, never a requirement, and never a
          guarantee of support. A school, an employer, or a Local Authority makes its own decision,
          and we cannot promise what that decision will be.
        </p>

        <h2>Not the NHS</h2>
        <p>
          WaitSupport is not affiliated with the NHS, and it is not a substitute for NHS services.
          It does not speed up an assessment, and it does not replace your GP, your clinician,
          SENDIASS, or IPSEA.
        </p>

        <h2>Accuracy</h2>
        <p>
          We work to keep the information on this site accurate and up to date, but the law and
          NHS processes change. If something on this site disagrees with advice you have been given
          by a qualified professional, follow the professional&apos;s advice.
        </p>
      </article>
      </section>
    </main>
  );
}
