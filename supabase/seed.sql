-- Admin Panel — seed data for WaitSupport (run AFTER schema.sql)
-- Homepage + 8 foundational pages + 2 tool pages (Support Letter Pack,
-- Evidence Pack Builder) + 5 blog posts (slugs/titles/excerpts mirror
-- lib/blogs.js). Fixed UUIDs so references work.
--
-- NOTE: admin_users is NOT seeded here — no real passwords are ever stored
-- in this file. The first admin is created via the DEPLOY.md flow
-- (Supabase Dashboard Add User + admin_users row, or the bootstrap login).

-- ---------- 8 foundational pages (Homepage + 7) ----------
insert into pages (id, slug, type, title, language_code, meta_title, meta_description, canonical_url, status, publish_date) values
('00000000-0000-0000-0000-000000000001', '', 'foundational', 'WaitSupport — Support First', 'en-US', 'WaitSupport — Support First | Support Letters While You Wait for an Autism or ADHD Assessment', 'Waiting for an NHS autism or ADHD assessment? You do not need to wait for support. One free School SENCO letter, plus a £19 one-time pack with workplace, EHCP and follow-up letters and an Evidence Diary.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000002', 'about-us', 'foundational', 'About Us', 'en-US', 'About Us — WaitSupport', 'About WaitSupport — why we built support letters for people waiting for an autism or ADHD assessment.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000003', 'contact-us', 'foundational', 'Contact Us', 'en-US', 'Contact Us — WaitSupport', 'Contact WaitSupport.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000004', 'privacy-policy', 'foundational', 'Privacy Policy', 'en-US', 'Privacy Policy — WaitSupport', 'How WaitSupport uses your data.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000005', 'terms-and-conditions', 'foundational', 'Terms & Conditions', 'en-US', 'Terms & Conditions — WaitSupport', 'Rules for using WaitSupport.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000006', 'disclaimer', 'foundational', 'Disclaimer', 'en-US', 'Disclaimer — WaitSupport', 'Disclaimer for WaitSupport.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000007', 'cookie-policy', 'foundational', 'Cookie Policy', 'en-US', 'Cookie Policy — WaitSupport', 'How WaitSupport uses cookies.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000008', 'faqs', 'foundational', 'FAQs', 'en-US', 'FAQs — WaitSupport', 'Frequently asked questions about WaitSupport.', '', 'published', '2026-12-05')
on conflict (id) do nothing;

-- ---------- tool pages ----------
insert into pages (id, slug, type, title, language_code, meta_title, meta_description, canonical_url, status, publish_date) values
('00000000-0000-0000-0000-000000000009', 'pack', 'tool', 'Support Letter Pack', 'en-US', 'Support Letter Pack (£19) — WaitSupport', 'One-time £19 pack: Workplace letter, EHCP section 36 request, Access to Work helper, follow-up letter, Evidence Diary, School Meeting Script and Assessment Prep Checklist.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000010', 'evidence-pack-builder', 'tool', 'Evidence Pack Builder', 'en-US', 'Evidence Pack Builder — WaitSupport', 'Build your evidence pack: a blank Evidence Diary with five columns, Developmental Timeline prompts and a Documents Checklist — ready for school meetings and your assessment.', '', 'published', '2026-12-05')
on conflict (id) do nothing;

-- ---------- blogs (mirror lib/blogs.js) ----------
insert into pages (id, slug, type, title, language_code, meta_title, meta_description, canonical_url, status, publish_date) values
('00000000-0000-0000-0000-000000000011', 'sen-support-without-diagnosis', 'blog', 'SEN Support Without a Diagnosis', 'en-US', 'SEN Support Without a Diagnosis — WaitSupport', 'Your child does not need a diagnosis to get support at school. Support should be based on need. Here is what that means, and what to ask for.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000012', 'how-to-request-ehcp-assessment', 'blog', 'How to Request an EHC Needs Assessment', 'en-US', 'How to Request an EHC Needs Assessment — WaitSupport', 'An EHC needs assessment is the first step towards an EHCP. You can ask for one yourself. Here is the section 36 test, the 6-week decision, and the 20-week process.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000013', 'workplace-reasonable-adjustments', 'blog', 'Reasonable Adjustments at Work', 'en-US', 'Reasonable Adjustments at Work — WaitSupport', 'Small changes at work can make a big difference while you wait for assessment. Here is what reasonable adjustments are, and how to ask for them.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000014', 'what-to-do-if-school-says-no', 'blog', 'What to Do If the School Says No', 'en-US', 'What to Do If the School Says No — WaitSupport', 'A no from a school is not the end of the road. Here is the step-by-step path: follow up in writing, SENCO to Headteacher to Governors, and then outside help.', '', 'published', '2026-12-05'),
('00000000-0000-0000-0000-000000000015', 'how-to-keep-an-evidence-diary', 'blog', 'How to Keep an Evidence Diary', 'en-US', 'How to Keep an Evidence Diary — WaitSupport', 'A short daily note can show a pattern that a single meeting cannot. Here are the five columns, one example, and what schools and clinicians accept a diary as.', '', 'published', '2026-12-05')
on conflict (id) do nothing;

