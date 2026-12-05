import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GOOGLE_USER_DATA_POLICY_URL, ROUTE_META, siteConfig } from '../config/site';

export function PrivacyPage() {
  useEffect(() => {
    document.title = ROUTE_META['/privacy'].title;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p className="legal-meta">
            Effective Date: {siteConfig.lastUpdated} &middot; Operated by {siteConfig.operatorName}{' '}
            (trading as {siteConfig.appName}), {siteConfig.streetAddress}, {siteConfig.cityCountry}{' '}
            &middot; Website: <a href={siteConfig.siteUrl}>{siteConfig.siteUrl}</a> &middot;
            Contact: <a href={`mailto:${siteConfig.privacyEmail}`}>{siteConfig.privacyEmail}</a>
          </p>
        </div>
      </section>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="Privacy Policy Sections">
          <div className="legal-toc-title">On This Page</div>
          <ul>
            <li>
              <a href="#overview">1. Overview &amp; Roles</a>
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
              <a href="#retention">8. Retention &amp; Deletion</a>
            </li>
            <li>
              <a href="#your-rights">9. Your Data Rights</a>
            </li>
            <li>
              <a href="#cookies">10. Cookies &amp; Analytics</a>
            </li>
            <li>
              <a href="#international-transfers">11. International Transfers</a>
            </li>
            <li>
              <a href="#children">12. Children</a>
            </li>
            <li>
              <a href="#changes">13. Changes to Policy</a>
            </li>
            <li>
              <a href="#contact">14. Grievance Officer &amp; Contact</a>
            </li>
          </ul>
        </aside>

        <article className="legal-content">
          <section id="overview" className="legal-section">
            <h2>1. Overview &amp; Controller Roles</h2>
            <p>
              This Privacy Policy explains how <strong>{siteConfig.appName}</strong> (&ldquo;we&rdquo;,
              &ldquo;our&rdquo;, or &ldquo;us&rdquo;), operated by {siteConfig.operatorName} and
              accessible at <strong>{siteConfig.siteUrl}</strong>, collects, uses, stores, and
              protects information when our organization and authorized client teams connect Gmail
              accounts and run scheduled warm-up or consented outreach campaigns.
            </p>
            <p>
              For workspace account records and Google OAuth connection credentials,{' '}
              {siteConfig.operatorName} acts as the data controller. For uploaded recipient lists,
              campaign content, and per-campaign open-tracking records, the workspace account holder
              or client is the data controller and {siteConfig.appName} processes that data solely on
              their documented instructions.
            </p>
          </section>

          <section id="data-collected" className="legal-section">
            <h2>2. Information We Collect</h2>
            <p>
              We collect only the information required to operate the scheduling, warm-up, and
              sending platform:
            </p>
            <ul>
              <li>
                <strong>Google Account &amp; OAuth Data:</strong> When an authorized user connects a
                Gmail inbox via Google OAuth 2.0, we collect the Gmail email address and OAuth 2.0
                access/refresh tokens so scheduled messages can be sent on their behalf.
              </li>
              <li>
                <strong>Workspace &amp; Campaign Data:</strong> Client names, sender group
                assignments, recipient email addresses and optional names uploaded by the user,
                opt-in attestation records, HTML email templates, inbox signatures, suppression list
                entries, and campaign schedules.
              </li>
              <li>
                <strong>Delivery &amp; Open Tracking Metrics:</strong> Send timestamps, delivery
                status (<code>Scheduled</code>, <code>Sent</code>, <code>Failed</code>, or{' '}
                <code>Cancelled</code>), bounce/error notes, and open counts recorded via an
                embedded 1&times;1 tracking pixel when open tracking is enabled.
              </li>
              <li>
                <strong>Activity &amp; Operational Logs:</strong> System event logs (timestamps,
                cron execution status, and user actions) used for troubleshooting and reliability.
              </li>
            </ul>
            <p>
              <strong>Recipient data you upload.</strong> Recipient addresses and names you import
              remain yours. We process them only to send the campaigns you schedule and to record
              delivery and open results. We do not use them for any other purpose, do not add them
              to any shared or cross-customer database, and delete them when you delete the list or
              your workspace. You are responsible for having a lawful basis to contact the people on
              your lists, including disclosing any enabled open-tracking pixel to recipients where
              required by law.
            </p>
          </section>

          <section id="how-we-use" className="legal-section">
            <h2>3. How We Use Information</h2>
            <p>We use collected information strictly to operate and safeguard {siteConfig.appName}:</p>
            <ul>
              <li>Authenticate authorized workspace users and connected Gmail sender inboxes.</li>
              <li>Send scheduled warm-up and opted-in campaign emails at configured times.</li>
              <li>Enforce unsubscribe opt-outs, workspace suppression lists, and bounce/spam pauses.</li>
              <li>Display delivery status, open-rate statistics, and campaign audit logs.</li>
              <li>Detect token expiration, prevent duplicate sends, and troubleshoot delivery errors.</li>
            </ul>
          </section>

          <section id="google-limited-use" className="legal-section">
            <h2>4. Google API Services User Data Policy &amp; Limited Use</h2>
            <p>{siteConfig.appName} requests only two minimal Google OAuth scopes:</p>
            <ul>
              <li>
                <code>https://www.googleapis.com/auth/gmail.send</code> &mdash; used solely to send
                emails scheduled by an authorized user through the platform.
              </li>
              <li>
                <code>https://www.googleapis.com/auth/userinfo.email</code> &mdash; used solely to
                identify and label the connected Gmail address inside the workspace.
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
                href={GOOGLE_USER_DATA_POLICY_URL}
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
            <p>We apply technical and organizational safeguards to protect your data:</p>
            <ul>
              <li>
                All traffic between your browser, {siteConfig.appName}, and Google APIs is encrypted
                in transit via HTTPS/TLS.
              </li>
              <li>
                Google OAuth refresh and access tokens are encrypted before storage in our managed
                PostgreSQL database and are restricted to our authenticated backend dispatch
                service; tokens are never exposed to browser client code.
              </li>
              <li>
                Workspace access requires authenticated session cookies and secret environment
                credentials. More details are published on our{' '}
                <Link to="/security">Security Overview</Link> page.
              </li>
            </ul>
          </section>

          <section id="sharing" className="legal-section">
            <h2>6. Data Sharing</h2>
            <p>
              We share data only with service providers required to operate {siteConfig.appName},
              each bound by contract to process it solely on our instructions:
            </p>
            <ul>
              <li>Google LLC &mdash; Gmail API message transmission</li>
              <li>{siteConfig.hostingProvider} &mdash; application hosting and managed PostgreSQL</li>
            </ul>
            <p>
              We do not sell or rent your personal data or recipient lists. We may disclose data
              where legally required, or where necessary to protect our rights, safety or property,
              or those of our users.
            </p>
          </section>

          <section id="revoke-access" className="legal-section">
            <h2>7. How to Disconnect &amp; Revoke Google Access</h2>
            <p>
              You remain in full control of your connected Gmail account and may revoke access at
              any time:
            </p>
            <ul>
              <li>
                <strong>Inside {siteConfig.appName}:</strong> Navigate to the <strong>Inboxes</strong>{' '}
                page and click <strong>Disconnect</strong> next to the Gmail address.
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
            <p>
              See our <Link to="/data-deletion">Data Deletion &amp; OAuth Revocation</Link> guide
              for complete removal instructions.
            </p>
          </section>

          <section id="retention" className="legal-section">
            <h2>8. Data Retention &amp; Deletion</h2>
            <ul>
              <li>
                <strong>OAuth tokens</strong> are deleted immediately when you disconnect an inbox,
                when your workspace is deleted, or when Google reports the token as revoked.
              </li>
              <li>
                <strong>Campaign, delivery and open-tracking records</strong> are retained for 12
                months and then deleted.
              </li>
              <li>
                <strong>Activity and operational logs</strong> are retained for 90 days.
              </li>
              <li>
                <strong>Workspace and client records</strong> are retained while the account is
                active, and deleted when the workspace is closed unless applicable law requires
                longer retention.
              </li>
            </ul>
            <p>
              You can delete your workspace at any time from account settings. To request deletion
              of everything we hold about you, email{' '}
              <a href={`mailto:${siteConfig.privacyEmail}`}>{siteConfig.privacyEmail}</a>. We
              complete deletion requests within 30 days and confirm in writing.
            </p>
          </section>

          <section id="your-rights" className="legal-section">
            <h2>9. Your Privacy &amp; Data-Subject Rights</h2>
            <p>
              Depending on applicable law (including India&apos;s DPDP Act and GDPR where
              applicable), you have the right to request access to, correction of, erasure of, or
              portability of personal data we hold about you, as well as the right to withdraw
              consent for future processing. Submit requests to{' '}
              <a href={`mailto:${siteConfig.privacyEmail}`}>{siteConfig.privacyEmail}</a>; we verify
              identity and respond within 30 days.
            </p>
          </section>

          <section id="cookies" className="legal-section">
            <h2>10. Cookies &amp; Analytics</h2>
            <p>
              This public website (<strong>{siteConfig.siteUrl}</strong>) sets no analytics,
              tracking, or advertising cookies. The authenticated {siteConfig.appName} workspace
              application (<strong>{siteConfig.appUrl}</strong>) sets only a strictly necessary
              HTTP-only session cookie required to keep an administrator signed in.
            </p>
          </section>

          <section id="international-transfers" className="legal-section">
            <h2>11. International Data Transfers</h2>
            <p>
              {siteConfig.appName} operates from India and our service providers may process data in
              other countries. Where data leaves its country of origin we rely on appropriate
              safeguards, including the European Commission&apos;s standard contractual clauses where
              they apply.
            </p>
          </section>

          <section id="children" className="legal-section">
            <h2>12. Children</h2>
            <p>
              {siteConfig.appName} is a business tool and is not directed at children. We do not
              knowingly collect personal data from anyone under 16. If you believe a child has
              provided us data, write to us and we will delete it.
            </p>
          </section>

          <section id="changes" className="legal-section">
            <h2>13. Changes to This Policy</h2>
            <p>
              If we change how we handle Google user data, we will update this policy, change the
              effective date above, and notify account holders by email before the change takes
              effect. Where the law requires it, we will ask for your consent to the new use before
              relying on it.
            </p>
          </section>

          <section id="contact" className="legal-section">
            <h2>14. Grievance Officer &amp; Contact Us</h2>
            <p>
              In accordance with India&apos;s Digital Personal Data Protection (DPDP) Act and for
              all privacy, data deletion, or Google API inquiries, contact our designated Grievance
              Officer:
            </p>
            <ul>
              <li>
                <strong>Grievance Officer:</strong> {siteConfig.grievanceOfficerName}
              </li>
              <li>
                <strong>Entity:</strong> {siteConfig.operatorName}, {siteConfig.streetAddress},{' '}
                {siteConfig.cityCountry}
              </li>
              <li>
                <strong>Privacy &amp; Grievance Email:</strong>{' '}
                <a href={`mailto:${siteConfig.privacyEmail}`}>{siteConfig.privacyEmail}</a>
              </li>
              <li>
                <strong>Abuse Reports:</strong>{' '}
                <a href={`mailto:${siteConfig.abuseEmail}`}>{siteConfig.abuseEmail}</a>
              </li>
            </ul>
          </section>
        </article>
      </div>
    </>
  );
}
