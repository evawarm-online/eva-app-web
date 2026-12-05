import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, Lock, Server, ShieldCheck } from 'lucide-react';
import { ROUTE_META, siteConfig } from '../config/site';

export function SecurityPage() {
  useEffect(() => {
    document.title = ROUTE_META['/security'].title;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <h1>Security &amp; Data Protection</h1>
          <p className="legal-meta">
            How {siteConfig.appName} protects OAuth tokens, restricts Gmail permissions, and
            isolates client campaign data.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: '32px' }}>
            <article className="card">
              <div className="icon-box emerald">
                <Lock size={20} />
              </div>
              <h3>Minimal Google OAuth Scopes</h3>
              <p>
                {siteConfig.appName} requests only <code>gmail.send</code> and{' '}
                <code>userinfo.email</code>. We never request <code>gmail.readonly</code>,{' '}
                <code>gmail.modify</code>, <code>gmail.compose</code>, or full mailbox access, and
                never read or store incoming emails.
              </p>
            </article>

            <article className="card">
              <div className="icon-box indigo">
                <KeyRound size={20} />
              </div>
              <h3>Encrypted OAuth Token Handling</h3>
              <p>
                OAuth access and refresh tokens are encrypted before storage in our managed
                PostgreSQL database, transmitted strictly over HTTPS/TLS, and accessed only by the
                authenticated server-side dispatcher.
              </p>
            </article>

            <article className="card">
              <div className="icon-box">
                <Server size={20} />
              </div>
              <h3>Client &amp; Workspace Isolation</h3>
              <p>
                Each client, sender group, recipient list, and suppression list is scoped inside its
                assigned workspace. Uploaded recipient lists are never pooled or shared across
                clients.
              </p>
            </article>

            <article className="card">
              <div className="icon-box emerald">
                <ShieldCheck size={20} />
              </div>
              <h3>Opt-Out, Bounce &amp; Abuse Controls</h3>
              <p>
                CSV uploads require explicit opt-in attestation, campaigns include unsubscribe
                links with global workspace suppression, high bounce/spam rates trigger automatic
                pauses, and abuse reports are monitored at{' '}
                <a href={`mailto:${siteConfig.abuseEmail}`} style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                  {siteConfig.abuseEmail}
                </a>
                .
              </p>
            </article>
          </div>

          <article className="legal-content">
            <section className="legal-section">
              <h2>Infrastructure Subprocessors</h2>
              <ul>
                <li>Google LLC &mdash; Gmail API message transmission</li>
                <li>{siteConfig.hostingProvider} &mdash; application hosting and managed PostgreSQL</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>Reporting Security or Privacy Issues</h2>
              <p>
                To report a vulnerability, unauthorized sending, or privacy concern, email{' '}
                <a href={`mailto:${siteConfig.privacyEmail}`}>{siteConfig.privacyEmail}</a> or{' '}
                <a href={`mailto:${siteConfig.abuseEmail}`}>{siteConfig.abuseEmail}</a>. You can also
                review our <Link to="/privacy">Privacy Policy</Link> and{' '}
                <Link to="/data-deletion">Data Deletion Guide</Link>.
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
