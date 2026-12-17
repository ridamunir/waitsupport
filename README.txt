================================================================
WAITSUPPORT — README.txt (v1.0, 5 December 2026)
================================================================
Ye zip WaitSupport ki poori website hai — ready to deploy.
Brand: WaitSupport. Tagline: "Support First".
Domain: waitsupport.co.uk — ABHI KHAREEDA NAHI GAYA.
Price: £19 one-time pack (GBP 19–29 range mein se launch price).

Is zip mein kya hai:
- Support Letter Generator (homepage): 4 letters — School SENCO
  (FREE), Workplace, EHCP Section 36, Follow-up / Escalation.
  Letters template se bante hain, browser mein, AI se nahi.
- Evidence Pack Builder: Evidence Diary (khali template, user
  khud likhta hai), Developmental Timeline, Documents Checklist,
  School Meeting Script, Assessment Prep Checklist, Access to
  Work Helper.
- Pack page (£19, teaser only — full letter text nahi dikhta),
  Blogs page + 5 guide posts, aur 8 foundational pages:
  About Us, Contact Us, Privacy Policy, Terms and Conditions,
  Disclaimer, Cookie Policy, FAQs.
- Admin Panel (/admin): Pages, Blogs, Users, Languages.
  Content panel se badalta hai, code se nahi.

Ye build test ho chuka hai: npm run build pass hua, aur 18
routes live test kiye gaye — sab 200 (homepage, /pack,
/evidence-pack-builder, /blog + 5 posts, 8 foundational pages,
/admin/login, /admin). Koi live account connect nahi hai.

================================================================
1. PEHLE KYA CHAHIYE (deploy se pehle)
================================================================
1. GitHub account (free) — code yahan upload hoga.
2. Vercel account (free) — website yahan chalegi.
3. Supabase account (free) — sirf Admin Panel ke content
   (pages, blogs, users) ke liye. Letters aur diary ka data
   Supabase mein NAHI jata — letter user ke browser mein banta
   hai, aur kuch store nahi hota. Ye GDPR ke liye behtar hai.
4. Domain ABHI NAHI chahiye. Pehle Vercel URL se deploy karein.
   Domain waitsupport.co.uk baad mein khareed kar attach hoga.

================================================================
2. SUPABASE — KYA HAI AUR KAISE SETUP KAREIN
================================================================
Supabase is project ki database hai — sirf Admin Panel ke liye:
- Pages aur Blogs ka content (titles, text, sections)
- Admin Users (kaun login kar sakta hai)
- Languages (English US default, English UK alag option)

Supabase project banayein:
1. supabase.com kholein -> New project -> naam dein (jaise
   "waitsupport") -> password set karein (ye password kahin
   likh lein, ye Vercel variable NAHI hai) -> Create.
2. Project khulne ke baad left side se "SQL Editor" kholein
   -> "New query" par click karein.

SQL KIS ORDER MEIN CHALANA HAI (order zaroori hai):
1. PEHLE: supabase/schema.sql — ye 5 tables banata hai:
   pages, sections, variables, languages, admin_users.
   Poori file copy karke SQL Editor mein paste karein -> Run.
2. PHIR: supabase/seed.sql — ye WaitSupport ka shuru ka content
   dalta hai (15 pages, blogs, languages). Paste karein -> Run.
3. SIRF AGAR ERROR AYE: supabase/fix-permissions.sql
   Ye SIRF tab chalana hai jab Admin Panel mein ye error dikhe:
   "permission denied for table pages"
   Is ka matlab hai Postgres ne table par access nahi diya.
   Ye file ek dafa chalane se theek ho jata hai, aur dobara
   chalana bhi safe hai. Error na aye to ye file NA chalalein.
   (Agar aap v4.4 ya us se purani version se upgrade kar rahe
   hain to supabase/migrate-en-variants.sql bhi chalalein —
   fresh install par is ki zaroorat nahi.)

================================================================
3. ENVIRONMENT VARIABLES — HAR EK KYA HAI
================================================================
Ye Vercel Dashboard -> apna project -> Settings ->
Environment Variables mein dalne hain. Koi bhi variable
kisi se share NA karein, aur .env.local file kabhi GitHub
par upload NA karein.

a) NEXT_PUBLIC_SITE_URL
   Kya hai: Aapki website ka asal live URL.
   Kahan se milega: Vercel deploy ke baad jo URL milega, jaise
   https://waitsupport.vercel.app — WOHI likhein.
   Kya NA likhein: waitsupport.co.uk NA likhein — domain abhi
   khareeda nahi gaya. Domain khareedne AUR Vercel se attach
   karne ke baad hi isay https://waitsupport.co.uk par badlein.
   Galat hone par kya hoga: links aur sitemap galat URL par
   banenge, aur Google galat URL index karega.

