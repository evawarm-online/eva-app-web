export const siteConfig = {
  appName: 'EvaWarm',
  tagline: 'Gmail Warm-Up & Scheduled Outreach Platform',
  domain: 'evawarm.online',
  siteUrl: 'https://evawarm.online',
  // Update this if you host the SaaS app on app.evawarm.online or another URL
  appUrl: 'https://bulk-email-saas.onrender.com',
  supportEmail: 'support@evawarm.online',
  operatorName: 'EvaWarm',
  lastUpdated: 'December 3, 2026',
  oauthScopes: [
    {
      scope: 'https://www.googleapis.com/auth/gmail.send',
      title: 'Send Email Only (gmail.send)',
      description:
        'Used exclusively to transmit scheduled warm-up and campaign emails that you explicitly configure and approve in EvaWarm.',
    },
    {
      scope: 'https://www.googleapis.com/auth/userinfo.email',
      title: 'Sender Email Identity (userinfo.email)',
      description:
        'Used exclusively to read your Gmail address so we can label and manage the connected sender inbox inside your workspace.',
    },
  ],
} as const;
