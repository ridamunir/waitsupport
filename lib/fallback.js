import { FALLBACK_LANGUAGES, shortCode, fullCodeForLangKey } from "./languages";

export const FALLBACK_LANGUAGES_DATA = FALLBACK_LANGUAGES;

// In-memory demo data mirroring supabase/seed.sql.
// Used by public pages AND admin lists when Supabase is NOT configured.
// Nothing here is saved — connect Supabase to save changes.
//
// WaitSupport: Homepage + 8 foundational pages + 3 tool pages
// (Letter Generator, Support Letter Pack, Evidence Pack Builder)
// + 5 blog posts.
// Blog slugs/titles/excerpts mirror lib/blogs.js exactly.

export const FALLBACK_PAGES = [
  {
    id: "00000000-0000-0000-0000-000000000001",
    slug: "",
    type: "foundational",
    title: "WaitSupport — Support First",
    language_code: "en-US",
    meta_title: "WaitSupport — Support First | Support Letters While You Wait for an Autism or ADHD Assessment",
    meta_description: "Waiting for an NHS autism or ADHD assessment? You do not need to wait for support. One free School SENCO letter, plus a £19 one-time pack with workplace, EHCP and follow-up letters and an Evidence Diary.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      {
        id: "10000000-0000-0000-0000-000000000001",
        title: "Hero Section",
        sort_order: 0,
        variables: [
          { id: "20000000-0000-0000-0000-000000000001", name: "hero_heading", value_html: "<h1>Support First</h1>", sort_order: 0 },
          { id: "20000000-0000-0000-0000-000000000002", name: "hero_subtext", value_html: "<p>Waiting for an NHS autism or ADHD assessment? You do not need to wait for support. Get one free School SENCO letter, or the full support letter pack for a one-time £19.</p>", sort_order: 1 },
        ],
      },
      {
        id: "10000000-0000-0000-0000-000000000002",
        title: "How It Works",
        sort_order: 1,
        variables: [
          { id: "20000000-0000-0000-0000-000000000003", name: "how_step1_title", value_html: "<h2>1. Pick your letter</h2>", sort_order: 0 },
          { id: "20000000-0000-0000-0000-000000000004", name: "how_step1_text", value_html: "<p>Choose the School SENCO letter (free), the full support letter pack, or the Evidence Pack Builder.</p>", sort_order: 1 },
          { id: "20000000-0000-0000-0000-000000000005", name: "how_step2_title", value_html: "<h2>2. Answer a few plain questions</h2>", sort_order: 2 },
          { id: "20000000-0000-0000-0000-000000000006", name: "how_step2_text", value_html: "<p>No jargon, no long forms — just what is hard, and what helps.</p>", sort_order: 3 },
          { id: "20000000-0000-0000-0000-000000000007", name: "how_step3_title", value_html: "<h2>3. Get your letter by email</h2>", sort_order: 4 },
          { id: "20000000-0000-0000-0000-000000000008", name: "how_step3_text", value_html: "<p>A plain-English letter, ready to send. The wording is fixed — you only fill in your own details.</p>", sort_order: 5 },
        ],
      },
    ],
  },
  {
    id: "00000000-0000-0000-0000-000000000002",
    slug: "about-us",
    type: "foundational",
    title: "About Us",
    language_code: "en-US",
    meta_title: "About Us — WaitSupport",
    meta_description: "About WaitSupport — why we built support letters for people waiting for an autism or ADHD assessment.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      { id: "10000000-0000-0000-0000-000000000003", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000009", name: "hero_heading", value_html: "<h1>About Us</h1>", sort_order: 0 }] },
      { id: "10000000-0000-0000-0000-000000000004", title: "About WaitSupport", sort_order: 1, variables: [{ id: "20000000-0000-0000-0000-000000000010", name: "about_body", value_html: "<p>WaitSupport exists for one reason: people waiting for an NHS autism or ADHD assessment should not have to wait for support. Support is based on need, not a diagnosis — so we help you ask for it now, in plain English.</p>", sort_order: 0 }] },
    ],
  },
  {
    id: "00000000-0000-0000-0000-000000000003",
    slug: "contact-us",
    type: "foundational",
    title: "Contact Us",
    language_code: "en-US",
    meta_title: "Contact Us — WaitSupport",
    meta_description: "Contact WaitSupport.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [{ id: "10000000-0000-0000-0000-000000000005", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000011", name: "hero_heading", value_html: "<h1>Contact Us</h1>", sort_order: 0 }] }],
  },
  {
    id: "00000000-0000-0000-0000-000000000004",
    slug: "privacy-policy",
    type: "foundational",
    title: "Privacy Policy",
    language_code: "en-US",
    meta_title: "Privacy Policy — WaitSupport",
    meta_description: "How WaitSupport uses your data.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [{ id: "10000000-0000-0000-0000-000000000006", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000012", name: "hero_heading", value_html: "<h1>Privacy Policy</h1>", sort_order: 0 }] }],
  },
  {
    id: "00000000-0000-0000-0000-000000000005",
    slug: "terms-and-conditions",
    type: "foundational",
    title: "Terms & Conditions",
    language_code: "en-US",
    meta_title: "Terms & Conditions — WaitSupport",
    meta_description: "Rules for using WaitSupport.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [{ id: "10000000-0000-0000-0000-000000000007", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000013", name: "hero_heading", value_html: "<h1>Terms &amp; Conditions</h1>", sort_order: 0 }] }],
  },
  {
    id: "00000000-0000-0000-0000-000000000006",
    slug: "disclaimer",
    type: "foundational",
    title: "Disclaimer",
    language_code: "en-US",
    meta_title: "Disclaimer — WaitSupport",
    meta_description: "Disclaimer for WaitSupport.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      { id: "10000000-0000-0000-0000-000000000008", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000014", name: "hero_heading", value_html: "<h1>Disclaimer</h1>", sort_order: 0 }] },
      { id: "10000000-0000-0000-0000-000000000009", title: "Disclaimer Text", sort_order: 1, variables: [{ id: "20000000-0000-0000-0000-000000000015", name: "disclaimer_body", value_html: "<p>This is general information, not legal or medical advice. WaitSupport letters help you ask for support — they do not guarantee support, and they are not a diagnosis.</p>", sort_order: 0 }] },
    ],
  },
  {
    id: "00000000-0000-0000-0000-000000000007",
    slug: "cookie-policy",
    type: "foundational",
    title: "Cookie Policy",
    language_code: "en-US",
    meta_title: "Cookie Policy — WaitSupport",
    meta_description: "How WaitSupport uses cookies.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [{ id: "10000000-0000-0000-0000-000000000010", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000016", name: "hero_heading", value_html: "<h1>Cookie Policy</h1>", sort_order: 0 }] }],
  },
  {
    id: "00000000-0000-0000-0000-000000000008",
    slug: "faqs",
    type: "foundational",
    title: "FAQs",
    language_code: "en-US",
    meta_title: "FAQs — WaitSupport",
    meta_description: "Frequently asked questions about WaitSupport.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      {
        id: "10000000-0000-0000-0000-000000000011",
        title: "FAQ Section",
        sort_order: 0,
        variables: [
          { id: "20000000-0000-0000-0000-000000000017", name: "faq_q1", value_html: "<h2>Do I need a diagnosis to get support?</h2>", sort_order: 0 },
          { id: "20000000-0000-0000-0000-000000000018", name: "faq_a1", value_html: "<p>No. Support should be based on need, not a diagnosis. That is the rule under the SEND Code of Practice — and it is why our letters work while you wait.</p>", sort_order: 1 },
          { id: "20000000-0000-0000-0000-000000000019", name: "faq_q2", value_html: "<h2>What does the free letter do?</h2>", sort_order: 2 },
          { id: "20000000-0000-0000-0000-000000000020", name: "faq_a2", value_html: "<p>The free School SENCO letter asks your child’s school for SEN support now, while you wait for an assessment. It asks for a meeting and a review date.</p>", sort_order: 3 },
        ],
      },
    ],
  },
  {
    id: "00000000-0000-0000-0000-000000000009",
    slug: "pack",
    type: "tool",
    title: "Support Letter Pack",
    language_code: "en-US",
    meta_title: "Support Letter Pack (£19) — WaitSupport",
    meta_description: "One-time £19 pack: Workplace letter, EHCP section 36 request, Access to Work helper, follow-up letter, Evidence Diary, School Meeting Script and Assessment Prep Checklist.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      {
        id: "10000000-0000-0000-0000-000000000012",
        title: "Hero Section",
        sort_order: 0,
        variables: [
          { id: "20000000-0000-0000-0000-000000000021", name: "hero_heading", value_html: "<h1>The Support Letter Pack</h1>", sort_order: 0 },
          { id: "20000000-0000-0000-0000-000000000022", name: "hero_subtext", value_html: "<p>One payment of £19 for the pack of letters and tools that help you ask for support while you wait for an autism or ADHD assessment. The School SENCO letter is free for everyone and is not part of the paid pack.</p>", sort_order: 1 },
        ],
      },
      {
        id: "10000000-0000-0000-0000-000000000013",
        title: "What's Inside",
        sort_order: 1,
        variables: [
          { id: "20000000-0000-0000-0000-000000000023", name: "pack_contents", value_html: "<h2>What is in the pack</h2><ul><li>Workplace Reasonable Adjustments Letter</li><li>EHCP Section 36 Request Letter</li><li>Access to Work Helper</li><li>Follow-up / Escalation Letter</li><li>Evidence Diary</li><li>School Meeting Script</li><li>Assessment Prep Checklist, Developmental Timeline and Documents Checklist</li></ul><p>The School SENCO letter is free — it is not part of the paid pack.</p>", sort_order: 0 },
        ],
      },
    ],
  },
  {
    id: "00000000-0000-0000-0000-000000000010",
    slug: "evidence-pack-builder",
    type: "tool",
    title: "Evidence Pack Builder",
    language_code: "en-US",
    meta_title: "Evidence Pack Builder — WaitSupport",
    meta_description: "Build your evidence pack: a blank Evidence Diary with five columns, Developmental Timeline prompts and a Documents Checklist — ready for school meetings and your assessment.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      {
        id: "10000000-0000-0000-0000-000000000014",
        title: "Hero Section",
        sort_order: 0,
        variables: [
          { id: "20000000-0000-0000-0000-000000000024", name: "hero_heading", value_html: "<h1>Evidence Pack Builder</h1>", sort_order: 0 },
          { id: "20000000-0000-0000-0000-000000000025", name: "hero_subtext", value_html: "<p>Build your evidence pack step by step: your diary, your timeline, and your documents checklist — everything to take to a meeting or an assessment.</p>", sort_order: 1 },
        ],
      },
      {
        id: "10000000-0000-0000-0000-000000000015",
        title: "What You Build",
        sort_order: 1,
        variables: [
          { id: "20000000-0000-0000-0000-000000000026", name: "builder_contents", value_html: "<h2>What you build</h2><ul><li>Evidence Diary — a blank diary you fill in yourself, with five columns: When, Where, What happened, What it affected, What helped.</li><li>Developmental Timeline — prompts from pregnancy and birth through nursery and school.</li><li>Documents Checklist — reports, referral letter, diary and meeting notes.</li></ul><p>Your diary starts blank. One labelled example shows the format — nothing is pre-filled.</p>", sort_order: 0 },
        ],
      },
    ],
  },
  {
    id: "00000000-0000-0000-0000-000000000016",
    slug: "letter-generator",
    type: "tool",
    title: "Support Letter Generator",
    language_code: "en-US",
    meta_title: "Support Letter Generator — WaitSupport",
    meta_description: "Make your free School SENCO letter in your browser, in plain English. Support is based on need, not a diagnosis. The £19 pack adds workplace, EHCP and follow-up letters and the Evidence Diary.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      {
        id: "10000000-0000-0000-0000-000000000021",
        title: "Hero Section",
        sort_order: 0,
        variables: [
          { id: "20000000-0000-0000-0000-000000000032", name: "hero_heading", value_html: "<h1>Support Letter Generator</h1>", sort_order: 0 },
          { id: "20000000-0000-0000-0000-000000000033", name: "hero_subtext", value_html: "<p>Pick your letter and answer a few plain questions. Your first School SENCO letter is free, in exchange for an email address. The free letter is for everyone — the £19 pack is separate.</p>", sort_order: 1 },
        ],
      },
    ],
  },
  {
    id: "00000000-0000-0000-0000-000000000011",
    slug: "sen-support-without-diagnosis",
    type: "blog",
    parent_id: null,
    title: "SEN Support Without a Diagnosis",
    language_code: "en-US",
    meta_title: "SEN Support Without a Diagnosis — WaitSupport",
    meta_description: "Your child does not need a diagnosis to get support at school. Support should be based on need. Here is what that means, and what to ask for.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      {
        id: "10000000-0000-0000-0000-000000000016",
        title: "Blog Content",
        sort_order: 0,
        variables: [{ id: "20000000-0000-0000-0000-000000000027", name: "blog_content", value_html: "<h2>Support is based on need</h2><p>Many parents wait a long time for an autism or ADHD assessment. The wait can be months, or years. That does not mean your child should wait for support.</p><p>Under the SEND Code of Practice and the Children and Families Act 2014, SEN support should be provided based on need, not a diagnosis. In plain English: if your child needs help, the school should help now.</p><p>This is general information, not legal or medical advice.</p>", sort_order: 0 }],
      },
    ],
  },
  {
    id: "00000000-0000-0000-0000-000000000012",
    slug: "how-to-request-ehcp-assessment",
    type: "blog",
    parent_id: null,
    title: "How to Request an EHC Needs Assessment",
    language_code: "en-US",
    meta_title: "How to Request an EHC Needs Assessment — WaitSupport",
    meta_description: "An EHC needs assessment is the first step towards an EHCP. You can ask for one yourself. Here is the section 36 test, the 6-week decision, and the 20-week process.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      {
        id: "10000000-0000-0000-0000-000000000017",
        title: "Blog Content",
        sort_order: 0,
        variables: [{ id: "20000000-0000-0000-0000-000000000028", name: "blog_content", value_html: "<h2>What is an EHC needs assessment?</h2><p>An EHC needs assessment is a detailed look at what a child or young person needs. It is carried out by the Local Authority. If the assessment shows that an Education, Health and Care Plan, or EHCP, is needed, the Local Authority will write one.</p><p>An EHCP is a legal document. It sets out the support a child must get. It is for children who need more support than a school can give on its own through SEN Support.</p><p>This is general information, not legal or medical advice.</p>", sort_order: 0 }],
      },
    ],
  },
  {
    id: "00000000-0000-0000-0000-000000000013",
    slug: "workplace-reasonable-adjustments",
    type: "blog",
    parent_id: null,
    title: "Reasonable Adjustments at Work",
    language_code: "en-US",
    meta_title: "Reasonable Adjustments at Work — WaitSupport",
    meta_description: "Small changes at work can make a big difference while you wait for assessment. Here is what reasonable adjustments are, and how to ask for them.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      {
        id: "10000000-0000-0000-0000-000000000018",
        title: "Blog Content",
        sort_order: 0,
        variables: [{ id: "20000000-0000-0000-0000-000000000029", name: "blog_content", value_html: "<h2>What are reasonable adjustments?</h2><p>Reasonable adjustments are small changes at work that help you do your job. They remove or reduce a disadvantage you face because of a disability or health condition.</p><p>They can be simple. Written instructions, instead of spoken ones only. A quieter place to work. A timer, or a checklist. Regular breaks. A clear start to the day, with the tasks written down. Flexible deadlines, where the work allows it.</p><p>This is general information, not legal or medical advice.</p>", sort_order: 0 }],
      },
    ],
  },
  {
    id: "00000000-0000-0000-0000-000000000014",
    slug: "what-to-do-if-school-says-no",
    type: "blog",
    parent_id: null,
    title: "What to Do If the School Says No",
    language_code: "en-US",
    meta_title: "What to Do If the School Says No — WaitSupport",
    meta_description: "A no from a school is not the end of the road. Here is the step-by-step path: follow up in writing, SENCO to Headteacher to Governors, and then outside help.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      {
        id: "10000000-0000-0000-0000-000000000019",
        title: "Blog Content",
        sort_order: 0,
        variables: [{ id: "20000000-0000-0000-0000-000000000030", name: "blog_content", value_html: "<h2>First, get the no in writing</h2><p>If a school says no to support, ask for the reasons in writing. A spoken no is easy to forget, and hard to challenge. A written no gives you something clear to work from.</p><p>Send a short follow-up letter or email. Say what you asked for, when you asked, and what was said. Then ask for the reasons for the decision in writing, and ask what the next step is.</p><p>This is general information, not legal or medical advice.</p>", sort_order: 0 }],
      },
    ],
  },
  {
    id: "00000000-0000-0000-0000-000000000015",
    slug: "how-to-keep-an-evidence-diary",
    type: "blog",
    parent_id: null,
    title: "How to Keep an Evidence Diary",
    language_code: "en-US",
    meta_title: "How to Keep an Evidence Diary — WaitSupport",
    meta_description: "A short daily note can show a pattern that a single meeting cannot. Here are the five columns, one example, and what schools and clinicians accept a diary as.",
    canonical_url: "",
    featured_image: "",
    status: "published",
    publish_date: "2026-12-05T00:00:00Z",
    sections: [
      {
        id: "10000000-0000-0000-0000-000000000020",
        title: "Blog Content",
        sort_order: 0,
        variables: [{ id: "20000000-0000-0000-0000-000000000031", name: "blog_content", value_html: "<h2>Why keep a diary?</h2><p>When you wait for an autism or ADHD assessment, a lot happens that is easy to forget. A hard morning. A good day with a clear routine. A lesson that went well because of a small change.</p><p>A diary keeps a record of those moments. One line a day is enough. Over weeks, a pattern appears. That pattern helps a school see what is hard, and what helps. It also helps at an assessment, where you will be asked for examples.</p><p>This is general information, not legal or medical advice.</p>", sort_order: 0 }],
      },
    ],
  },
];

// Default translation group: a page is its own group unless it is a
// translation, in which case the group id is the default-language page id.
for (const p of FALLBACK_PAGES) {
  if (!p.translation_group_id) p.translation_group_id = p.id;
}

export function getFallbackPageBySlug(slug, langShort) {
  // Exact full-code match first (en-US vs en-GB must never collapse),
  // short-code match only as a legacy fallback.
  const full = fullCodeForLangKey(langShort || "en", FALLBACK_LANGUAGES).toLowerCase();
  const exact = FALLBACK_PAGES.find((p) => p.slug === slug && String(p.language_code || "").toLowerCase() === full);
  if (exact) return exact;
  const key = langShort || "en";
  return FALLBACK_PAGES.find((p) => p.slug === slug && shortCode(p.language_code) === key) || null;
}

export function getFallbackPageById(id) {
  return FALLBACK_PAGES.find((p) => p.id === id) || null;
}

export function getFallbackTranslations(groupId) {
  return FALLBACK_PAGES.filter((p) => (p.translation_group_id || p.id) === groupId);
}
