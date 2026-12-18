export const metadata = {
  title: "Contact Us — WaitSupport",
  description:
    "Contact WaitSupport with a question about a letter, the £19 pack, or the site. We cannot give legal or medical advice.",
};

// Server component only: the form submits to this same page (GET) and
// the page shows a notice. Nothing is sent anywhere, stored anywhere,
// or faked as sent — there is no email address connected yet.
export default function ContactUsPage({ searchParams }) {
  const submitted = searchParams?.submitted === "1";
  return (
    <main className="ws-container">
      <section className="ws-section">
      <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
        <p className="ws-eyebrow">Contact</p>
        <h1 className="ws-h1">Contact Us</h1>
        <p>
          Use the form below to get in touch. We read every message, and we reply to questions
          about the letters, the pack, and the site.
        </p>
        <p className="ws-notice ws-notice-amber">
          Our contact email address will be shown here at launch. Until then, you can
          prepare your message in the form below — nothing is sent anywhere yet.
        </p>
        <h2>What to contact us about</h2>
        <ul>
          <li>A problem with a letter you generated, or a mistake in the wording.</li>
          <li>A question about the £19 Full Pack, or about what is included in it.</li>
          <li>A correction, or feedback on a guide.</li>
          <li>A suggestion for a letter or tool we should add.</li>
        </ul>
        <h2>What we cannot do</h2>
        <p>
          We cannot give legal or medical advice, and we cannot chase the NHS, a school, an
          employer, or a Local Authority on your behalf. For SEN advice, contact your local
          SENDIASS service. For free legal advice about SEN, contact IPSEA. For health concerns,
          speak to your GP.
        </p>
      </article>

      {submitted && (
        <p
          role="status"
          className="ws-notice ws-notice-amber" style={{ marginTop: "1.5rem" }}
        >
          This form is not connected yet — email will be added at launch.
        </p>
      )}

      <form method="get" action="/contact-us" className="ws-card" style={{ marginTop: "1.5rem", maxWidth: "52rem", marginInline: "auto" }}>
        <input type="hidden" name="submitted" value="1" />
        <div className="mb-4">
          <label htmlFor="contact-name" className="ws-label">
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="ws-input"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="contact-email" className="ws-label">
            Your email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="ws-input"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="contact-message" className="ws-label">
            Your message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            className="ws-input"
          />
        </div>
        <button
          type="submit"
          className="ws-btn ws-btn-primary"
        >
          Send message
        </button>
        <p className="ws-notice" style={{ marginTop: "1rem" }}>
          This form does not send anything yet. No message leaves your browser until
          our contact email address is connected and shown here at launch.
        </p>
      </form>
      </section>
    </main>
  );
}
