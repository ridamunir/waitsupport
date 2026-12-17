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
    <main className="mx-auto max-w-3xl px-4 py-10">
      <article className="content-html">
        <h1>Contact Us</h1>
        <p>
          Use the form below to get in touch. We read every message, and we reply to questions
          about the letters, the pack, and the site.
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
          className="mb-6 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
        >
          This form is not connected yet — email will be added at launch.
        </p>
      )}

      <form method="get" action="/contact-us" className="rounded-lg border border-slate-200 bg-white p-5">
        <input type="hidden" name="submitted" value="1" />
        <div className="mb-4">
          <label htmlFor="contact-name" className="mb-1 block text-sm font-semibold text-slate-700">
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="contact-email" className="mb-1 block text-sm font-semibold text-slate-700">
            Your email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="contact-message" className="mb-1 block text-sm font-semibold text-slate-700">
            Your message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="rounded-md bg-[#0E9488] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0b7a70]"
        >
          Send message
        </button>
        <p className="mt-3 text-xs text-slate-500">
          This form does not send anything yet. No message leaves your browser until an email
          address is connected at launch.
        </p>
      </form>
    </main>
  );
}
