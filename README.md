# LuxReport — Website

The marketing/showcase website for LuxReport Financial Services.
Built with **Next.js 15** · **TypeScript** · **Tailwind CSS** · Deployed on **Vercel** (free).

---

## Project structure

```
app/
├── page.tsx              ← Root page (assembles all sections)
├── layout.tsx            ← HTML shell, Google Fonts
├── globals.css           ← CSS variables, base styles
└── components/
    ├── Nav.tsx           ← Fixed navigation bar
    ├── Hero.tsx          ← Landing hero section
    ├── Transformation.tsx← Raw data ↔ output showcase (main demo)
    ├── Services.tsx      ← Three-tier service cards
    └── HowItWorks.tsx    ← Process steps + CTA + Footer
```

---

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Run dev server (hot reload)
npm run dev
# → Open http://localhost:3000
```

---

## Deploy to Vercel (free, takes 3 minutes)

### One-time setup

1. Push this repo to GitHub
2. Go to https://vercel.com → Sign up with your GitHub account (free)
3. Click **"Add New Project"** → Import your GitHub repo
4. Leave all settings as default → click **Deploy**
5. Done — your site is live at `yourproject.vercel.app`

### Every future update

```bash
git add .
git commit -m "update site"
git push
# Vercel auto-deploys within ~30 seconds
```

### Custom domain (optional, free on Vercel)

In Vercel dashboard → Project Settings → Domains → Add `luxreport.lu`
Then add the DNS record your domain registrar shows you.

---

## Customisation guide

### Change company name / contact
Edit `app/components/HowItWorks.tsx` — the footer and CTA email.

### Change the trial balance data shown
Edit the `tbRows` array in `app/components/Transformation.tsx`.

### Change colours
Edit `app/globals.css` — the `:root` CSS variables.

### Add a new section
1. Create `app/components/YourSection.tsx`
2. Import and add it to `app/page.tsx`

---

## Tech stack

| Layer | Tool | Why |
|-------|------|-----|
| Framework | Next.js 15 | Industry standard React, great for SEO |
| Language | TypeScript | Type safety, better editor support |
| Styling | Inline styles + Tailwind | Full control, no CSS class conflicts |
| Fonts | Google Fonts (Playfair Display, DM Sans, DM Mono) | Luxury financial aesthetic |
| Hosting | Vercel | Free tier, auto-deploys from GitHub |
| Domain | Any registrar | Point DNS to Vercel |

