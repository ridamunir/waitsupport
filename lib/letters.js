// WaitSupport — letter templates and letter builder.
// Template-based letters, generated in the browser from what the
// user ticks and types. Fixed legal wording. Letters are allowed,
// never presented as a must in every case, and never promise an outcome.
// This is general information, not legal or medical advice.

export const LETTER_TYPES = [
  {
    id: 'school',
    title: 'School SEN Support Letter',
    audience: 'Parents asking a school for SEN support for their child',
    free: true,
    legalLine:
      'Under the SEND Code of Practice and the Children and Families Act 2014, SEN support should be provided based on need, not a diagnosis.',
    intro:
      'I am writing to ask for SEN support for my child. My child is waiting for an autism or ADHD assessment, and needs support now, while we wait.',
    closing:
      'Thank you for reading this letter. I look forward to your reply and to working together to support my child.',
  },
  {
    id: 'workplace',
    title: 'Workplace Reasonable Adjustments Letter',
    audience: 'Adults asking an employer for reasonable adjustments at work',
    free: false,
    legalLine:
      'Under the Equality Act 2010, employers have a duty to make reasonable adjustments.',
    note: 'Workplace duty note: the Equality Act duty applies where the person meets the Equality Act disability definition and the employer knows, or could reasonably be expected to know, about it — it does not apply automatically in every case.',
    intro:
      'I am writing to ask for reasonable adjustments at work. I am waiting for an autism or ADHD assessment, and some small changes would help me do my job well while I wait.',
    closing:
      'Thank you for reading this letter. I look forward to discussing these adjustments with you.',
  },
  {
    id: 'ehcp',
    title: 'EHC Needs Assessment Request Letter',
    audience: 'Parents asking a Local Authority for an EHC needs assessment',
    free: false,
    legalLine:
      'Under section 36 of the Children and Families Act 2014, I am requesting an EHC needs assessment. The legal test is whether my child may have SEN.',
    intro:
      'I am writing to request an EHC needs assessment for my child. My child is waiting for an autism or ADHD assessment, and needs more support than the school can give on its own.',
    closing:
      'Thank you for reading this letter. Please let me know your decision, and what happens next, in writing.',
  },
  {
    id: 'followup',
    title: 'Follow-up / Escalation Letter',
    audience: 'Parents or adults following up a letter already sent',
    free: false,
    legalLine:
      'I am writing to follow up on my letter dated {date} and to ask for the reasons for your decision in writing.',
    intro:
      'I am writing to follow up on my earlier letter. I have not yet had a full reply, and I would like to know what happens next.',
    closing:
      'Thank you for reading this letter. I look forward to your written reply.',
  },
];

