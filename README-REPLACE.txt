WaitSupport — Approved Design v1 Fix 2 (version 1.1.2)
Replace-only update / Sirf files replace karni hain
====================================================

KYA FIX HUA / WHAT WAS FIXED
- Header navigation ab demo jaisa hai: kisi bhi nav link par hover
  karne se dark navy pill banta hai safed text ke sath, aur jo page
  khula ho wo bhi wohi navy pill dikhata hai (pehle sirf underline
  thi). Mobile menu mein bhi wohi pill style hai.
- Header ka button ab demo jaisa "Free SENCO letter" hai.
- Guides page ke top par bara featured guide panel aa gaya hai,
  bilkul demo jaisa: left navy panel "START HERE - 3 MIN READ",
  "SEN Support Without a Diagnosis", "Read the guide" button; right
  teal panel mein safed card, envelope icon, "NEEDS-LED" pill aur
  "Support should be based on need, not a diagnosis." Baaki guides
  neeche cards mein hain, featured guide dobara repeat nahi hota.
  Koi featured image/photo nahi hai.
- Fix 1 ki saari cheezein barqarar hain: hero letter card, sitemap
  ka sahi address, branded admin login, tick alignment, generator
  fixes, pack page fixes.

REPLACE STEPS / REPLACE KARNE KA TAREEQA
1. Is zip ko unzip karo.
2. GitHub par apne waitsupport project (main branch) mein project ki
   files in files se replace karo. package.json repo ke root par hona
   chahiye — koi extra folder nahi banana.
3. Commit karo. Vercel khud redeploy kar dega.
4. Deploy ke baad check karo:
   - Header nav par hover karo — navy pill banta hai, khula page bhi
     navy pill mein hai (Guides page par Guides pill)
   - /blog kholo — top par featured guide panel hai, neeche baaki
     guide cards hain, "Read the guide" sahi article kholta hai
   - Homepage hero ke right side letter card dikh raha hai
   - Letter card par click -> generator top se khulta hai, tick se
     preview update, preview edit, legal wording lock
   - Free SENCO letter email + consent ke baad download hota hai
   - Paid letters lock hain
   - /admin/login branded hai
   - /sitemap.xml mein waitsupport.vercel.app hai, example.com nahi

KOI NAYA SETUP NAHI / NO NEW SETUP
- Nayi SQL nahi chalani.
- Env variables dobara nahi lagane.
- Supabase ya Vercel ki setting nahi badalni.
- Jo setup pehle deploy kiya tha, wohi chalega.

ROLLBACK / WAPIS JANA HO TO
Purani zip (waitsupport-approved-design-v1-fix1-nextjs.zip) ki files
dobara GitHub mein replace karke commit kar do, Vercel purana version
redeploy kar dega.

NOTE
Stripe checkout, email delivery, domain (waitsupport.co.uk) aur contact
email abhi pending hain, pehle ki tarah. Site par saaf likha hai ke
checkout abhi live nahi hai.
