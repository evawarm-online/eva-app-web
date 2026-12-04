import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';

export function PrivacyPage() {
  useEffect(() => {
    document.title = `Privacy Policy — ${siteConfig.appName}`;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p className="legal-meta">
            Effective Date: {siteConfig.lastUpdated} &middot; Website:{' '}
            <a href={siteConfig.siteUrl}>{siteConfig.siteUrl}</a> &middot; Contact:{' '}
            <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
          </p>
        </div>
      </section>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="Privacy Policy Sections">
          <div className="legal-toc-title">On This Page</div>
          <ul>
            <li>
              <a href="#overview">1. Overview</a>
            </li>
            <li>
              <a href="#data-collected">2. Data We Collect</a>
            </li>
            <li>
              <a href="#how-we-use">3. How We Use Data</a>
            </li>
            <li>
              <a href="#google-limited-use">4. Google API &amp; Limited Use</a>
            </li>
            <li>
              <a href="#security">5. Storage &amp; Security</a>
            </li>
            <li>
              <a href="#sharing">6. Data Sharing</a>
            </li>
            <li>
              <a href="#revoke-access">7. Revoking Gmail Access</a>
            </li>
            <li>
              <a href="#retention">8. Data Retention &amp; Deletion</a>
            </li>
            <li>
              <a href="#contact">9. Contact Us</a>
            </li>
          </ul>
        </aside>

        <article className="legal-content">
          <section id="overview" className="legal-section">
            <h2>1. Overview</h2>
            <p>
              This Privacy Policy explains how <strong>{siteConfig.appName}</strong> (&ldquo;we&rdquo;,
              &ldquo;our&rdquo;, or &ldquo;us&rdquo;), accessible at{' '}
              <strong>{siteConfig.siteUrl}</strong>, collects, uses, stores, and protects
              information when authorized team members and clients connect Gmail accounts and run
              scheduled email warm-up or outreach campaigns.
            </p>
          </section>

          <section id="data-collected" className="legal-section">
            <h2>2. Information We Collect</h2>
            <p>We collect only the information required to operate the scheduling and sending platform:</p>
            <ul>
              <li>
                <strong>Google Account &amp; OAuth Data:</strong> When you connect a Gmail inbox via
                Google OAuth 2.0, we collect your Gmail email address and OAuth 2.0 access/refresh
                tokens so scheduled messages can be sent on your behalf.
              </li>
              <li>
                <strong>Workspace &amp; Campaign Data:</strong> Client names, sender group
                assignments, recipient email addresses and optional names uploaded by you, HTML
                email templates, inbox signatures, and campaign schedules.
              </li>
              <li>
                <strong>Delivery &amp; Open Tracking Metrics:</strong> Send timestamps, delivery
                status (<code>Scheduled</code>, <code>Sent</code>, <code>Failed</code>, or{' '}
                <code>Cancelled</code>), error notes, and open counts recorded via an embedded
                1&times;1 tracking pixel.
              </li>
              <li>
                <strong>Activity &amp; Operational Logs:</strong> System event logs (timestamps,
                cron execution status, and user actions) used for troubleshooting and reliability.
              </li>
            </ul>
          </section>

          <section id="how-we-use" className="legal-section">
            <h2>3. How We Use Information</h2>
            <p>We use the collected information strictly to provide and maintain {siteConfig.appName}:</p>
            <ul>
              <li>Authenticate authorized workspace users and connected Gmail sender inboxes.</li>
              <li>Send scheduled warm-up and outreach emails requested by you at configured times.</li>
              <li>Display delivery status, open-rate statistics, and campaign audit logs.</li>
              <li>Detect token expiration, prevent duplicate sends, and troubleshoot delivery errors.</li>
            </ul>
          </section>

          <section id="google-limited-use" className="legal-section">
            <h2>4. Google API Services User Data Policy &amp; Limited Use</h2>
            <p>
              {siteConfig.appName} requests only two minimal Google OAuth scopes:
            </p>
            <ul>
              <li>
                <code>https://www.googleapis.com/auth/gmail.send</code> &mdash; used solely to send
                emails scheduled by you through the platform.
              </li>
              <li>
                <code>https://www.googleapis.com/auth/userinfo.email</code> &mdash; used solely to
                identify and label your connected Gmail address inside your workspace.
              </li>
            </ul>
            <p>
              <strong>We do not read, scan, store, or analyze</strong> the contents of your Gmail
              inbox, received messages, or unrelated Google Workspace files. We never transfer or
              sell Google user data to third parties, never use it for targeted advertising, and
              never use Google user data to train generalized AI or machine learning models.
            </p>
            <p>
              {siteConfig.appName}&apos;s use and transfer to any other app of information received
              from Google APIs will adhere to the{' '}
              <a
                href="https://developers.google.com/terms/api-data-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          </section>

          <section id="security" className="legal-section">
            <h2>5. Data Storage &amp; Security</h2>
            <p>
              We apply technical and organizational safeguards to protect your data:
            </p>
            <ul>
              <li>
                All traffic between your browser, {siteConfig.appName}, and Google APIs is encrypted
                in transit via HTTPS/TLS.
              </li>
              <li>
                Google OAuth refresh and access tokens are stored encrypted in our managed
                PostgreSQL database and are accessed only by the authenticated backend dispatcher.
              </li>
              <li>
                Administrative access is protected by authenticated session cookies and secret
                environment credentials that are never exposed in client-side code.
              </li>
            </ul>
          </section>

          <section id="sharing" className="legal-section">
            <h2>6. Data Sharing &amp; Service Providers</h2>
            <p>
              We do not sell or rent your personal data or recipient lists. Data is shared only with
              essential infrastructure providers required to operate the service (such as Google
              Gmail API for message transmission and our managed cloud hosting and PostgreSQL
              database providers), or when required by applicable law.
            </p>
          </section>

          <section id="revoke-access" className="legal-section">
            <h2>7. How to Disconnect &amp; Revoke Google Access</h2>
            <p>You remain in full control of your connected Gmail account and may revoke access at any time:</p>
            <ul>
              <li>
                <strong>Inside {siteConfig.appName}:</strong> Navigate to the <strong>Inboxes</strong>{' '}
                page and click <strong>Disconnect</strong> next to your Gmail address.
              </li>
              <li>
                <strong>Via Google Account Settings:</strong> Visit{' '}
                <a
                  href="https://myaccount.google.com/permissions"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Account Third-Party Access
                </a>
                , select <strong>{siteConfig.appName}</strong>, and click{' '}
                <strong>Remove Access</strong>.
              </li>
            </ul>
          </section>

          <section id="retention" className="legal-section">
            <h2>8. Data Retention &amp; Deletion</h2>
            <p>
              We retain workspace records, OAuth tokens, and campaign logs only for as long as your
              account or inbox connection remains active. When you disconnect an inbox, its OAuth
              token is invalidated and removed from active sending. To request complete deletion of
              your workspace or client records, email{' '}
              <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.
            </p>
          </section>

          <section id="contact" className="legal-section">
            <h2>9. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, Google API data handling, or a data
              deletion request, contact us at{' '}
              <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a> or visit{' '}
              <Link to="/terms">Terms of Service</Link>.
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
