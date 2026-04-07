# Rajesh J — Portfolio

A funky, colourful, and professional full-stack developer portfolio built with Next.js 14, TypeScript, and TailwindCSS — fully pre-filled from your resume.

## 🎨 Theme
**Amber · Coral · Teal · Lime** on a deep dark ink background. Fonts: Syne (display) + Plus Jakarta Sans (body) + Fira Mono (code).

## ✅ What's Already Pre-filled From Your Resume
- ✅ Your real name, email, phone number
- ✅ All 3 work experiences (Desales, Promethean, Digerati) with exact bullet points
- ✅ Education (Meenakshi College of Engineering)
- ✅ All 4 real projects (Astra POS, Medshyne, HMS, Solar Dashboard)
- ✅ Exact tech stack from your resume
- ✅ Chennai location

## ⚡ Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## 🔗 Things You Still Need To Add (just links!)

### 1. GitHub links — in `data/projects.ts`
Replace every `https://github.com/yourusername/...` with your real GitHub repo URLs.
If a project is private, you can link to your profile instead: `https://github.com/yourusername`

### 2. Live demo links — in `data/projects.ts`
Replace every `https://your-xxx-link.com` with the actual deployed URL.
If a project isn't publicly hosted, link to a screen recording or remove the button.

### 3. LinkedIn URL — in these files:
- `components/layout/Navbar.tsx`
- `components/layout/Footer.tsx`
- `components/sections/Hero.tsx`
- `components/sections/Contact.tsx`

Replace `https://linkedin.com/in/yourusername` with your actual LinkedIn profile URL.

### 4. GitHub profile URL — same files above
Replace `https://github.com/yourusername` with `https://github.com/YOUR_ACTUAL_USERNAME`

### 5. Your photo — `public/rajesh.jpg`
Drop your photo in the `public/` folder as `rajesh.jpg`, then in `components/sections/About.tsx` replace the emoji line:
```tsx
// Replace this:
<span className="text-8xl select-none">👨‍💻</span>

// With this:
import Image from "next/image";
<Image src="/rajesh.jpg" alt="Rajesh J" fill className="object-cover rounded-3xl" />
```

### 6. Resume PDF — `public/Rajesh_J_Resume.pdf`
Drop your resume PDF in `public/` as `Rajesh_J_Resume.pdf` — the Download Resume button in the navbar already points to it.

---

## 📁 Project Structure

```
rajesh-portfolio/
├── app/
│   ├── layout.tsx              ← Your name & SEO metadata (already filled)
│   ├── page.tsx                ← Assembles all sections
│   ├── globals.css             ← Theme, animations, glass effects
│   ├── not-found.tsx           ← Custom 404 page
│   └── projects/[slug]/        ← Individual project detail pages
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          ← Logo, nav links, Resume download button
│   │   └── Footer.tsx
│   └── sections/
│       ├── Hero.tsx            ← Typewriter, stats, floating tech badges
│       ├── About.tsx           ← Bio, photo, contact info cards
│       ├── Skills.tsx          ← Grouped skill cards with hover progress bars
│       ├── Projects.tsx        ← Filterable project grid with live links
│       ├── Experience.tsx      ← Timeline of your 3 jobs + education
│       └── Contact.tsx         ← Contact form + your real email/phone
├── data/
│   ├── projects.ts             ← ⭐ Add your GitHub + live links here
│   ├── skills.ts               ← Your exact skill set (pre-filled)
│   └── experience.ts           ← Your exact work history (pre-filled)
├── lib/utils.ts
└── public/
    ├── rajesh.jpg              ← Add your photo here
    └── Rajesh_J_Resume.pdf    ← Add your resume PDF here
```

---

## 🚀 Deploy to Vercel (Free)

### Option A — GitHub + Vercel (recommended, auto-deploys)
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/rajesh-portfolio.git
git push -u origin main
```
Then go to **vercel.com** → New Project → Import your repo → Deploy.
Every `git push` after that auto-deploys. ✅

### Option B — Vercel CLI
```bash
npm install -g vercel
vercel
```

### Custom Domain
- Buy from Namecheap / Porkbun (e.g., `rajeshj.dev`)
- In Vercel → Project → Domains → Add domain
- Update DNS to Vercel nameservers
- Free SSL auto-provisioned ✅

---

## 📧 Wiring the Contact Form

The form currently simulates sending. To make it real, create `app/api/contact/route.ts`:

```ts
// Option 1: Resend (recommended — free 100 emails/day)
// npm install resend
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { name, email, subject, message } = await req.json();
  await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: "j.rajesh256@gmail.com",
    subject: `[Portfolio] ${subject} — from ${name}`,
    text: `From: ${name} <${email}>\n\n${message}`,
  });
  return Response.json({ ok: true });
}
```

Add to Vercel env vars: `RESEND_API_KEY=re_xxxxx`

---

Built with ❤️ in Chennai — Ship it! 🚀
