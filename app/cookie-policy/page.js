export const metadata = {
  title: "Cookie Policy — WaitSupport",
  description:
    "WaitSupport sets no cookies for the letter generator. This policy explains the only cookies involved: the admin sign-in cookie and any future analytics.",
};

export default function CookiePolicyPage() {
  return (
    <main className="ws-container">
      <section className="ws-section">
      <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
        <p className="ws-eyebrow">Cookies</p>
        <h1 className="ws-h1">Cookie Policy</h1>
        <p>Last updated: 5 December 2026.</p>
        <p>
          A cookie is a small file stored on your device when you visit a website. This policy
          explains which cookies WaitSupport uses — and, for most visitors, the answer is none.
        </p>

        <h2>The letter generator: no cookies</h2>
        <p>
          The Support Letter Generator and the Evidence Pack Builder run entirely in your browser.
          They set no cookies, and they send nothing to a server. The details you type into a
          letter stay on your own device.
        </p>

        <h2>The admin panel: one sign-in cookie</h2>
        <p>
          The site has an admin panel, used only by the site owner to manage the site&apos;s
          content. It uses a single session cookie to keep the owner signed in while they work.
          Visitors never see the admin panel, and this cookie is never set for visitors.
        </p>

        <h2>Analytics: none yet</h2>
        <p>
          We do not currently use any analytics or tracking on this site. If analytics is added in
          future, this policy will be updated first to name it, and consent will be asked for
          where the law requires it.
        </p>

        <h2>Advertising: none</h2>
        <p>
          There is no advertising on the letter generator or the homepage, and no advertising
          cookies are set anywhere on this site.
        </p>

        <h2>Managing cookies in your browser</h2>
        <p>
          You can delete cookies, and block them, in your browser&apos;s settings. Every browser
          does this slightly differently — look under Settings, then Privacy. Blocking cookies will
          not stop the letter generator from working, because it does not use them.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          If we start using a cookie that affects visitors, we will update this page and change the
          date at the top.
        </p>
      </article>
      </section>
    </main>
  );
}