export const CONDITIONS = {
  autism: {
    label: 'Autism',
    difficulties: [
      {
        id: 'sensory-overload',
        label: 'Sensory overload',
        paragraph:
          'I find busy, noisy places hard. Loud sounds, bright lights and crowds can build up until I feel overwhelmed, and then I find it hard to think or to carry on with what I am doing.',
        adjustment: 'Quiet space',
      },
      {
        id: 'social-communication',
        label: 'Social communication',
        paragraph:
          'I find it hard to know what people mean when they use hints, jokes or unclear words. I need people to say what they mean in plain words, and to give me time to reply.',
        adjustment: 'Clear instructions',
      },
      {
        id: 'routine-change',
        label: 'Routine change',
        paragraph:
          'I rely on routine to feel safe. When plans change without warning, I feel anxious and find it hard to settle again. Knowing what will happen, and when, helps me a lot.',
        adjustment: 'Visual schedule',
      },
      {
        id: 'shutdown',
        label: 'Shutdown',
        paragraph:
          'When too much is happening at once, I can shut down. I may go quiet, stop answering, or need to step away. This is not rudeness. I need time and a quiet place to recover.',
        adjustment: 'Quiet space',
      },
      {
        id: 'understanding-instructions',
        label: 'Understanding instructions',
        paragraph:
          'I find long spoken instructions hard to follow. I can miss steps, or mix up the order. Short steps, one at a time, and written instructions help me get things right.',
        adjustment: 'Chunked tasks',
      },
    ],
    adjustments: [
      'Quiet space',
      'Ear defenders',
      'Visual schedule',
      'Clear instructions',
      'Extra time to reply',
      'Advance warning of changes',
      'Chunked tasks',
    ],
  },
  adhd: {
    label: 'ADHD',
    difficulties: [
      {
        id: 'focus',
        label: 'Focus',
        paragraph:
          'I find it hard to stay focused on one task, especially when it is long or quiet. My mind wanders, and small distractions pull me away. Short tasks and regular breaks help me keep going.',
        adjustment: 'Movement breaks',
      },
      {
        id: 'impulsivity',
        label: 'Impulsivity',
        paragraph:
          'I sometimes act or speak before I have had time to think. I do not mean to interrupt or to be rude. Clear routines and a little extra time help me pause and think first.',
        adjustment: 'Reminder checklist',
      },
      {
        id: 'organisation',
        label: 'Organisation',
        paragraph:
          'I find it hard to organise my work, my time and my things. I can lose track of what I need to do next. A clear checklist, with one step at a time, helps me stay on track.',
        adjustment: 'Visual schedule',
      },
      {
        id: 'time-management',
        label: 'Time management',
        paragraph:
          'I find it hard to judge how long a task will take, and to finish on time. I may start late, or spend too long on one part. A timer and clear deadlines help me pace my work.',
        adjustment: 'Timer',
      },
      {
        id: 'forgetting-instructions',
        label: 'Forgetting instructions',
        paragraph:
          'I often forget spoken instructions soon after I hear them, especially if there are several steps. Written instructions I can look back at help me remember what to do.',
        adjustment: 'Written instructions',
      },
    ],
    adjustments: [
      'Movement breaks',
      'Timer',
      'Chunked tasks',
      'Written instructions',
      'Reminder checklist',
      'Flexible deadlines',
      'Visual schedule',
    ],
  },
  both: {
    label: 'Autism and ADHD',
    difficulties: [],
    adjustments: [],
  },
};

// Combined lists for "both" — built from the two lists above so the
// wording stays identical in every place it appears.
CONDITIONS.both.difficulties = [
  ...CONDITIONS.autism.difficulties,
  ...CONDITIONS.adhd.difficulties,
];
CONDITIONS.both.adjustments = [
  ...new Set([...CONDITIONS.autism.adjustments, ...CONDITIONS.adhd.adjustments]),
];

export const DIARY_HINTS = {
  autism: {
    where: ['Noisy hall', 'Assembly', 'Routine change'],
    what: ['Sensory overload', 'Shutdown', 'Social misunderstanding'],
    helped: ['Ear defenders', 'Quiet space', 'Visual schedule'],
  },
  adhd: {
    where: ['Classroom', 'Homework time', 'Morning routine'],
    what: ['Focus lost', 'Instructions forgotten', 'Got up from seat'],
    helped: ['Timer', 'Chunked task', 'Movement break', 'Reminder checklist'],
  },
  both: {
    where: [
      'Noisy hall',
      'Assembly',
      'Routine change',
      'Classroom',
      'Homework time',
      'Morning routine',
    ],
    what: [
      'Sensory overload',
      'Shutdown',
      'Social misunderstanding',
      'Focus lost',
      'Instructions forgotten',
      'Got up from seat',
    ],
    helped: [
      'Ear defenders',
      'Quiet space',
      'Visual schedule',
      'Timer',
      'Chunked task',
      'Movement break',
      'Reminder checklist',
    ],
  },
};

