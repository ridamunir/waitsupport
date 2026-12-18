import LetterGenerator from "../../components/LetterGenerator";
import { CheckIcon, ScaleIcon } from "../../components/Icons";

export const metadata = {
  title: "Support Letter Generator — WaitSupport",
  description:
    "Create a support letter while you wait for an autism or ADHD assessment. The School SENCO letter is free for an email address. Nothing you type is stored.",
};

const VALID_LETTERS = ["school", "workplace", "ehcp", "followup"];

const TICKS = [
  "No diagnosis needed to ask",
  "Nothing you type is stored",
  "Fixed legal wording stays locked",
];

export default function LetterGeneratorPage({ searchParams }) {
  const requested = searchParams?.letter;
  const initialLetter = VALID_LETTERS.includes(requested)
    ? requested
    : "school";

  return (
    <main>
      <section className="ws-container pb-8 pt-10 sm:pt-14">
        <div className="max-w-3xl">
          <p className="ws-eyebrow">Support Letter Generator</p>
          <h1 className="ws-h1 mt-3">Create your letter here</h1>
          <p className="ws-lead mt-4">
            Choose a letter, tick what applies, edit your own details, then
            copy or download it. The School SENCO letter is free for an
            email address. The other letters are part of the £19 pack — you
            can preview them here, but checkout is not live yet.
          </p>
          <ul className="ws-tick-list mt-6 sm:grid-cols-3">
            {TICKS.map((tick) => (
              <li key={tick} className="ws-tick">
                <span className="ws-tick-icon" aria-hidden="true">
                  <CheckIcon />
                </span>
                <span>{tick}</span>
              </li>
            ))}
          </ul>
          <div className="ws-notice-amber mt-6 flex items-start gap-3">
            <ScaleIcon className="mt-0.5 h-6 w-6 flex-none text-amber-700" />
            <p>
              A letter strengthens a request. It is allowed, never legally
              required, and never a guarantee of support. WaitSupport gives
              general information, not legal or medical advice.
            </p>
          </div>
        </div>
      </section>

      <section className="ws-container pb-14 sm:pb-16">
        <LetterGenerator initialLetter={initialLetter} />
      </section>
    </main>
  );
}
