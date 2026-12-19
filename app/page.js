import Link from "next/link";
import { BLOGS } from "../lib/blogs";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CalendarIcon,
  CheckIcon,
  ChecklistIcon,
  ChevronDownIcon,
  DiaryIcon,
  DownloadIcon,
  FileIcon,
  FollowupIcon,
  HeartIcon,
  LockIcon,
  MailIcon,
  ScaleIcon,
  SchoolIcon,
  UsersIcon,
} from "../components/Icons";

export const metadata = {
  title:
    "WaitSupport — Support First | Support letters while you wait for an autism or ADHD assessment",
  description:
    "WaitSupport helps parents and adults in the UK who are waiting for an autism or ADHD assessment. Support is based on need, not diagnosis. Your first School SENCO letter is free.",
};

const LETTER_CARDS = [
  {
    id: "school",
    icon: SchoolIcon,
    badge: "Free",
    badgeClass: "ws-badge-free",
    audience: "For parents",
    title: "School SENCO Letter",
    line: "Ask the SENCO for SEN support based on need — no diagnosis needed.",
  },
  {
    id: "workplace",
    icon: BriefcaseIcon,
    badge: "£19 pack",
    badgeClass: "ws-badge-pack",
    audience: "For adults at work",
    title: "Workplace Adjustments Letter",
    line: "Ask your employer for reasonable adjustments, in plain English.",
  },
  {
    id: "ehcp",
    icon: FileIcon,
    badge: "£19 pack",
    badgeClass: "ws-badge-pack",
    audience: "For parents",
    title: "EHCP Request Letter",
    line: "Ask your Local Authority for an EHC needs assessment (section 36).",
  },
  {
    id: "followup",
    icon: FollowupIcon,
    badge: "£19 pack",
    badgeClass: "ws-badge-pack",
    audience: "For parents & adults",
    title: "Follow-up Letter",
    line: "Follow up clearly when the answer is no, or there is no reply.",
  },
];

const HERO_TICKS = [
  "No diagnosis needed to ask",
  "First school letter free for an email",
  "Nothing you type is stored",
];

const WHO_FOR = [
  {
    icon: UsersIcon,
    title: "Parents waiting for a child's assessment",
    ticks: [
      "Ask the SENCO for SEN support now",
      "Prepare evidence and a meeting script",
      "Request an EHC needs assessment when needed",
    ],
  },
  {
    icon: BriefcaseIcon,
    title: "Adults waiting for their own assessment",
    ticks: [
      "Ask for reasonable adjustments",
      "Prepare for Access to Work",
      "Follow up clearly if the answer is no",
    ],
  },
];

const STEPS = [
  {
    icon: MailIcon,
    title: "Choose your letter",
    line: "Pick the letter you need. The School SENCO letter is free for an email address.",
  },
  {
    icon: ChecklistIcon,
    title: "Tick what applies",
    line: "Tick the difficulties and adjustments that apply. Only what you tick goes in, and you can edit your own details — the fixed legal wording stays locked.",
  },
  {
    icon: DownloadIcon,
    title: "Copy or download",
    line: "Copy the letter, or download it as a PDF or Word document, then send it to the school or employer yourself.",
  },
];

const WHAT_NEXT = [
  {
    icon: DiaryIcon,
    title: "Evidence",
    line: "Short, dated notes about what happened and what helped. The Evidence Diary is a blank template for exactly this.",
  },
  {
    icon: CalendarIcon,
    title: "A meeting",
    line: "A meeting with the SENCO to agree support and a date to review it. The School Meeting Script helps you prepare for it.",
  },
  {
    icon: FileIcon,
    title: "The EHCP question",
    line: "Whether your child needs more than the school can give on its own. The EHCP Section 36 Request Letter is ready for that step.",
  },
];

// The nine pieces in the paid pack. The free School SENCO letter is for
// everyone and is not part of the pack, so it is not listed here.
const PACK_PIECES = [
  "Workplace Reasonable Adjustments Letter",
  "EHCP Section 36 Request Letter",
  "Access to Work Helper",
  "Follow-up / Escalation Letter",
  "Evidence Diary",
  "School Meeting Script",
  "Assessment Prep Checklist",
  "Developmental Timeline",
  "Documents Checklist",
];