-- ---------- sections ----------
insert into sections (id, page_id, title, sort_order) values
('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'Hero Section', 0),
('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'How It Works', 1),
('10000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', 'Hero Section', 0),
('10000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000002', 'About WaitSupport', 1),
('10000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000003', 'Hero Section', 0),
('10000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000004', 'Hero Section', 0),
('10000000-0000-0000-0000-000000000007', '00000000-0000-0000-0000-000000000005', 'Hero Section', 0),
('10000000-0000-0000-0000-000000000008', '00000000-0000-0000-0000-000000000006', 'Hero Section', 0),
('10000000-0000-0000-0000-000000000009', '00000000-0000-0000-0000-000000000006', 'Disclaimer Text', 1),
('10000000-0000-0000-0000-000000000010', '00000000-0000-0000-0000-000000000007', 'Hero Section', 0),
('10000000-0000-0000-0000-000000000011', '00000000-0000-0000-0000-000000000008', 'FAQ Section', 0),
('10000000-0000-0000-0000-000000000012', '00000000-0000-0000-0000-000000000009', 'Hero Section', 0),
('10000000-0000-0000-0000-000000000013', '00000000-0000-0000-0000-000000000009', 'What''s Inside', 1),
('10000000-0000-0000-0000-000000000014', '00000000-0000-0000-0000-000000000010', 'Hero Section', 0),
('10000000-0000-0000-0000-000000000015', '00000000-0000-0000-0000-000000000010', 'What You Build', 1),
('10000000-0000-0000-0000-000000000016', '00000000-0000-0000-0000-000000000011', 'Blog Content', 0),
('10000000-0000-0000-0000-000000000017', '00000000-0000-0000-0000-000000000012', 'Blog Content', 0),
('10000000-0000-0000-0000-000000000018', '00000000-0000-0000-0000-000000000013', 'Blog Content', 0),
('10000000-0000-0000-0000-000000000019', '00000000-0000-0000-0000-000000000014', 'Blog Content', 0),
('10000000-0000-0000-0000-000000000020', '00000000-0000-0000-0000-000000000015', 'Blog Content', 0)
on conflict (id) do nothing;

-- ---------- variables ----------
insert into variables (id, section_id, name, value_html, sort_order) values
('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'hero_heading', '<h1>Support First</h1>', 0),
('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'hero_subtext', '<p>Waiting for an NHS autism or ADHD assessment? You do not need to wait for support. Get one free School SENCO letter, or the full support letter pack for a one-time £19.</p>', 1),
('20000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000002', 'how_step1_title', '<h2>1. Pick your letter</h2>', 0),
('20000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000002', 'how_step1_text', '<p>Choose the School SENCO letter (free), the full support letter pack, or the Evidence Pack Builder.</p>', 1),
('20000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000002', 'how_step2_title', '<h2>2. Answer a few plain questions</h2>', 2),
('20000000-0000-0000-0000-000000000006', '10000000-0000-0000-0000-000000000002', 'how_step2_text', '<p>No jargon, no long forms — just what is hard, and what helps.</p>', 3),
('20000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000002', 'how_step3_title', '<h2>3. Get your letter by email</h2>', 4),
('20000000-0000-0000-0000-000000000008', '10000000-0000-0000-0000-000000000002', 'how_step3_text', '<p>A plain-English letter, ready to send. The wording is fixed — you only fill in your own details.</p>', 5),
('20000000-0000-0000-0000-000000000009', '10000000-0000-0000-0000-000000000003', 'hero_heading', '<h1>About Us</h1>', 0),
('20000000-0000-0000-0000-000000000010', '10000000-0000-0000-0000-000000000004', 'about_body', '<p>WaitSupport exists for one reason: people waiting for an NHS autism or ADHD assessment should not have to wait for support. Support is based on need, not a diagnosis — so we help you ask for it now, in plain English.</p>', 0),
('20000000-0000-0000-0000-000000000011', '10000000-0000-0000-0000-000000000005', 'hero_heading', '<h1>Contact Us</h1>', 0),
('20000000-0000-0000-0000-000000000012', '10000000-0000-0000-0000-000000000006', 'hero_heading', '<h1>Privacy Policy</h1>', 0),
('20000000-0000-0000-0000-000000000013', '10000000-0000-0000-0000-000000000007', 'hero_heading', '<h1>Terms &amp; Conditions</h1>', 0),
('20000000-0000-0000-0000-000000000014', '10000000-0000-0000-0000-000000000008', 'hero_heading', '<h1>Disclaimer</h1>', 0),
('20000000-0000-0000-0000-000000000015', '10000000-0000-0000-0000-000000000009', 'disclaimer_body', '<p>This is general information, not legal or medical advice. WaitSupport letters help you ask for support — they do not guarantee support, and they are not a diagnosis.</p>', 0),
('20000000-0000-0000-0000-000000000016', '10000000-0000-0000-0000-000000000010', 'hero_heading', '<h1>Cookie Policy</h1>', 0),
('20000000-0000-0000-0000-000000000017', '10000000-0000-0000-0000-000000000011', 'faq_q1', '<h2>Do I need a diagnosis to get support?</h2>', 0),
('20000000-0000-0000-0000-000000000018', '10000000-0000-0000-0000-000000000011', 'faq_a1', '<p>No. Support should be based on need, not a diagnosis. That is the rule under the SEND Code of Practice — and it is why our letters work while you wait.</p>', 1),
('20000000-0000-0000-0000-000000000019', '10000000-0000-0000-0000-000000000011', 'faq_q2', '<h2>What does the free letter do?</h2>', 2),
('20000000-0000-0000-0000-000000000020', '10000000-0000-0000-0000-000000000011', 'faq_a2', '<p>The free School SENCO letter asks your child’s school for SEN support now, while you wait for an assessment. It asks for a meeting and a review date.</p>', 3),
('20000000-0000-0000-0000-000000000021', '10000000-0000-0000-0000-000000000012', 'hero_heading', '<h1>The Support Letter Pack</h1>', 0),
('20000000-0000-0000-0000-000000000022', '10000000-0000-0000-0000-000000000012', 'hero_subtext', '<p>One payment of £19. Seven tools to help you ask for support while you wait for an autism or ADHD assessment.</p>', 1),
('20000000-0000-0000-0000-000000000023', '10000000-0000-0000-0000-000000000013', 'pack_contents', '<h2>What is in the pack</h2><ul><li>Workplace Reasonable Adjustments Letter</li><li>EHCP Section 36 Request Letter</li><li>Access to Work Helper</li><li>Follow-up / Escalation Letter</li><li>Evidence Diary</li><li>School Meeting Script</li><li>Assessment Prep Checklist, Developmental Timeline and Documents Checklist</li></ul><p>The School SENCO letter is free — it is not part of the paid pack.</p>', 0),
('20000000-0000-0000-0000-000000000024', '10000000-0000-0000-0000-000000000014', 'hero_heading', '<h1>Evidence Pack Builder</h1>', 0),
('20000000-0000-0000-0000-000000000025', '10000000-0000-0000-0000-000000000014', 'hero_subtext', '<p>Build your evidence pack step by step: your diary, your timeline, and your documents checklist — everything to take to a meeting or an assessment.</p>', 1),
('20000000-0000-0000-0000-000000000026', '10000000-0000-0000-0000-000000000015', 'builder_contents', '<h2>What you build</h2><ul><li>Evidence Diary — a blank diary you fill in yourself, with five columns: When, Where, What happened, What it affected, What helped.</li><li>Developmental Timeline — prompts from pregnancy and birth through nursery and school.</li><li>Documents Checklist — reports, referral letter, diary and meeting notes.</li></ul><p>Your diary starts blank. One labelled example shows the format — nothing is pre-filled.</p>', 0),
('20000000-0000-0000-0000-000000000027', '10000000-0000-0000-0000-000000000016', 'blog_content', '<h2>Support is based on need</h2><p>Many parents wait a long time for an autism or ADHD assessment. The wait can be months, or years. That does not mean your child should wait for support.</p><p>Under the SEND Code of Practice and the Children and Families Act 2014, SEN support should be provided based on need, not a diagnosis. In plain English: if your child needs help, the school should help now.</p><p>This is general information, not legal or medical advice.</p>', 0),
('20000000-0000-0000-0000-000000000028', '10000000-0000-0000-0000-000000000017', 'blog_content', '<h2>What is an EHC needs assessment?</h2><p>An EHC needs assessment is a detailed look at what a child or young person needs. It is carried out by the Local Authority. If the assessment shows that an Education, Health and Care Plan, or EHCP, is needed, the Local Authority will write one.</p><p>An EHCP is a legal document. It sets out the support a child must get. It is for children who need more support than a school can give on its own through SEN Support.</p><p>This is general information, not legal or medical advice.</p>', 0),
('20000000-0000-0000-0000-000000000029', '10000000-0000-0000-0000-000000000018', 'blog_content', '<h2>What are reasonable adjustments?</h2><p>Reasonable adjustments are small changes at work that help you do your job. They remove or reduce a disadvantage you face because of a disability or health condition.</p><p>They can be simple. Written instructions, instead of spoken ones only. A quieter place to work. A timer, or a checklist. Regular breaks. A clear start to the day, with the tasks written down. Flexible deadlines, where the work allows it.</p><p>This is general information, not legal or medical advice.</p>', 0),
('20000000-0000-0000-0000-000000000030', '10000000-0000-0000-0000-000000000019', 'blog_content', '<h2>First, get the no in writing</h2><p>If a school says no to support, ask for the reasons in writing. A spoken no is easy to forget, and hard to challenge. A written no gives you something clear to work from.</p><p>Send a short follow-up letter or email. Say what you asked for, when you asked, and what was said. Then ask for the reasons for the decision in writing, and ask what the next step is.</p><p>This is general information, not legal or medical advice.</p>', 0),
('20000000-0000-0000-0000-000000000031', '10000000-0000-0000-0000-000000000020', 'blog_content', '<h2>Why keep a diary?</h2><p>When you wait for an autism or ADHD assessment, a lot happens that is easy to forget. A hard morning. A good day with a clear routine. A lesson that went well because of a small change.</p><p>A diary keeps a record of those moments. One line a day is enough. Over weeks, a pattern appears. That pattern helps a school see what is hard, and what helps. It also helps at an assessment, where you will be asked for examples.</p><p>This is general information, not legal or medical advice.</p>', 0)
on conflict (id) do nothing;

-- ---------- languages (predefined list; v4.5: default is English (US), English (UK) is a separate disabled-by-default option) ----------
insert into languages (code, full_code, name, og_locale, is_default, enabled, is_custom, sort_order) values
('en', 'en-US', 'English (US)', 'en_US', true, true, false, 0),
('en-gb', 'en-GB', 'English (UK)', 'en_GB', false, false, false, 1),
('es', 'es-ES', 'Spanish', 'es_ES', false, true, false, 2),
('fr', 'fr-FR', 'French', 'fr_FR', false, false, false, 3),
('de', 'de-DE', 'German', 'de_DE', false, false, false, 4),
('pt', 'pt-PT', 'Portuguese', 'pt_PT', false, false, false, 5),
('it', 'it-IT', 'Italian', 'it_IT', false, false, false, 6),
('nl', 'nl-NL', 'Dutch', 'nl_NL', false, false, false, 7),
('no', 'no-NO', 'Norwegian', 'no_NO', false, false, false, 8),
('ur', 'ur-PK', 'Urdu', 'ur_PK', false, false, false, 9),
('ar', 'ar-SA', 'Arabic', 'ar_SA', false, false, false, 10),
('hi', 'hi-IN', 'Hindi', 'hi_IN', false, false, false, 11),
('tr', 'tr-TR', 'Turkish', 'tr_TR', false, false, false, 12)
on conflict (code) do nothing;

-- ---------- translation groups: every existing page starts as its own group ----------
update pages set translation_group_id = id where translation_group_id is null;
