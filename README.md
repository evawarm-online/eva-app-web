# EvaWarm Public Website (`evawarm.online`)

Public website for **EvaWarm** built with React + Vite + TypeScript and prerendered via Vite SSR so every route returns complete static HTML without requiring client-side JavaScript.

## Pages Included

- `/` — Public Homepage (product overview, Sending Limit Guard preview, 4-step workflow, Google OAuth transparency)
- `/privacy` — Privacy Policy (Google API Services User Data Policy & Limited Use, retention schedule, DPDP Grievance Officer, controller/processor roles, cookies)
- `/terms` — Terms of Service (private organization/client access, strict opt-in acceptable use, unsubscribe & abuse desk enforcement, Chennai governing law)
- `/security` — Security & Data Protection overview
- `/data-deletion` — Step-by-step OAuth revocation and workspace/data deletion instructions
- `/contact` — Registered entity, Chennai address, support, privacy/grievance, and abuse contacts

## Quick Configuration

Edit `src/config/site.ts` to fill in the remaining organization-specific values before publishing:

- `APP_URL` — Hosted workspace URL (`https://app.evawarm.online`)
- `operatorName` — Registered legal entity name (`[LEGAL ENTITY NAME]`)
- `grievanceOfficerName` — Designated DPDP Grievance Officer (`[GRIEVANCE OFFICER NAME]`)
- `streetAddress` — Registered Chennai street address (`[STREET ADDRESS]`)
- `hostingProvider` — Hosting and managed PostgreSQL provider (`[HOSTING PROVIDER]`)
- `errorMonitoringProvider` — Application error monitoring provider (`[ERROR MONITORING PROVIDER]`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build (SSR Prerendered)

```bash
npm run build
```

The build compiles the client bundle, builds the SSR entry (`src/entry-server.tsx`), and runs `scripts/prerender.mjs` to output full prerendered HTML (with per-page `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph/Twitter tags, and `Organization` JSON-LD) into `dist/` for `/`, `/privacy`, `/terms`, `/contact`, `/security`, `/data-deletion`, and `404.html`.

## Google OAuth Verification Checklist (`evawarm.online`)

1. Attach custom domain `app.evawarm.online` to the Render SaaS service and update the OAuth redirect URI to `https://app.evawarm.online/api/auth/callback/google` (matching your backend route).
2. Deploy `dist/` to `evawarm.online` (`npm run build`, publish directory `dist`) and confirm `/`, `/privacy`, `/terms`, `/contact`, `/security`, and `/data-deletion` return HTTP `200` with full HTML in `view-source:`.
3. Verify `evawarm.online` in Google Search Console via DNS TXT record using an owner/editor account on the Google Cloud project.
4. In **Google Cloud Console → APIs & Services → OAuth consent screen**:
   - **App name:** `EvaWarm`
   - **User support email:** `support@evawarm.online`
   - **App home page:** `https://evawarm.online`
   - **App privacy policy link:** `https://evawarm.online/privacy`
   - **App terms of service link:** `https://evawarm.online/terms`
   - **Authorized domains:** `evawarm.online` **only** (never add `onrender.com` — you cannot verify ownership of `onrender.com`)
   - **Scopes:** `https://www.googleapis.com/auth/gmail.send` and `https://www.googleapis.com/auth/userinfo.email` only
   - **Publishing status:** `In production`
