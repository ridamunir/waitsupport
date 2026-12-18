import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";

export const metadata = {
  title: "FAQs — WaitSupport",
  description:
    "Frequently asked questions about WaitSupport: do you need a diagnosis, is a letter required, will it guarantee support, what is in the £19 pack, and is your data stored?",
};

const FAQS = [
  {
    q: "Do I need a diagnosis to get support?",
    a: "No. Support should be based on need, not a diagnosis. In school, SEN support should be given when a child needs more than the usual teaching, whether or not they have a diagnosis. At work, you can ask for a conversation about reasonable adjustments without a diagnosis. A diagnosis can be useful, and it can explain a lot — but it is not the door to support. Need is the door.",
  },
  {
    q: "Is the letter legally required?",
    a: "No. A letter is never legally required. You can ask a school or an employer for support in person, by email, or in a short letter of your own. Our letters simply help you make that request clearly, in writing, with a record of what you asked for. Letters strengthen a request — they are allowed, never a requirement.",
  },
  {
    q: "Will the letter guarantee support?",
    a: "No. No letter can guarantee support, and we never promise that. A school, an employer, or a Local Authority makes its own decision. What a letter does is make your request clear, specific, and written down — with what is hard, what helps, and a review date. That gives your request the best chance, but it is never a guarantee.",
  },
  {
    q: "Is the first letter really free?",
    a: "Yes. The first School SENCO letter is free, in exchange for an email address. There is no card, no trial, and no charge. We use the email address to send you the letter and three short follow-up emails (Day 0, Day 3 and Day 7). Every email has an unsubscribe link.",
  },
  {
    q: "What is in the £19 pack?",
    a: "The Full Pack is a one-time payment of £19. It includes the Workplace Reasonable Adjustments Letter, the EHCP Section 36 Request Letter, the Access to Work Helper, the Follow-up / Escalation Letter, the Evidence Diary, the School Meeting Script, and the Assessment Prep Checklist (including the Developmental Timeline and Documents Checklist). The School SENCO letter is free and is not part of the paid pack.",
  },
  {
    q: "Is my data stored?",
    a: "No. The letters are made in your browser, on your own device. The details you type into a letter — names, difficulties, school or employer details — are not sent to a server and are not stored by us. The only thing we keep is your email address, and only if you ask for the free letter. See our Privacy Policy for the full detail.",
  },
  {
    q: "Can I edit the letter?",
    a: "Yes. You can edit your own details — names, dates, and the difficulties you describe — before you download the letter. Check everything before you send it. The fixed legal wording is not editable, so the letter stays accurate.",
  },
  {
    q: "What if the school says no?",
    a: "A no is not the end of the road. First, ask for the reasons in writing, and follow up in writing yourself. Inside the school, the path is SENCO, then Headteacher, then the Governors. Outside the school, your Local Authority SEND team can help, and SENDIASS gives free advice and support. IPSEA gives free legal advice about SEN. You can also ask for an EHC needs assessment yourself. Our guide on what to do if the school says no explains each step.",
  },
  {
    q: "Does a GP write these letters?",
    a: "Usually not. A GP writes medical letters — for example, evidence for an assessment — but a GP does not usually write a letter asking a school for SEN support or an employer for adjustments. That request is yours to make, and you can make it yourself in plain English. You do not need a GP letter to ask for support.",
  },
  {
    q: "What is the Evidence Diary for?",
    a: "The Evidence Diary is a blank diary you fill in yourself, one short entry at a time. It has five columns: When, Where, What happened, What it affected, and What helped. Over a few weeks, a pattern appears — what is hard, and what helps. That pattern supports what you say about your child's needs at a school meeting or an assessment. A diary is supporting evidence. It is not proof of a diagnosis, and it should never be described as that.",
  },
  {
    q: "I am on a short private wait. Is WaitSupport for me?",
    a: "Probably not. WaitSupport is built for a long NHS wait, where support is needed now and the assessment is still a long way off. If your private assessment is booked in the next two weeks, the letters here are unlikely to be useful to you.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. There are no accounts on WaitSupport. You use the generator in your browser, download your letter, and that is it. The only thing we ask for is an email address for the free letter, so we can send it to you.",
  },
];

export default function FaqsPage() {
  return (
    <main className="ws-container">
      <section className="ws-section">
        <p className="ws-eyebrow">Questions &amp; answers</p>
        <h1 className="ws-h1">FAQs</h1>
        <p className="ws-lead">
          Answers to the questions we hear most. Still stuck?{" "}
          <Link href="/contact-us">Contact us</Link>.
        </p>

        <div style={{ marginTop: "2rem", maxWidth: "52rem" }}>
          <FaqAccordion items={FAQS} />
        </div>

        <div className="ws-card" style={{ marginTop: "2rem", textAlign: "center" }}>
          <h2 className="ws-h2" style={{ marginTop: 0 }}>
            Ready to ask for support?
          </h2>
          <p>
            Your first School SENCO letter is free — no diagnosis needed, because
            support is based on need.
          </p>
          <p style={{ marginTop: "1rem" }}>
            <Link href="/letter-generator?letter=school" className="ws-btn ws-btn-primary">
              Get my free School SENCO letter
            </Link>
          </p>
        </div>

        <p className="ws-notice" style={{ marginTop: "1.5rem" }}>
          This page is general information, not legal or medical advice.
        </p>
      </section>
    </main>
  );
}