const DIARY_COLUMNS = [
  "When",
  "Where",
  "What happened",
  "What it affected",
  "What helped",
];

const TRUST_POINTS = [
  {
    icon: FileIcon,
    title: "Template-based",
    line: "Every letter follows a fixed template with fixed legal wording. Nothing is written by AI, and there is no chatbot.",
  },
  {
    icon: LockIcon,
    title: "Made in your browser",
    line: "Your letter is made on your own device. Nothing you type is sent anywhere, and nothing is stored.",
  },
  {
    icon: ScaleIcon,
    title: "Honest about limits",
    line: "General information, not legal or medical advice. A letter strengthens a request — it is never a guarantee of support.",
  },
  {
    icon: HeartIcon,
    title: "Not the NHS",
    line: "WaitSupport is not affiliated with the NHS. It exists for the wait: support based on need, not diagnosis.",
  },
];

const FAQ_PREVIEW = [
  {
    q: "Do I need a diagnosis to get support?",
    a: "No. Support should be based on need, not a diagnosis. In school, SEN support should be given when a child needs more than the usual teaching. At work, you can ask for a conversation about reasonable adjustments without a diagnosis.",
  },
  {
    q: "Is the letter legally required?",
    a: "No, never. You can ask in person, by email, or in a short letter of your own. Our letters simply help you make that request clearly, in writing, with a record of what you asked for.",
  },
  {
    q: "Will the letter guarantee support?",
    a: "No. No letter can guarantee support, and we never promise that. A school, employer or Local Authority makes its own decision — a clear, specific, written request gives it the best chance.",
  },
  {
    q: "Is the first letter really free?",
    a: "Yes. The first School SENCO letter is free, in exchange for an email address. There is no card, no trial, and no charge.",
  },
];

function Tick({ children, light = false }) {
  return (
    <li className={`ws-tick${light ? " text-slate-100" : ""}`}>
      <span className="ws-tick-icon" aria-hidden="true">
        <CheckIcon />
      </span>
      <span>{children}</span>
    </li>
  );
}

