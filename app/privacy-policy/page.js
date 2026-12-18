export const metadata = {
  title: "Privacy Policy — WaitSupport",
  description:
    "How WaitSupport handles your information: letters are made in your browser, nothing is stored on a server, and your email is only used for the free letter and follow-up emails.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="ws-container">
      <section className="ws-section">
      <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
        <p className="ws-eyebrow">Privacy</p>
        <h1 className="ws-h1">Privacy Policy</h1>
        <p>Last updated: 5 December 2026.</p>
        <p>
          WaitSupport is built to collect as little as possible. The letters are made in your
          browser, on your own device. The details you type into a letter are not sent to a server
          and are not stored by us.
        </p>

        <h2>What we collect</h2>
        <p>We collect only two things:</p>
        <ul>
          <li>
            <strong>Your email address</strong> — only if you ask for the free School SENCO letter.
            We use it to send you the letter, and the Day 0, Day 3 and Day 7 follow-up emails.
          </li>
          <li>
            <strong>Your payment details, at checkout</strong> — only if you buy the £19 Full Pack.
            Payments are taken by the checkout provider, not by us. We do not see or store your
            card details.
          </li>
        </ul>
        <p>
          We do not collect the details you type into a letter — names, difficulties, school or
          employer details. Those stay in your browser. We do not collect medical information, and
          we do not ask for it.
        </p>

        <h2>How we use your email address</h2>
        <p>
          If you give us your email address for the free letter, we use it to send the letter and
          three short follow-up emails (on Day 0, Day 3 and Day 7) with practical next steps. Every
          email has an unsubscribe link. If you unsubscribe, we stop emailing you.
        </p>
        <p>
          We never sell your email address, and we never share it with anyone else for marketing.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep your email address only while you are subscribed to the follow-up emails. If you
          unsubscribe, or ask us to delete it, we delete it.
        </p>

        <h2>Your rights (UK GDPR)</h2>
        <p>
          Under UK GDPR, you have the right to ask for a copy of the personal data we hold about
          you, to ask us to correct it, and to ask us to delete it. Our lawful basis for emailing
          you is your consent — you give it when you ask for the free letter, and you can withdraw
          it at any time by unsubscribing or by contacting us.
        </p>
        <p>
          To make a request, use the <a href="/contact-us">Contact Us</a> page. You also have the
          right to complain to the Information Commissioner&apos;s Office (ICO) if you think we
          have handled your data badly.
        </p>

        <h2>Children</h2>
        <p>
          This site is used by parents and guardians on behalf of children, and by adults for
          themselves. We do not knowingly collect personal data directly from children. If you are
          a parent using the site for your child, the only personal data involved is your own email
          address.
        </p>

        <h2>Cookies</h2>
        <p>
          The letter generator sets no cookies. See our <a href="/cookie-policy">Cookie Policy</a>{" "}
          for the full detail.
        </p>

        <h2>Third parties</h2>
        <p>
          The generator runs entirely in your browser, with no third-party tracking. When checkout
          launches, the payment provider will handle your payment under its own privacy terms, and
          this policy will be updated to name it.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          If we change how we handle your data, we will update this page and change the date at the
          top.
        </p>
      </article>
      </section>
    </main>
  );
}
