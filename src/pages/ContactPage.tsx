import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ShieldAlert, Clock } from 'lucide-react';
import { ROUTE_META, siteConfig } from '../config/site';

export function ContactPage() {
  useEffect(() => {
    document.title = ROUTE_META['/contact'].title;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <h1>Contact &amp; Support</h1>
          <p className="legal-meta">
            Operated by {siteConfig.operatorName} (trading as {siteConfig.appName}) &middot;{' '}
            {siteConfig.cityCountry}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: '28px' }}>
            <article className="card">
              <div className="icon-box">
                <Mail size={20} />
              </div>
              <h3>General &amp; Workspace Support</h3>
              <p style={{ marginBottom: '12px' }}>
                For onboarding authorized client workspaces, inbox OAuth assistance, or technical
                support:
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${siteConfig.supportEmail}`} style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                  {siteConfig.supportEmail}
                </a>
              </p>
            </article>

            <article className="card">
              <div className="icon-box indigo">
                <ShieldAlert size={20} />
              </div>
              <h3>Abuse &amp; Opt-Out Reporting</h3>
              <p style={{ marginBottom: '12px' }}>
                To report unsolicited messages, spam, phishing, or opt-out issues originating from a
                connected workspace:
              </p>
              <p>
                <strong>Abuse Desk:</strong>{' '}
                <a href={`mailto:${siteConfig.abuseEmail}`} style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                  {siteConfig.abuseEmail}
                </a>
              </p>
            </article>

            <article className="card">
              <div className="icon-box emerald">
                <MapPin size={20} />
              </div>
              <h3>Registered Office &amp; DPDP Grievance Officer</h3>
              <p style={{ marginBottom: '8px' }}>
                <strong>Entity:</strong> {siteConfig.operatorName}
              </p>
              <p style={{ marginBottom: '8px' }}>
                <strong>Address:</strong> {siteConfig.streetAddress}, {siteConfig.cityCountry}
              </p>
              <p>
                <strong>Grievance Officer:</strong> {siteConfig.grievanceOfficerName} (
                <a href={`mailto:${siteConfig.privacyEmail}`} style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                  {siteConfig.privacyEmail}
                </a>
                )
              </p>
            </article>

            <article className="card">
              <div className="icon-box">
                <Clock size={20} />
              </div>
              <h3>Response Hours &amp; Requests</h3>
              <p style={{ marginBottom: '12px' }}>
                Monitored Monday to Friday, 9:30 AM &ndash; 6:30 PM IST. Abuse notifications and
                Google API compliance notices are reviewed daily.
              </p>
              <p>
                Need to delete workspace data or revoke OAuth access? See{' '}
                <Link to="/data-deletion" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                  Data Deletion &amp; OAuth Revocation
                </Link>
                .
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
