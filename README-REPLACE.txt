WaitSupport — Approved Design v1 (Next.js port)
================================================

Ye zip usi project ka updated version hai jo tum pehle deploy kar chuke ho
(https://waitsupport.vercel.app/). Is mein sirf design Approved Design v1
wala ho gaya hai: saaf homepage + 4 letter cards, alag Letter Generator
page top se khulta hai, sticky editable preview (legal wording lock),
email gate free letter ke liye, paid letters preview-locked, pack /
evidence / guides / FAQs / foundational pages, blog bina featured image.
Next.js security patch bhi is mein hai: 14.2.5 -> 14.2.35.

TUM KO SIRF YE KARNA HAI — aur kuch nahi
-----------------------------------------
1. Is zip ko unzip karo.
2. GitHub par apne waitsupport project (branch: main) mein jao.
3. Project ki files is zip ki files se REPLACE kar do.
   Dhyaan: package.json repo ke root par hona chahiye, koi extra
   folder andar nahi hona chahiye.
4. Commit kar do.
5. Vercel khud auto-redeploy kar dega. Kuch aur nahi karna.

JO BILKUL NAHI KARNA
---------------------
- Koi nayi SQL nahi chalani. schema.sql / seed.sql pehle hi run ho chuke
  hain. fix-permissions.sql sirf tab chalana hai agar kabhi
  "permission denied for table pages" error aaye.
- Env variables dobara nahi lagane. Jo pehle lage hain wohi chalenge:
  NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY (Config), SUPABASE_SERVICE_ROLE_KEY
  (Secret).
- Supabase ya Vercel ki koi setting nahi badalni.
- Domain, Stripe ya email abhi connect nahi hua — ye pehle ki tarah
  pending hai, is zip se wo live nahi hoga. Checkout abhi live nahi hai
  aur email delivery bhi connect nahi hai; site par ye saaf likha hai.

DEPLOY KE BAAD YE CHECK KAR LENA (2 minute)
--------------------------------------------
- Homepage: hero, tick list, 4 letter cards saaf dikh rahe hain.
- Kisi letter card par click: generator page TOP se khulta hai, wohi
  letter select hota hai.
- Tick select karo: preview samne update hota hai. Preview ka text
  khud edit karke dekho — legal wording lock hai, edit nahi hogi.
- Free SENCO letter: email + consent tick ke baghair copy/PDF/Word
  nahi hoga; email lagane ke baad download hoga.
- Paid letter (Workplace/EHCP/Follow-up): sirf preview dikhega,
  download lock hoga.
- /admin/login khulta hai aur tumhara purana admin login chalta hai.

AGAR KUCH GALAT HO JAYE — ROLLBACK
----------------------------------
Purani zip (waitsupport-nextjs-pre-approved-v1.zip) ki files GitHub mein
dobara replace karke commit kar do, Vercel purana version wapis deploy
kar dega. Supabase ka data is se mutasir nahi hota.

ENGLISH SUMMARY
---------------
Replace-only update. Unzip, replace the project files in GitHub
(main branch, package.json at repo root), commit, and Vercel
auto-redeploys Approved Design v1. No new SQL, no env var changes,
no Supabase/Vercel setup. Includes Next.js 14.2.35 security patch.
Stripe checkout, email delivery, domain and contact email are still
not connected, exactly as before.
