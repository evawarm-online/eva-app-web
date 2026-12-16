export const APP_URL = 'https://app.evawarm.online';

export const GOOGLE_USER_DATA_POLICY_URL =
  'https://developers.google.com/terms/api-services-user-data-policy';

export const siteConfig = {
  appName: 'Evawarm',
  tagline: 'Scheduled Internal Email for Client Teams',
  domain: 'evawarm.online',
  siteUrl: 'https://evawarm.online',
  appUrl: APP_URL,
  supportEmail: 'support@evawarm.online',
  privacyEmail: 'support@evawarm.online',
  abuseEmail: 'support@evawarm.online',
  operatorName: 'Evawarm',
  grievanceOfficerName: 'Karthik S',
  streetAddress: '12/11, Thilagar Street, Saligramam',
  cityCountry: 'Chennai - 600093, Tamil Nadu, India',
  hostingProvider: 'Render Services, Inc.',
  lastUpdated: 'December 5, 2026',
  oauthScopes: [
    {
      scope: 'https://www.googleapis.com/auth/gmail.send',
      title: 'Send Email Only (gmail.send)',
      description:
        'Used exclusively to transmit internal staff emails that an authorized workspace user explicitly composes and schedules in Evawarm, addressed to employees of the client organization that authorized the connected inbox. No read, modify, or mailbox access is requested or used.',
    },
    {
      scope: 'https://www.googleapis.com/auth/userinfo.email',
      title: 'Sender Email Identity (userinfo.email)',
      description:
        'Used exclusively to identify the connected Gmail address so we can label the sender inbox in your workspace and prevent duplicate connections.',
    },
  ],
} as const;

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: `${siteConfig.appName} — ${siteConfig.tagline}`,
    description:
      'Evawarm helps our organization and client teams schedule and pace internal staff communications from their own Gmail accounts, staying inside Gmail daily sending limits, via send-only Google OAuth.',
  },
  '/privacy': {
    title: `Privacy Policy — ${siteConfig.appName}`,
    description:
      'Privacy Policy for Evawarm explaining Google API Services User Data Policy Limited Use compliance, data retention, DPDP rights, and how to revoke Gmail OAuth access.',
  },
  '/terms': {
    title: `Terms of Service — ${siteConfig.appName}`,
    description:
      'Terms of Service for Evawarm covering authorized Gmail connections, strict authorization acceptable use, anti-spam enforcement, and Chennai governing law.',
  },
  '/contact': {
    title: `Contact & Support — ${siteConfig.appName}`,
    description:
      'Contact Evawarm for support, privacy requests, DPDP grievance escalation, or abuse reporting.',
  },
  '/security': {
    title: `Security & Data Protection — ${siteConfig.appName}`,
    description:
      'Learn how Evawarm protects OAuth tokens, enforces least-privilege Gmail scopes, and isolates client workspace data.',
  },
  '/data-deletion': {
    title: `Data Deletion & OAuth Revocation — ${siteConfig.appName}`,
    description:
      'Step-by-step instructions to disconnect Gmail inboxes, revoke Google OAuth access, and request deletion of workspace and recipient data from Evawarm.',
  },
};
