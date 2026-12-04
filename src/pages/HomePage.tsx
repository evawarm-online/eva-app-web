import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  CalendarClock,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  FolderKanban,
  Lock,
  MailCheck,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { siteConfig } from '../config/site';

const FEATURES = [
  {
    icon: MailCheck,
    title: 'Multi-Inbox Gmail OAuth',
    description:
      'Connect team and client Gmail inboxes securely via Google OAuth 2.0, verify token health in bulk, and customize per-inbox HTML signatures.',
    tone: '',
  },
  {
    icon: FolderKanban,
    title: 'Client & Sender Groups',
    description:
      'Organize campaigns cleanly by client and sender group so each workspace sends only from its authorized Gmail accounts.',
    tone: 'indigo',
  },
  {
    icon: CalendarClock,
    title: 'Multi-Day Slot Scheduler',
    description:
      'Configure date ranges, start times, daily per-inbox limits, and minute-by-minute intervals with a full-screen preview before scheduling.',
    tone: '',
  },
  {
    icon: FileText,
    title: 'HTML Content Library',
    description:
      'Create reusable message templates with live HTML preview and dynamic {{name}} and {{email}} personalization variables.',
    tone: 'emerald',
  },
  {
    icon: Clock,
    title: 'Automated Queue & Dispatch',
    description:
      'A reliable 1-minute scheduler dispatches due emails automatically with pause, resume, cancel, and one-click retry controls.',
    tone: 'indigo',
  },
  {
    icon: Activity,
    title: 'Open Tracking & Activity Logs',
    description:
      'Monitor delivery rates, real-time 1x1 pixel open counts, scheduler health status, and detailed system audit logs.',
    tone: 'emerald',
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: '1',
    title: 'Connect Authorized Inboxes',
    description:
      'Sign in with Google OAuth to grant send-only permission (gmail.send) for your team or client sender addresses.',
  },
  {
    step: '2',
    title: 'Upload Lists & Templates',
    description:
      'Import recipient CSV lists, manage active contacts, and prepare HTML email templates with {{name}} variables.',
  },
  {
    step: '3',
    title: 'Schedule Gradual Slots',
    description:
      'Set daily volume, start times, and send intervals across multiple days to warm up inboxes naturally.',
  },
  {
    step: '4',
    title: 'Track Delivery & Opens',
    description:
      'Watch scheduled jobs dispatch automatically and review live delivery, open rates, and queue health.',
  },
] as const;

