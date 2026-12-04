# EvaWarm Public Website (`evawarm.online`)

Public marketing, Google OAuth transparency, Privacy Policy (`/privacy`), and Terms of Service (`/terms`) website built with React + Vite + TypeScript for Google OAuth App Verification.

## Pages Included

- `/` — Public Homepage (product overview, interactive warm-up calculator, 4-step workflow, Google OAuth scope transparency)
- `/privacy` — Privacy Policy with Google API Services User Data Policy & Limited Use compliance, token storage details, and access revocation instructions
- `/terms` — Terms of Service with acceptable use, anti-spam policy, and OAuth authorization terms

## Quick Configuration

Edit `src/config/site.ts` to customize:

- `appUrl` — URL of your hosted EvaWarm SaaS dashboard (currently `https://bulk-email-saas.onrender.com`)
- `supportEmail` — Contact email shown in Privacy Policy, Terms of Service, and footer (`support@evawarm.online`)
- `lastUpdated` — Effective date displayed on legal pages

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The build outputs to `dist/` and automatically creates static `dist/privacy/index.html`, `dist/terms/index.html`, and `dist/404.html` fallbacks (plus `public/_redirects` and `vercel.json`) so `/privacy` and `/terms` always return HTTP `200` on any static host.

## Google OAuth Verification Checklist (`evawarm.online`)

1. Deploy `dist/` (or connect the repo) to Cloudflare Pages, Vercel, Netlify, or Render Static Site with custom domain `evawarm.online`.
2. In **Google Cloud Console → APIs & Services → OAuth consent screen**:
   - **App home page:** `https://evawarm.online`
   - **App privacy policy link:** `https://evawarm.online/privacy`
   - **App terms of service link:** `https://evawarm.online/terms`
   - **Authorized domains:** `evawarm.online` (and `onrender.com` if callback remains on Render)
3. Verify `evawarm.online` ownership in Google Search Console / Cloud Console (DNS TXT record).
4. Submit for verification with justification for `gmail.send` and `userinfo.email` plus a short screen recording of connecting an inbox and scheduling a test email.