// ONE teaching example only, clearly labelled as an example.
// The diary itself is blank — the user writes their own real entries.
export const DIARY_EXAMPLE = {
  label: 'EXAMPLE — to teach the format only, not a real entry',
  date: '12 Nov 2026, 10:30 am',
  where: 'Maths class',
  what: 'Noise in class caused a headache and work was left unfinished',
  affected: 'Work was left incomplete',
  helped: 'Ear defenders helped within 10 minutes',
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function asList(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
  return [String(value).trim()].filter(Boolean);
}

// Build a letter from the user's choices.
// Only the difficulties the user ticks appear in the letter.
// Only the adjustments the user selects appear in the letter.
// Empty fields become [Your name] style placeholders — never invented.
export function buildLetter(input = {}) {
  const type = LETTER_TYPES.find((t) => t.id === input.letterType);
  if (!type) throw new Error('Unknown letter type: ' + String(input.letterType));

  const conditionKey = CONDITIONS[input.condition] ? input.condition : 'autism';
  const condition = CONDITIONS[conditionKey];
  const isChild = input.forWho !== 'adult';
  const personName = (input.personName || '').trim();
  const displayName = personName || (isChild ? "[Child's name]" : '[Your name]');
  const senderName = personName || '[Your name]';
  const dateStr = (input.date || '').trim() || '[Date]';
  const schoolName = (input.schoolName || '').trim() || '[School name]';
  const employerName = (input.employerName || '').trim() || '[Employer name]';
  const jobRole = (input.jobRole || '').trim();
  const childAge = (input.childAge || '').trim();

  const selectedDifficulties = (input.difficulties || [])
    .map((id) => condition.difficulties.find((d) => d.id === id))
    .filter(Boolean);

  let selectedAdjustments = asList(input.adjustments);
  if (!selectedAdjustments.length && selectedDifficulties.length) {
    selectedAdjustments = [
      ...new Set(selectedDifficulties.map((d) => d.adjustment)),
    ];
  }

  const firstLetterDate =
    (input.firstLetterDate || '').trim() || '[date of first letter]';
  const legalLine =
    type.id === 'followup'
      ? type.legalLine.replace('{date}', firstLetterDate)
      : type.legalLine;

  // Recipient, greeting and subject, by letter type.
  let recipient;
  let subject;
  if (type.id === 'school') {
    recipient = 'SENCO, ' + schoolName;
    subject = 'Request for SEN support for ' + displayName;
  } else if (type.id === 'workplace') {
    recipient = 'Human Resources / Manager, ' + employerName;
    subject =
      'Request for reasonable adjustments' +
      (jobRole ? ' — ' + jobRole : '');
  } else if (type.id === 'ehcp') {
    recipient = 'SEND Team, [Local Authority name]';
    subject = 'Request for an EHC needs assessment for ' + displayName;
  } else {
    recipient = employerName !== '[Employer name]' && input.employerName
      ? 'Human Resources / Manager, ' + employerName
      : 'SENCO, ' + schoolName;
    subject = 'Follow-up to my letter dated ' + firstLetterDate;
  }

  const lines = [];
  lines.push(senderName);
  lines.push('[Your address]');
  lines.push(dateStr);
  lines.push('');
  lines.push('Dear ' + recipient + ',');
  lines.push('');
  lines.push('Subject: ' + subject);
  lines.push('');
  lines.push(type.intro);
  lines.push('');
  if (isChild && childAge) {
    lines.push(displayName + ' is ' + childAge + ' years old.');
    lines.push('');
  }
  if (type.id === 'workplace' && jobRole) {
    lines.push('My job role is ' + jobRole + '.');
    lines.push('');
  }
  lines.push(legalLine);
  lines.push('');
  if (type.id === 'workplace' && type.note) {
    lines.push(type.note);
    lines.push('');
  }

  // Only ticked difficulties appear.
  if (selectedDifficulties.length) {
    lines.push('The difficulties that affect me are:');
    lines.push('');
    selectedDifficulties.forEach((d) => {
      lines.push(d.paragraph);
      lines.push('');
    });
  } else {
    lines.push(
      '[Add here, in your own words, the difficulties that affect you or your child.]'
    );
    lines.push('');
  }

  // Only selected adjustments appear.
  if (selectedAdjustments.length) {
    lines.push('The adjustments I am asking for are:');
    selectedAdjustments.forEach((a) => lines.push('- ' + a));
    lines.push('');
  }

  if (type.id === 'ehcp') {
    lines.push('What the school has already tried:');
    const tried = asList(input.triedAtSchool);
    if (tried.length) {
      tried.forEach((t) => lines.push('- ' + t));
    } else {
      lines.push(
        '[Add here what the school has already tried — for example, extra help in class, a visual timetable, or small-group support.]'
      );
    }
    lines.push('');
    lines.push(
      'I am asking the Local Authority to carry out an EHC needs assessment. I understand the Local Authority must decide within 6 weeks whether to carry out an assessment.'
    );
    lines.push('');
  }

  if (type.id === 'school') {
    lines.push(
      'I am asking the school to put SEN support in place now, while we wait for assessment, and to meet with me to agree that support and a date to review it.'
    );
    lines.push('');
  }

  if (type.id === 'workplace') {
    lines.push(
      'I am asking for the reasonable adjustments listed above, and I would like to discuss them with you and agree a date to review them.'
    );
    lines.push('');
  }

  if (type.id === 'followup') {
    if ((input.firstReply || '').trim()) {
      lines.push('Your reply said: ' + (input.firstReply || '').trim());
      lines.push('');
    }
    lines.push(
      'Please send me the reasons for your decision in writing, and tell me the next step.'
    );
    lines.push('');
    if (input.employerName) {
      lines.push(
        'If I do not hear from you, my next step will be to raise this with HR, and then through the grievance process.'
      );
    } else {
      lines.push(
        'If I do not hear from you, my next step will be to raise this with the SENCO, then the Headteacher, then the Governors.'
      );
    }
    lines.push('');
  }

  if ((input.extraPoint || '').trim()) {
    lines.push((input.extraPoint || '').trim());
    lines.push('');
  }

  lines.push(type.closing);
  lines.push('');
  lines.push('Yours sincerely,');
  lines.push(senderName);
  if (isChild && personName) {
    lines.push('(Parent / carer of ' + displayName + ')');
  }

  const bodyText = lines.join('\n');

  // HTML version: same text, escaped, paragraphs and lists kept.
  const htmlParts = [];
  htmlParts.push('<p>' + escapeHtml(senderName) + '<br>' + escapeHtml('[Your address]') + '<br>' + escapeHtml(dateStr) + '</p>');
  htmlParts.push('<p>Dear ' + escapeHtml(recipient) + ',</p>');
  htmlParts.push('<p><strong>Subject: ' + escapeHtml(subject) + '</strong></p>');
  htmlParts.push('<p>' + escapeHtml(type.intro) + '</p>');
  if (isChild && childAge) {
    htmlParts.push('<p>' + escapeHtml(displayName + ' is ' + childAge + ' years old.') + '</p>');
  }
  if (type.id === 'workplace' && jobRole) {
    htmlParts.push('<p>' + escapeHtml('My job role is ' + jobRole + '.') + '</p>');
  }
  htmlParts.push('<p>' + escapeHtml(legalLine) + '</p>');
  if (type.id === 'workplace' && type.note) {
    htmlParts.push('<p>' + escapeHtml(type.note) + '</p>');
  }
  if (selectedDifficulties.length) {
    htmlParts.push('<p>The difficulties that affect me are:</p>');
    selectedDifficulties.forEach((d) => {
      htmlParts.push('<p>' + escapeHtml(d.paragraph) + '</p>');
    });
  } else {
    htmlParts.push('<p>[Add here, in your own words, the difficulties that affect you or your child.]</p>');
  }
  if (selectedAdjustments.length) {
    htmlParts.push('<p>The adjustments I am asking for are:</p>');
    htmlParts.push(
      '<ul>' +
        selectedAdjustments.map((a) => '<li>' + escapeHtml(a) + '</li>').join('') +
        '</ul>'
    );
  }
  if (type.id === 'ehcp') {
    htmlParts.push('<p>What the school has already tried:</p>');
    const tried = asList(input.triedAtSchool);
    if (tried.length) {
      htmlParts.push(
        '<ul>' + tried.map((t) => '<li>' + escapeHtml(t) + '</li>').join('') + '</ul>'
      );
    } else {
      htmlParts.push(
        '<p>[Add here what the school has already tried — for example, extra help in class, a visual timetable, or small-group support.]</p>'
      );
    }
    htmlParts.push(
      '<p>I am asking the Local Authority to carry out an EHC needs assessment. I understand the Local Authority must decide within 6 weeks whether to carry out an assessment.</p>'
    );
  }
  if (type.id === 'school') {
    htmlParts.push(
      '<p>I am asking the school to put SEN support in place now, while we wait for assessment, and to meet with me to agree that support and a date to review it.</p>'
    );
  }
  if (type.id === 'workplace') {
    htmlParts.push(
      '<p>I am asking for the reasonable adjustments listed above, and I would like to discuss them with you and agree a date to review them.</p>'
    );
  }
  if (type.id === 'followup') {
    if ((input.firstReply || '').trim()) {
      htmlParts.push('<p>' + escapeHtml('Your reply said: ' + (input.firstReply || '').trim()) + '</p>');
    }
    htmlParts.push('<p>Please send me the reasons for your decision in writing, and tell me the next step.</p>');
    if (input.employerName) {
      htmlParts.push('<p>If I do not hear from you, my next step will be to raise this with HR, and then through the grievance process.</p>');
    } else {
      htmlParts.push('<p>If I do not hear from you, my next step will be to raise this with the SENCO, then the Headteacher, then the Governors.</p>');
    }
  }
  if ((input.extraPoint || '').trim()) {
    htmlParts.push('<p>' + escapeHtml((input.extraPoint || '').trim()) + '</p>');
  }
  htmlParts.push('<p>' + escapeHtml(type.closing) + '</p>');
  htmlParts.push(
    '<p>Yours sincerely,<br>' +
      escapeHtml(senderName) +
      (isChild && personName ? '<br>(Parent / carer of ' + escapeHtml(displayName) + ')' : '') +
      '</p>'
  );

  return {
    title: type.title,
    subject,
    bodyText,
    bodyHtml: htmlParts.join('\n'),
  };
}

export const MEETING_SCRIPT = {
  title: 'School Meeting Script',
  intro:
    'Use this script to prepare for a meeting with the school. Read it before you go, and take notes during the meeting.',
  before: [
    'Write down the 2 or 3 changes you want most, in order.',
    'Take your diary notes, if you have any, and any letters you have sent.',
    'Take a pen and paper, or ask if you can take notes on your phone.',
    'Plan who is coming with you, if anyone. You can ask a friend or family member to come for support.',
  ],
  firstTwoMinutes:
    'Thank you for meeting me. I am here because my child needs support now, while we wait for assessment. I have written down the changes that would help most, and I would like us to agree them today and set a date to review them.',
  adjustmentsToAsk: [
    'A quiet space my child can use when things get too much.',
    'A visual schedule, so my child knows what will happen each day.',
    'Clear instructions, one step at a time, in writing where possible.',
  ],
  review: 'Ask for a review in 4 to 6 weeks. Say: "Can we meet again in 4 to 6 weeks to check how this is working?" Write the date down before you leave.',
  readyReplies: {
    noDiagnosis:
      '"I understand there is no diagnosis yet. Support should be based on need, not a diagnosis, so can we agree support now and review it?"',
    noResources:
      '"I understand resources are tight. Can we start with the smallest change that would help most, and review it in 4 to 6 weeks?"',
    justWait:
      '"Waiting is hard for my child. What support can the school put in place now, while we wait?"',
  },
  afterMeeting: {
    title: 'After the meeting — follow-up email template',
    template:
      'Subject: Notes from our meeting on [date]\n\nDear [SENCO name],\n\nThank you for meeting me on [date]. I am writing to confirm what we agreed:\n\n- [Agreed change 1]\n- [Agreed change 2]\n- We will review this on [review date].\n\nPlease let me know if I have missed anything.\n\nThank you,\n[Your name]',
  },
};

export const ACCESS_TO_WORK = {
  title: 'Access to Work Helper',
  intro:
    'Access to Work is a government scheme that can help with the extra costs of working when you have a disability or health condition. This helper is not an application. It helps you prepare what you want to say, in plain English, before you contact Access to Work.',
  questions: [
    {
      question: 'What is your job?',
      guidance:
        'Write your job title and, in one or two lines, what you do each day. Keep it simple.',
    },
    {
      question: 'What difficulties do you have at work?',
      guidance:
        'Pick the difficulties that apply to you. Use your own words. Give one short example for each, if you can.',
    },
    {
      question: 'What helps you at work?',
      guidance:
        'Write down the changes that help, or that you think would help — for example, a quiet space, written instructions, a timer, or regular breaks.',
    },
    {
      question: 'What are your working hours?',
      guidance:
        'Write your usual hours and days. Note if some times of day are harder than others.',
    },
    {
      question: 'How do you travel to work?',
      guidance:
        'Write how you travel, and what is hard about it — for example, busy trains, noise, or changes to the route.',
    },
  ],
  note: 'This helper does not submit anything for you, and it does not decide whether you can get support. It only helps you prepare. This is general information, not legal or medical advice.',
};

export const ASSESSMENT_CHECKLIST = {
  title: 'Assessment Prep Checklist',
  intro:
    'Take this checklist to the assessment. Tick each item as you pack it. If you do not have an item, leave it blank — do not worry.',
  items: [
    { label: 'School reports', detail: 'The most recent school reports you have.' },
    { label: 'Baby book (red book)', detail: 'Your child’s red book, if you still have it.' },
    { label: 'Old reports', detail: 'Any older school or nursery reports.' },
    { label: '5 to 6 examples', detail: 'Short, dated examples of difficulties at home or at school.' },
    { label: 'Comfort items', detail: 'Anything that helps your child settle, such as ear defenders or a favourite toy.' },
    { label: 'ID', detail: 'Photo ID for you, and ID for your child if asked for.' },
    { label: 'Referral letter', detail: 'The GP or school referral letter, if you have one.' },
  ],
};

export const TIMELINE_PROMPTS = [
  {
    stage: 'Pregnancy and birth',
    prompt: 'Write a few lines about the pregnancy and birth — anything you remember, in your own words.',
  },
  {
    stage: 'First words',
    prompt: 'When did your child say their first words? Was speech early, late, or different in some way?',
  },
  {
    stage: 'Nursery',
    prompt: 'How did nursery go? Note anything the nursery said, and how your child settled.',
  },
  {
    stage: 'School',
    prompt: 'How has school gone, year by year? Note any support the school has given.',
  },
  {
    stage: 'Routines',
    prompt: 'What routines matter to your child? What happens when a routine changes?',
  },
  {
    stage: 'Friendships',
    prompt: 'How does your child get on with other children? Note play, friendships and social time.',
  },
];

export const DOCUMENTS_CHECKLIST = [
  { label: 'School reports', detail: 'The most recent school reports.' },
  { label: 'Nursery reports', detail: 'Nursery reports, if you have them.' },
  { label: 'GP referral letter', detail: 'The referral letter for the assessment.' },
  { label: 'Evidence diary', detail: 'Your diary notes, if you keep one.' },
  { label: 'Meeting notes', detail: 'Notes and letters from meetings with the school.' },
];
