import Link from "next/link";

export const metadata = {
  title: "About Us — WaitSupport",
  description:
    "WaitSupport helps parents and adults waiting for an NHS autism or ADHD assessment get support based on need, not diagnosis. Support First.",
};

export default function AboutUsPage() {
  return (
    <main className="ws-container">
      <section className="ws-section">
      <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
        <p className="ws-eyebrow">About WaitSupport</p>
        <h1 className="ws-h1">About WaitSupport</h1>
        <p>
          WaitSupport helps people waiting for an autism or ADHD assessment get support now, instead
          of waiting for a diagnosis first. We make plain-English support letters and simple tools
          that help you ask a school, an employer, or a Local Authority for the help you need.
        </p>
        <p>
          Our tagline is <strong>Support First</strong>. It means what it says: support should come
          first, and a diagnosis should not be the price of admission.
        </p>

        <h2>Support based on need, not diagnosis</h2>
        <p>
          In the UK, SEN support in school should be based on need, not a diagnosis. The same
          principle applies at work: small changes can help now, while an assessment is still
          months away. A diagnosis can be useful, and it can explain a lot — but it is not the
          door to support. Need is the door.
        </p>
        <p>
          The Fonagy Review, published on 9 October 2026, made the same point: children, young
          people and adults should get support based on their needs while they wait, rather than
          waiting for an assessment to finish before anything changes.
        </p>

        <h2>Who WaitSupport is for</h2>
        <p>WaitSupport is for:</p>
        <ul>
          <li>
            Parents of children and young people on a long NHS waiting list for an autism or ADHD
            assessment.
          </li>
          <li>
            Adults on a long NHS waiting list for an autism or ADHD assessment, including people
            who need support at work.
          </li>
          <li>
            People who cannot afford a private assessment, or who are blocked on Right to Choose.
          </li>
        </ul>
        <p>
          If you are waiting and you need help now — at school, at work, or with an EHC needs
          assessment — this site is for you.
        </p>

        <h2>Who WaitSupport is not for</h2>
        <p>
          WaitSupport is not for people on a short private wait — for example, a private
          assessment booked in the next two weeks. The letters and tools here are built for a long
          wait, where support is needed now and the assessment is still a long way off.
        </p>

        <h2>What WaitSupport is not</h2>
        <p>WaitSupport is not an assessment or diagnosis service. We do not diagnose autism or ADHD, and we do not provide medical advice.</p>
        <p>
          We are not a replacement for your GP, your clinician, or the free advice services that
          exist for this. For SEN advice, contact your local SENDIASS service. For free legal
          advice about SEN, contact IPSEA. For health concerns, speak to your GP.
        </p>
        <p>
          Our letters are templates. They are made in your browser, using fixed, plain-English
          wording. They help you make a clear, calm request. They strengthen a request — they are
          allowed, never a requirement, and never a guarantee of support.
        </p>

        <h2>How it works</h2>
        <p>
          Use the <Link href="/letter-generator?letter=school">Support Letter Generator</Link> to make your first School SENCO
          letter free, in exchange for an email address. The{" "}
          <Link href="/pack">Full Pack (£19, one-time)</Link> adds the Workplace letter, the EHCP
          Section 36 request, the Access to Work Helper, a Follow-up / Escalation letter, the
          Evidence Diary, the School Meeting Script, and the Assessment Prep Checklist. The{" "}
          <Link href="/evidence-pack-builder">Evidence Pack Builder</Link> helps you gather your
          notes, timeline and documents in one place.
        </p>
        <p>
          Read more in our <Link href="/blog">Guides</Link>, or see the{" "}
          <Link href="/faqs">FAQs</Link>.
        </p>
      </article>
      </section>
    </main>
  );
}