export default function HomePage() {
  const guides = BLOGS.slice(0, 3);

  return (
    <main>
      {/* Compact hero — the generator lives on its own page. */}
      <section className="ws-container pb-10 pt-10 sm:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div className="min-w-0">
          <p className="ws-eyebrow">Support First</p>
          <h1 className="ws-h1 mt-3">
            Support letters while you wait for an autism or ADHD assessment
          </h1>
          <p className="ws-lead mt-4">
            The wait can be months, or years. Support should be based on
            need, not diagnosis — so you can ask for help now, while you
            wait. For parents and adults on a long NHS wait who cannot
            afford private assessment, or who are blocked on Right to
            Choose.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/letter-generator?letter=school"
              className="ws-btn ws-btn-primary"
            >
              Create my free SENCO letter
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            <Link href="/pack" className="ws-btn ws-btn-ghost">
              See the £19 pack
            </Link>
          </div>
        </div>

        {/* Floating letter preview — Approved Design v1 hero right side. */}
        <div className="min-w-0 px-2 pb-3 pt-1 lg:px-0">
          <div className="ws-hero-letter" aria-label="Preview of the free School SENCO letter">
            <div className="flex items-start justify-between gap-3">
              <span className="flex items-center gap-2.5">
                <span className="ws-icon-badge">
                  <MailIcon />
                </span>
                <span>
                  <span className="block text-[15px] font-bold leading-tight text-[#0C2D4D]">
                    School SENCO Letter
                  </span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#0E9488]">
                    WaitSupport — Support First
                  </span>
                </span>
              </span>
              <span className="ws-badge ws-badge-free">Free</span>
            </div>
            <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-slate-700">
              <p>Dear SENCO,</p>
              <p className="font-bold text-[#0C2D4D]">
                Subject: Request for SEN support for my child
              </p>
              <p>
                I am writing to ask for SEN support for my child. My child is
                waiting for an autism or ADHD assessment, and needs support
                now, while we wait.
              </p>
              <p className="rounded-xl border-l-4 border-[#0E9488] bg-[#E6F4F2]/70 px-3.5 py-2.5 font-medium text-slate-800">
                Under the SEND Code of Practice and the Children and Families
                Act 2014, SEN support should be provided based on need, not a
                diagnosis.
              </p>
              <p>
                I am asking the school to put SEN support in place now, and to
                meet with me to agree that support.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C2D4D] px-3 py-1.5 text-xs font-bold text-white">
                <CalendarIcon className="h-3.5 w-3.5" />
                Review date agreed
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFE8E2] bg-[#E6F4F2] px-3 py-1.5 text-xs font-bold text-[#0b7a70]">
                <CheckIcon className="h-3.5 w-3.5" />
                Editable before you send
              </span>
            </div>
          </div>
        </div>
        </div>

        <ul className="ws-tick-row mt-10 border-t border-[#EDE6DA] pt-6">
          {HERO_TICKS.map((tick) => (
            <Tick key={tick}>{tick}</Tick>
          ))}
        </ul>
      </section>

      {/* Four letter cards, directly under the hero. */}
      <section className="ws-container pb-14" aria-label="Choose a letter">
        <div className="ws-grid-4">
          {LETTER_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                href={`/letter-generator?letter=${card.id}`}
                className="ws-card group flex h-full flex-col transition duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(12,45,77,0.12)]"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="ws-icon-badge">
                    <Icon />
                  </span>
                  <span className={`ws-badge ${card.badgeClass}`}>{card.badge}</span>
                </span>
                <span className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  {card.audience}
                </span>
                <span className="ws-h3 mt-1">{card.title}</span>
                <span className="ws-muted mt-2">{card.line}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-semibold text-[#0b7a70]">
                  Start this letter
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-y border-[#EDE6DA] bg-white">
        <div className="ws-container ws-section">
          <p className="ws-eyebrow">Who it&rsquo;s for</p>
          <h2 className="ws-h2 mt-3 max-w-2xl">
            Support now, while the assessment wait goes on
          </h2>
          <p className="ws-lead mt-3 max-w-2xl">
            WaitSupport is built for a long NHS wait, where support is
            needed now and the assessment is still a long way off.
          </p>
          <div className="ws-grid-2 mt-8">
            {WHO_FOR.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.title} className="ws-card bg-[#FAF7F2]">
                  <span className="ws-icon-badge">
                    <Icon />
                  </span>
                  <h3 className="ws-h3 mt-4">{group.title}</h3>
                  <ul className="ws-tick-list mt-4">
                    {group.ticks.map((tick) => (
                      <Tick key={tick}>{tick}</Tick>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="ws-container ws-section">
        <p className="ws-eyebrow">How it works</p>
        <h2 className="ws-h2 mt-3">Three steps, in your browser</h2>
        <div className="ws-grid-3 mt-8">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="ws-card">
                <span className="flex items-center justify-between">
                  <span className="ws-icon-badge">
                    <Icon />
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0C2D4D] text-sm font-bold text-white"
                  >
                    {index + 1}
                  </span>
                </span>
                <h3 className="ws-h3 mt-4">{step.title}</h3>
                <p className="ws-muted mt-2">{step.line}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* What happens next */}
      <section className="ws-container pb-14 sm:pb-16">
        <p className="ws-eyebrow">After you send it</p>
        <h2 className="ws-h2 mt-3">What happens next</h2>
        <p className="ws-lead mt-3 max-w-2xl">
          When you send a letter, the school will often ask for three
          things. The pack has all three ready.
        </p>
        <div className="ws-grid-3 mt-8">
          {WHAT_NEXT.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="ws-card">
                <span className="ws-icon-badge">
                  <Icon />
                </span>
                <h3 className="ws-h3 mt-4">{item.title}</h3>
                <p className="ws-muted mt-2">{item.line}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* £19 pack summary */}
      <section className="bg-[#0C2D4D]" aria-label="The £19 pack">
        <div className="ws-container ws-section grid items-start gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">
              The full pack
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-white sm:text-[34px]">
              Nine pieces for £19 — paid once
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              The School SENCO letter is free for everyone — you do not need
              the pack for it, and it is not part of the paid pack. The pack
              is for the next steps: work, EHCP, evidence, meetings and
              assessment prep.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pack" className="ws-btn ws-btn-primary">
                See what is inside the pack
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <Link
                href="/letter-generator?letter=school"
                className="ws-btn border border-white/40 text-white hover:border-white hover:bg-white/10"
              >
                Create my free SENCO letter
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-400">
              Checkout is not live yet — the pack page shows exactly what is
              included.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <ul className="ws-tick-list-2">
              {PACK_PIECES.map((piece) => (
                <Tick key={piece} light>
                  {piece}
                </Tick>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Evidence Pack Builder preview */}
      <section className="ws-container ws-section">
        <div className="ws-card p-6 sm:p-8">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <div>
              <p className="ws-eyebrow">Evidence Pack Builder</p>
              <h2 className="ws-h2 mt-3">
                Keep short, dated notes — a pattern appears
              </h2>
              <p className="ws-lead mt-3">
                One short entry at a time is enough. Over a few weeks, your
                notes show what is hard, and what helps — exactly what a
                school, employer or assessor needs to see.
              </p>
              <Link
                href="/evidence-pack-builder"
                className="ws-btn ws-btn-navy mt-6"
              >
                Open the Evidence Pack Builder
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0C2D4D]">
                The Evidence Diary has five columns:
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {DIARY_COLUMNS.map((column) => (
                  <span key={column} className="ws-chip w-full">
                    {column}
                  </span>
                ))}
              </div>
              <p className="ws-muted mt-4">
                A blank template you fill in yourself — nothing is
                pre-filled for you. The builder also covers a developmental
                timeline, a documents checklist, a school meeting script and
                an assessment prep checklist.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guides preview — no featured images, by design. */}
      <section className="ws-container pb-14 sm:pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="ws-eyebrow">Guides</p>
            <h2 className="ws-h2 mt-3">Plain-English guides for the wait</h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0b7a70] hover:underline hover:underline-offset-4"
          >
            Read all guides
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="ws-grid-3 mt-8">
          {guides.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="ws-card group flex h-full flex-col transition duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(12,45,77,0.12)]"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#0E9488]">
                Guide · {post.readMinutes} min read
              </span>
              <span className="ws-h3 mt-2">{post.title}</span>
              <span className="ws-muted mt-2">{post.excerpt}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-semibold text-[#0b7a70]">
                Read this guide
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust */}
      <section className="border-y border-[#EDE6DA] bg-white">
        <div className="ws-container ws-section">
          <p className="ws-eyebrow">Trust</p>
          <h2 className="ws-h2 mt-3">Why you can trust these letters</h2>
          <div className="ws-grid-4 mt-8">
            {TRUST_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="ws-card bg-[#FAF7F2]">
                  <span className="ws-icon-badge">
                    <Icon />
                  </span>
                  <h3 className="ws-h3 mt-4">{point.title}</h3>
                  <p className="ws-muted mt-2">{point.line}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="ws-container ws-section">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="ws-eyebrow">FAQs</p>
            <h2 className="ws-h2 mt-3">Questions people ask first</h2>
            <p className="ws-lead mt-3">
              Honest answers, including the limits of what a letter can do.
            </p>
            <Link href="/faqs" className="ws-btn ws-btn-ghost mt-6">
              Read all 12 FAQs
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </div>
          <div className="grid gap-3">
            {FAQ_PREVIEW.map((item) => (
              <details key={item.q} className="ws-card group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[#0C2D4D] [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDownIcon className="h-5 w-5 flex-none text-[#0E9488] transition-transform group-open:rotate-180" />
                </summary>
                <p className="ws-muted mt-3">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