b) NEXT_PUBLIC_SUPABASE_URL
   Kya hai: Aapke Supabase project ka address.
   Kahan se milega: Supabase Dashboard -> Settings -> API ->
   "Project URL" (https://xxxx.supabase.co jaisa hoga).
   Galat hone par kya hoga: Admin Panel database se connect
   nahi hoga, Dashboard par "DB Connected" ki jagah error dikhega.

c) NEXT_PUBLIC_SUPABASE_ANON_KEY
   Kya hai: Supabase ki "anon public" key — ye public key hai,
   website ke browser mein use hoti hai.
   Kahan se milega: Supabase Dashboard -> Settings -> API ->
   "anon public" key.
   Galat hone par kya hoga: Public pages to khul jayenge, lekin
   Admin Panel login aur data load nahi hoga.

d) SUPABASE_SERVICE_ROLE_KEY  —  SAB SE ZAROORI, SAB SE KHATARNAK
   Kya hai: Supabase ki "service_role" key — ye SECRET key hai,
   sirf server (Vercel) par use hoti hai, browser mein kabhi
   nahi aati. Is se admin ka kaam hota hai (users banana,
   pages save karna, database check).
   Kahan se milega: Supabase Dashboard -> Settings -> API ->
   "service_role" key (anon key ke neeche hoti hai).
   *** KABHI BHI is ki jagah anon key NA dalen ***
   Dono keys dekhne mein ek jaisi JWT hoti hain — lambi string,
   3 hisse, dot se judi hui. Lekin kaam bilkul alag hai.
   Agar aap ne service_role ki jagah anon key daal di to:
   - Admin login nahi hoga (ya login hokar bhi kaam nahi karega)
   - Dashboard par "permission denied for table pages" jaisi
     errors aayengi
   - Pages/Blogs save nahi honge
   Theek karna: Vercel mein sahi service_role key dalen aur
   redeploy karein. Key ko kabhi chat, email ya GitHub mein
   paste NA karein.

e) ADMIN_PASSWORD (OPTIONAL — sirf pehla admin banane ke liye)
   Kya hai: Sirf tab chahiye jab admin_users table khali ho
   (matlab abhi koi admin nahi bana). Is se pehla admin
   banaya jata hai.
   Pehla admin banne ke BAAD: ADMIN_PASSWORD ko Vercel se
   DELETE kar dein aur redeploy karein. Delete karne se aap
   lock nahi honge — aapka admin Gmail + password se login
   karta hai. Password Vercel mein rakhna risk hai, is liye
   kaam hone ke baad hata dein.

================================================================
4. DEPLOY KAISE KAREIN (GitHub + Vercel)
================================================================
1. GitHub par naya repository banayein (naam: waitsupport).
2. Is zip ki saari files us repository mein upload kar dein.
3. Vercel kholein -> Add New -> Project -> GitHub se wohi
   repository chunein -> Import.
4. Import karte waqt Environment Variables wala hissa aayega —
   upar wale 4 variables (a–d) wahan daal dein. ADMIN_PASSWORD
   sirf tab dalen jab pehla admin banana ho.
5. Deploy par click karein. 2–3 minute lagenge. Deploy
   "Ready" hone ke baad aapko Vercel URL milega — wahi
   NEXT_PUBLIC_SITE_URL mein daalna hai (agar pehle se nahi
   dala to daal kar dobara deploy karein).
6. Supabase ka SQL (Section 2) deploy se pehle ya baad mein
   kabhi bhi chala sakte hain — order wahi rahe: schema, phir
   seed, phir fix-permissions sirf error aane par.

================================================================
5. ADMIN PANEL KAISE KAAM KARTA HAI
================================================================
Admin URL: aapki site ka URL + /admin/login
Login: Gmail (email) + password se hota hai. Ek hi password
sab ke liye nahi hota — har user ka apna account hota hai.
Pehla admin: ADMIN_PASSWORD se banaya jata hai (Section 3e),
us ke baad Users section se naye users banayein.

Panel mein kya hai:
- Dashboard: "DB Connected" dikhta hai — ye pages ki ASAL
  query se aata hai, sirf env vars check nahi hoti. Agar red
  error dikhe to asal error wahi likha hoga — Section 3 dekhein.