export function HomePage() {
  const [inboxes, setInboxes] = useState(5);
  const [recipientsPerDay, setRecipientsPerDay] = useState(25);
  const [days, setDays] = useState(6);

  useEffect(() => {
    document.title = `${siteConfig.appName} — ${siteConfig.tagline}`;
  }, []);

  const emailsPerDay = inboxes * recipientsPerDay;
  const totalScheduled = emailsPerDay * days;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill">
              <Sparkles size={14} /> Built for Teams &amp; Client Outreach
            </span>
            <h1>Warm Up Gmail Inboxes &amp; Schedule Outreach Safely</h1>
            <p className="hero-subtitle">
              {siteConfig.appName} helps agencies, teams, and clients connect authorized Gmail
              accounts, pace multi-day warm-up schedules, and monitor campaign delivery from one
              centralized workspace.
            </p>

            <div className="hero-cta">
              <a
                href={siteConfig.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                Open {siteConfig.appName} Workspace <ExternalLink size={16} />
              </a>
              <a href="#google-integration" className="btn btn-secondary btn-lg">
                Google OAuth Transparency
              </a>
            </div>

            <div className="trust-row">
              <span className="trust-item">
                <CheckCircle2 size={16} /> Send-only Gmail OAuth (`gmail.send`)
              </span>
              <span className="trust-item">
                <CheckCircle2 size={16} /> Never reads inbox messages
              </span>
              <span className="trust-item">
                <CheckCircle2 size={16} /> One-click access revocation
              </span>
            </div>
          </div>

          <div className="preview-card" aria-label="Interactive Warm-Up Schedule Calculator">
            <div className="preview-header">
              <div>
                <div className="preview-title">Warm-Up Schedule Estimator</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                  Interactive preview of {siteConfig.appName} slot pacing
                </div>
              </div>
              <span className="status-badge">
                <CheckCircle2 size={13} /> 1-Min Scheduler
              </span>
            </div>

            <div className="calc-controls">
              <label className="calc-row">
                <span className="calc-label">
                  <span>Connected Sender Inboxes</span>
                  <strong>{inboxes} inboxes</strong>
                </span>
                <input
                  className="calc-range"
                  type="range"
                  min={1}
                  max={20}
                  value={inboxes}
                  onChange={(e) => setInboxes(Number(e.target.value))}
                />
              </label>

              <label className="calc-row">
                <span className="calc-label">
                  <span>Emails per Inbox / Day</span>
                  <strong>{recipientsPerDay} emails</strong>
                </span>
                <input
                  className="calc-range"
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={recipientsPerDay}
                  onChange={(e) => setRecipientsPerDay(Number(e.target.value))}
                />
              </label>

              <label className="calc-row">
                <span className="calc-label">
                  <span>Campaign Duration (Slots)</span>
                  <strong>{days} days</strong>
                </span>
                <input
                  className="calc-range"
                  type="range"
                  min={1}
                  max={14}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="calc-summary">
              <div>
                <div className="calc-stat-label">Daily Volume</div>
                <div className="calc-stat-value">{emailsPerDay.toLocaleString()}/day</div>
              </div>
              <div>
                <div className="calc-stat-label">Total Queued Jobs</div>
                <div className="calc-stat-value">{totalScheduled.toLocaleString()}</div>
              </div>
            </div>

            <p className="calc-note">
              <Users size={14} /> Formula: Inboxes &times; Emails/Day &times; Days = Total Scheduled
              Jobs
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">Platform Capabilities</div>
            <h2>Everything Needed to Pace &amp; Monitor Gmail Outreach</h2>
            <p>
              Designed for teams managing multiple client domains—combining clean sender
              organization, predictable pacing, and transparent delivery analytics.
            </p>
          </div>

          <div className="grid-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="card">
                  <div className={`icon-box ${feature.tone}`}>
                    <Icon size={20} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">Workflow</div>
            <h2>From Connecting Gmail to Live Delivery in Four Steps</h2>
            <p>
              Every email is explicitly scheduled by an authorized workspace user before EvaWarm
              requests Gmail API delivery.
            </p>
          </div>

          <div className="grid-4">
            {WORKFLOW_STEPS.map((item) => (
              <article key={item.step} className="card">
                <div className="step-num">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="google-integration" className="section section-alt">
        <div className="container">
          <div className="oauth-panel">
            <div className="section-head" style={{ marginBottom: '28px' }}>
              <div className="section-eyebrow">Google API &amp; OAuth Transparency</div>
              <h2>Minimal Permissions. Strict Gmail Data Protection.</h2>
              <p>
                {siteConfig.appName} ({siteConfig.domain}) requests only the minimum Google OAuth
                scopes required to send user-scheduled emails from connected inboxes.
              </p>
            </div>

            <div className="grid-2">
              <div style={{ display: 'grid', gap: '14px' }}>
                {siteConfig.oauthScopes.map((item) => (
                  <div key={item.scope} className="scope-card">
                    <span className="scope-code">{item.scope}</span>
                    <h3 style={{ fontSize: '1rem', marginBottom: '6px' }}>{item.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="scope-card" style={{ background: 'var(--surface)' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '14px',
                  }}
                >
                  <div className="icon-box emerald" style={{ marginBottom: 0 }}>
                    <Lock size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem' }}>What {siteConfig.appName} Never Does</h3>
                </div>

                <ul className="never-list">
                  <li>
                    <ShieldCheck size={17} />
                    <span>
                      Never reads, scans, or downloads emails from your Gmail inbox, drafts, or
                      sent folders.
                    </span>
                  </li>
                  <li>
                    <ShieldCheck size={17} />
                    <span>
                      Never sells, rents, or shares Google user data with advertisers or data
                      brokers.
                    </span>
                  </li>
                  <li>
                    <ShieldCheck size={17} />
                    <span>
                      Never uses Google Workspace or Gmail data to train generalized AI or machine
                      learning models.
                    </span>
                  </li>
                  <li>
                    <ShieldCheck size={17} />
                    <span>
                      Allows instant disconnection from the Inboxes page or Google Account Security
                      settings at any time.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="limited-use-callout">
              <strong>Google API Services User Data Policy Compliance:</strong> {siteConfig.appName}
              &apos;s use and transfer to any other app of information received from Google APIs
              adheres to the{' '}
              <a
                href="https://developers.google.com/terms/api-data-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements. Review our full{' '}
              <Link to="/privacy">Privacy Policy</Link> and{' '}
              <Link to="/terms">Terms of Service</Link>.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
