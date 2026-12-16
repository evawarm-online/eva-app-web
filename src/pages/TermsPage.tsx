import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_META, siteConfig } from '../config/site';

export function TermsPage() {
  useEffect(() => {
    document.title = ROUTE_META['/terms'].title;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <h1>Terms of Service</h1>
          <p className="legal-meta">
            Effective Date: {siteConfig.lastUpdated} &middot; Operated by {siteConfig.operatorName}{' '}
            &middot; Website: <a href={siteConfig.siteUrl}>{siteConfig.siteUrl}</a> &middot;
            Support: <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
          </p>
        </div>
      </section>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="Terms of Service Sections">
          <div className="legal-toc-title">On This Page</div>
          <ul>
            <li>
              <a href="#acceptance">1. Acceptance &amp; Access</a>
            </li>
            <li>
              <a href="#service">2. Service Description</a>
            </li>
            <li>
              <a href="#accounts">3. Accounts &amp; Authorization</a>
            </li>
            <li>
              <a href="#acceptable-use">4. Acceptable Use &amp; Anti-Spam</a>
            </li>
            <li>
              <a href="#google-terms">5. Google API Compliance</a>
            </li>
            <li>
              <a href="#ip">6. Intellectual Property</a>
            </li>
            <li>
              <a href="#indemnity">7. Customer Indemnity</a>
            </li>
            <li>
              <a href="#availability">8. No-SLA &amp; Disclaimers</a>
            </li>
            <li>
              <a href="#liability">9. Limitation of Liability</a>
            </li>
            <li>
              <a href="#termination">10. Suspension &amp; Changes</a>
            </li>
            <li>
              <a href="#governing-law">11. Governing Law &amp; Contact</a>
            </li>
          </ul>
        </aside>

        <article className="legal-content">
          <section id="acceptance" className="legal-section">
            <h2>1. Acceptance of Terms &amp; Private Workspace Access</h2>
            <p>
              By accessing or using <strong>{siteConfig.appName}</strong> ({siteConfig.siteUrl} and{' '}
              {siteConfig.appUrl}), including connecting a Gmail account via Google OAuth, you agree
              to be bound by these Terms of Service and our{' '}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>
            <p>
              {siteConfig.appName} is operated by {siteConfig.operatorName} strictly as a private
              workspace tool for our organization and onboarded clients. There are no public
              self-serve subscriptions, online checkout, or billing fees on this site. If you
              connect an inbox on behalf of a client or organization, you represent that you have
              authority to bind that entity to these terms.
            </p>
          </section>

          <section id="service" className="legal-section">
            <h2>2. Description of Service</h2>
            <p>
              {siteConfig.appName} provides multi-day internal email scheduling and pacing, HTML
              template management, opt-out suppression, and delivery/open-rate monitoring for
              authorized organization and client Gmail accounts.
            </p>
          </section>

          <section id="accounts" className="legal-section">
            <h2>3. Accounts &amp; Gmail Authorization</h2>
            <ul>
              <li>
                You are responsible for maintaining the confidentiality of your workspace
                credentials and any Gmail accounts connected under your clients or sender groups.
              </li>
              <li>
                You must only connect Gmail accounts that you own or have explicit written
                permission from the account owner/client to manage.
              </li>
              <li>
                You may disconnect any inbox or revoke Google OAuth permissions at any time as
                described in our <Link to="/data-deletion">Data Deletion Guide</Link>.
              </li>
            </ul>
          </section>

          <section id="acceptable-use" className="legal-section">
            <h2>4. Acceptable Use, Authorization &amp; Anti-Spam Policy</h2>
            <p>
              {siteConfig.appName} is intended for internal organizational email sent to the client
              organization&apos;s own staff. You must not use it for marketing, promotional, or
              cold external email to people outside your organization. You are solely responsible
              for all recipient lists, authorization confirmations, message content, and sending
              activity initiated through your workspace. When using {siteConfig.appName}, you must
              not:
            </p>
            <ul>
              <li>
                Send emails without recipient consent, or engage in any sending that would breach the
                CAN-SPAM Act, GDPR and ePrivacy rules, CASL, India&apos;s Digital Personal Data
                Protection (DPDP) Act, or any other applicable law.
              </li>
              <li>
                Send emails to addresses obtained by scraping, purchase, or exchange, or to any
                recipient who has asked not to be contacted.
              </li>
              <li>
                Send from a domain or inbox used for phishing, impersonation, malware distribution,
                deceptive headers, or any fraudulent or deceptive purpose.
              </li>
              <li>
                Attempt to evade spam filtering, blocklists, or email provider rate limits.
              </li>
            </ul>
            <p>
              Before importing a list, you must confirm that recipients are authorized staff of
              the client organization, and every scheduled message must include a working
              unsubscribe mechanism where required by law. {siteConfig.appName} automatically pauses
              scheduled sends that exceed bounce or spam thresholds, maintains an abuse desk at{' '}
              <a href={`mailto:${siteConfig.abuseEmail}`}>{siteConfig.abuseEmail}</a>, and may
              suspend or terminate an account immediately, without prior notice, for any breach of
              this Acceptable Use Policy.
            </p>
          </section>

          <section id="google-terms" className="legal-section">
            <h2>5. Google API Compliance</h2>
            <p>
              Your use of Gmail connectivity within {siteConfig.appName} is also subject to
              Google&apos;s Terms of Service and Gmail Program Policies. {siteConfig.appName} acts
              strictly using the <code>gmail.send</code> and <code>userinfo.email</code> scopes on
              behalf of authenticated users.
            </p>
          </section>

          <section id="ip" className="legal-section">
            <h2>6. Intellectual Property &amp; User Content</h2>
            <p>
              {siteConfig.operatorName} retains all rights, title, and interest in the{' '}
              {siteConfig.appName} platform, code, and branding. You and your clients retain full
              ownership of uploaded recipient lists and email templates, and grant us a limited
              license solely to process and transmit your scheduled messages.
            </p>
          </section>

          <section id="indemnity" className="legal-section">
            <h2>7. Customer Indemnity</h2>
            <p>
              You agree to indemnify and hold harmless {siteConfig.operatorName} and its team from
              any claims, damages, regulatory fines, or legal costs arising out of your uploaded
              recipient lists, lack of recipient consent, email content, or violation of these
              Terms or applicable law.
            </p>
          </section>

          <section id="availability" className="legal-section">
            <h2>8. Service Availability, No-SLA &amp; Disclaimers</h2>
            <p>
              {siteConfig.appName} is provided on an &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; basis with no service-level agreement (SLA) or uptime guarantee. While
              we monitor cron scheduling and queue reliability, we do not guarantee uninterrupted
              availability, specific inbox placement, or uninterrupted third-party API uptime from
              Google, hosting providers, or DNS networks.
            </p>
          </section>

          <section id="liability" className="legal-section">
            <h2>9. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, {siteConfig.operatorName} shall not be liable
              for any indirect, incidental, special, consequential, or punitive damages, including
              lost profits, email deliverability changes, or account suspensions resulting from your
              message content or sending practices.
            </p>
          </section>

          <section id="termination" className="legal-section">
            <h2>10. Suspension, Termination &amp; Changes to Terms</h2>
            <p>
              We may suspend or terminate access immediately for any workspace or sender inbox
              found violating our Acceptable Use Policy or applicable laws. We may update these
              Terms from time to time by posting the revised version here and notifying active
              workspace contacts by email prior to material changes taking effect.
            </p>
          </section>

          <section id="governing-law" className="legal-section">
            <h2>11. Governing Law, Jurisdiction &amp; Contact</h2>
            <p>
              These Terms are governed by the laws of India, and the courts located in Chennai,
              Tamil Nadu, India shall have exclusive jurisdiction over any dispute arising out of
              them. For support or to report abuse, contact{' '}
              <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
