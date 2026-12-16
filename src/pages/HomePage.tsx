import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
} from 'lucide-react';
import { APP_URL, GOOGLE_USER_DATA_POLICY_URL, ROUTE_META, siteConfig } from '../config/site';

const FEATURES = [
  {
    icon: MailCheck,
    title: 'Authorized Gmail OAuth',
    description:
      'Team members and authorized clients connect their Gmail inboxes via Google OAuth 2.0 using send-only permissions, customize HTML signatures, and disconnect anytime.',
    tone: '',
  },
  {
    icon: FolderKanban,
    title: 'Client & Sender Groups',
    description:
      'Organize communication workspaces cleanly by client and department so each message sends only from its authorized Gmail accounts.',
    tone: 'indigo',
  },
  {
    icon: CalendarClock,
    title: 'Multi-Day Slot Scheduler',
    description:
      'Schedule staff emails gradually across date ranges with start times, daily per-inbox caps, and minute-by-minute send intervals.',
    tone: '',
  },
  {
    icon: FileText,
    title: 'HTML Content Library & Staff Lists',
    description:
      'Manage CSV-imported staff recipient lists supplied by the client organization, reusable HTML templates ({{name}}, {{email}}), and unsubscribe links.',
    tone: 'emerald',
  },
  {
    icon: Clock,
    title: 'Automated Queue & Abuse Safeguards',
    description:
      'A 1-minute scheduler dispatches due emails automatically with pause, resume, cancel, retry controls, and automatic pause on high bounce or spam rates.',
    tone: 'indigo',
  },
  {
    icon: Activity,
    title: 'Open Tracking & Activity Logs',
    description:
      'Monitor delivery outcomes, 1x1 pixel open counts, scheduler health checks, and timestamped system audit logs from one dashboard.',
    tone: 'emerald',
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: '1',
    title: 'Connect Authorized Inboxes',
    description:
      'Authorize each team or client Gmail address via Google OAuth (gmail.send + userinfo.email) with zero inbox reading.',
  },
  {
    step: '2',
    title: 'Confirm Staff Lists & Content',
    description:
      "Upload the client's staff recipient list with authorization attestation, include a working opt-out link, and prepare HTML templates.",
  },
  {
    step: '3',
    title: 'Pace Schedules Within Limits',
    description:
      'Set daily volume, start times, and send intervals across multiple days so every inbox stays comfortably inside Gmail daily sending limits.',
  },
  {
    step: '4',
    title: 'Monitor Delivery & Safeguards',
    description:
      'Track sends, opens, and queue health in real time while bounce/spam thresholds and abuse reporting protect sender reputation.',
  },
] as const;