- Pages: saare pages ki list. Page kholein to sections dikhte
  hain. Har section mein Variable Name + editor hota hai.
  Text badlein, Save karein — website par foran badal jayega,
  redeploy NAHI chahiye.
- Blogs: guide posts likhein / edit karein. Naya blog "New Blog"
  se banta hai.
- Users: Add New User, Edit email, Change Password, Delete.
  Apna account ya aakhri Admin delete nahi kar sakte — panel
  khud rok deta hai. Roles: Admin aur Editor.
- Settings > Languages: default English US hai (en-US, bina
  prefix ke). English UK (en-GB) alag option hai, /en-gb/ par.
  "Make default" se dono ko swap kar sakte hain.

Kya redeploy ke baghair badalta hai:
- Pages, Blogs, sections ka text — YES, foran badalta hai.
Kya redeploy chahiye:
- Design, layout, colours, naya tool ya naya page type — ye
  code mein hota hai, panel se nahi badalta. Is ke liye nayi
  zip (GitHub replace + Vercel redeploy) chahiye. 1–2 files
  badli hon to sirf wohi file replace kar dein, 3–4 ya zyada
  hon to poori zip replace karna safe hai.

================================================================
6. ABHI LIVE NAHI HAI (ye sab baad mein hoga)
================================================================
- Stripe checkout: sirf placeholder hai. £19 pack abhi khareeda
  NAHI ja sakta. Stripe account aur keys baad mein lagenge.
  Stripe fee ka hisab: UK mein takreeban 1.5% + 20p per payment.
  £19 par fee takreeban 49p, net takreeban £18.51.
- Email (MailerLite / Brevo): connect NAHI hai. Day 0 / Day 3 /
  Day 7 wali emails ka text site aur DEPLOY.md mein likha hai,
  lekin automation abhi live nahi hai.
- Domain waitsupport.co.uk: khareeda NAHI gaya. Jab khareedein
  to Porkbun se khareedein, phir Vercel -> Settings -> Domains
  mein attach karein, aur NEXT_PUBLIC_SITE_URL badal dein.
- Final UK legal review: letter wording ka aakhri legal check
  abhi baaki hai. Ye site legal advice nahi hai — Disclaimer
  page par ye saaf likha hai.
- AdSense: generator page par kabhi NA lagayen. Sirf blog /
  guide pages par, organic proof ke baad.

================================================================
7. DEPLOY KE BAAD CHECK KAREIN
================================================================
1. Homepage kholein — WaitSupport logo, "Support First"
   tagline, aur "Build your letter" generator dikhna chahiye.
2. Letter type badlein (School / Workplace / EHCP / Follow-up),
   condition badlein (Autism / ADHD / Both) — tick wali list
   badalni chahiye. Sirf tick ki hui difficulties letter mein
   aani chahiye.
3. /pack kholein — £19 pack, teaser bullets, full letter text
   NAHI hona chahiye.
4. /evidence-pack-builder kholein — diary khali honi chahiye,
   sirf ek labelled example ho.
5. /blog kholein — 5 guide posts hone chahiye.
6. /admin/login par Gmail + password se login karein.
   Dashboard par "DB Connected: Connected" green dikhna chahiye.
7. Pehla load thoda slow ho sakta hai (Vercel cold start +
   Supabase wake-up) — ye normal hai, hosting ki wajah se hai.

================================================================
8. AGAR MASLA HO
================================================================
- "permission denied for table pages"
  -> supabase/fix-permissions.sql Supabase SQL Editor mein
     chalalein, phir panel refresh karein.
- Login nahi ho raha
  -> Vercel mein SUPABASE_SERVICE_ROLE_KEY check karein —
     kahin anon key to nahi daal di (Section 3d).
- Dashboard par DB error
  -> NEXT_PUBLIC_SUPABASE_URL aur ANON_KEY check karein,
     aur dekhein ke schema.sql + seed.sql chalaye gaye thay ya nahi.
- Page 404
  -> Vercel Deployments mein dekhein latest deploy "Ready" hai
     ya nahi; production URL use karein, git-main preview URL nahi.
- Pehla load slow, baad mein fast
  -> normal hai (Vercel cold start + Supabase wake-up).
- Letter mein legal wording
  -> Legal lines edit NA karein. Sirf naam, date, difficulties
     aur apni examples badlein.

MAZEED DETAILS: README.md aur DEPLOY.md isi zip mein hain.
================================================================
WaitSupport — Support First. Support based on need, not diagnosis.
Letters strengthen a request — they are allowed, never a
requirement, and never a guarantee of support.
================================================================
