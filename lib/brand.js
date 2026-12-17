// WaitSupport — brand and paid-pack contents.
// Plain data only. No advertising code, no tracking code, no letter text here.

export const BRAND = {
  name: 'WaitSupport',
  domain: 'waitsupport.co.uk',
  tagline: 'Support First',
  price: 19,
  currency: 'GBP',
  colours: {
    navy: '#0C2D4D',
    teal: '#0E9488',
    amber: '#D97706',
  },
};

// The 8 pack items: 1 free (School SENCO letter) + 7 paid.
// The Assessment Prep Checklist item also covers the Developmental
// Timeline prompts and the Documents Checklist from the Evidence
// Pack Builder, so every named pack component is listed here.
// Teasers only — never full letter text.
export const PACK_ITEMS = [
  {
    id: 'school',
    title: 'School SENCO Letter',
    free: true,
    paid: false,
    price: 0,
    teasers: [
      'Ask for SEN support based on need, not a diagnosis.',
      'Pick the difficulties that apply and get a plain-English letter.',
      'Asks for a meeting and a review date.',
    ],
  },
  {
    id: 'workplace',
    title: 'Workplace Reasonable Adjustments Letter',
    free: false,
    paid: true,
    teasers: [
      'Ask for reasonable adjustments under the Equality Act 2010.',
      'Describe difficulties in your own words, in plain English.',
      'Asks for a discussion and a written reply.',
    ],
  },
  {
    id: 'ehcp',
    title: 'EHCP Section 36 Request Letter',
    free: false,
    paid: true,
    teasers: [
      'Ask the Local Authority for an EHC needs assessment.',
      'Sets out the section 36 test: whether your child may have SEN.',
      'Lists what the school has already tried.',
    ],
  },
  {
    id: 'access-to-work',
    title: 'Access to Work Helper',
    free: false,
    paid: true,
    teasers: [
      'Step-by-step prompts to prepare what you want to say.',
      'Covers your job, your difficulties and what helps.',
      'Covers hours and travel, in plain English.',
    ],
  },
  {
    id: 'followup',
    title: 'Follow-up / Escalation Letter',
    free: false,
    paid: true,
    teasers: [
      'Follow up a letter you have already sent.',
      'Ask for the reasons for a decision in writing.',
      'Sets out the next step, step by step.',
    ],
  },
  {
    id: 'evidence-diary',
    title: 'Evidence Diary',
    free: false,
    paid: true,
    teasers: [
      'A blank diary template you fill in yourself.',
      'Five columns: When, Where, What happened, What it affected, What helped.',
      'One labelled teaching example shows the format — nothing is pre-filled.',
    ],
  },
  {
    id: 'meeting-script',
    title: 'School Meeting Script',
    free: false,
    paid: true,
    teasers: [
      'What to say in the first two minutes of a school meeting.',
      'Ready replies if you hear "no diagnosis" or "just wait".',
      'A short follow-up email template for after the meeting.',
    ],
  },
  {
    id: 'assessment-prep',
    title: 'Assessment Prep Checklist, Developmental Timeline and Documents Checklist',
    free: false,
    paid: true,
    teasers: [
      'A checklist of what to take to an assessment.',
      'Timeline prompts from pregnancy and birth through nursery and school.',
      'A documents checklist: reports, referral letter, diary and meeting notes.',
    ],
  },
];

export default BRAND;