export function HomePage() {
  const { hash } = useLocation();
  const [accountType, setAccountType] = useState<'personal' | 'workspace'>('workspace');
  const [dailyPerInbox, setDailyPerInbox] = useState(40);
  const [intervalMinutes, setIntervalMinutes] = useState(6);

  useEffect(() => {
    document.title = ROUTE_META['/'].title;
  }, []);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  const gmailDailyCeiling = accountType === 'personal' ? 500 : 2000;
  const headroom = Math.max(0, gmailDailyCeiling - dailyPerInbox);
  const utilizationPct = Math.min(100, Math.round((dailyPerInbox / gmailDailyCeiling) * 100));
  const estWindowMinutes = Math.max(0, (dailyPerInbox - 1) * intervalMinutes);
  const estWindowHours = (estWindowMinutes / 60).toFixed(1);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill">
              <Sparkles size={14} /> Internal Communications for Client Organizations
            </span>
            <h1>Scheduled Internal Staff Email, Paced Safely</h1>
            <p className="hero-subtitle">
              {siteConfig.appName} is a private workspace platform built for our organization and
              client teams to schedule and pace internal staff communications from their own
              authorized Gmail inboxes, staying safely within Gmail&apos;s daily sending limits.
            </p>

            <div className="hero-cta">
              <a
                href={APP_URL}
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
                <CheckCircle2 size={16} /> Send-only Gmail OAuth (<code>gmail.send</code>)
              </span>
              <span className="trust-item">
                <CheckCircle2 size={16} /> Authorization &amp; opt-out enforced
              </span>
              <span className="trust-item">
                <CheckCircle2 size={16} /> Never reads inbox messages
              </span>
            </div>
          </div>

          <div className="preview-card" aria-label="Sending Limit Guard Preview">
            <div className="preview-header">
              <div>
                <div className="preview-title">Sending Limit Guard</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                  Keep each inbox well below Gmail&apos;s published daily limits
                </div>
              </div>
              <span className="status-badge">
                <CheckCircle2 size={13} /> {utilizationPct}% of Ceiling
              </span>
            </div>

            <div className="calc-controls">
              <div className="calc-row">
                <span className="calc-label">
                  <span>Connected Inbox Type</span>
                  <strong>{accountType === 'personal' ? 'Gmail (500/day max)' : 'Workspace (2,000/day max)'}</strong>
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    className={`btn ${accountType === 'personal' ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1, padding: '8px 12px', fontSize: '0.84rem' }}
                    onClick={() => {
                      setAccountType('personal');
                      if (dailyPerInbox > 250) setDailyPerInbox(250);
                    }}
                  >
                    Personal Gmail
                  </button>
                  <button
                    type="button"
                    className={`btn ${accountType === 'workspace' ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1, padding: '8px 12px', fontSize: '0.84rem' }}
                    onClick={() => setAccountType('workspace')}
                  >
                    Google Workspace
                  </button>
                </div>
              </div>

              <label className="calc-row">
                <span className="calc-label">
                  <span>Scheduled Emails / Inbox / Day</span>
                  <strong>{dailyPerInbox} emails</strong>
                </span>
                <input
                  className="calc-range"
                  type="range"
                  min={5}
                  max={accountType === 'personal' ? 250 : 500}
                  step={5}
                  value={dailyPerInbox}
                  onChange={(e) => setDailyPerInbox(Number(e.target.value))}
                />
              </label>

              <label className="calc-row">
                <span className="calc-label">
                  <span>Interval Between Sends</span>
                  <strong>{intervalMinutes} min</strong>
                </span>
                <input
                  className="calc-range"
                  type="range"
                  min={2}
                  max={20}
                  value={intervalMinutes}
                  onChange={(e) => setIntervalMinutes(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="calc-summary">
              <div>
                <div className="calc-stat-label">Daily Headroom Left</div>
                <div className="calc-stat-value">{headroom.toLocaleString()}</div>
              </div>
              <div>
                <div className="calc-stat-label">Paced Send Window</div>
                <div className="calc-stat-value">{estWindowHours} hrs</div>
              </div>
            </div>

            <p className="calc-note">
              <ShieldCheck size={14} /> Every send requires authorization attestation from the
              client organization.
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">Platform Capabilities</div>
            <h2>Built for Controlled Internal Email Delivery</h2>
            <p>
              Operated exclusively for our organization and onboarded clients—combining structured
              sender management, gradual pacing, and strict anti-abuse enforcement.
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
            <h2>From Connecting Gmail to Monitored Delivery in Four Steps</h2>
            <p>
              Every message is explicitly scheduled by an authorized workspace user after confirming
              the recipient list is the client organization&apos;s own staff, before{' '}
              {siteConfig.appName} calls the Gmail API.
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
              <strong>Google API Services User Data Policy:</strong> {siteConfig.appName}&apos;s
              use and transfer to any other app of information received from Google APIs adheres to
              the{' '}
              <a
                href={GOOGLE_USER_DATA_POLICY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements. Review our{' '}
              <Link to="/privacy">Privacy Policy</Link>,{' '}
              <Link to="/terms">Terms of Service</Link>,{' '}
              <Link to="/security">Security Overview</Link>, and{' '}
              <Link to="/data-deletion">Data Deletion Guide</Link>.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
