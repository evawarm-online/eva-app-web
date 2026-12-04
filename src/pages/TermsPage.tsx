import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';

export function TermsPage() {
  useEffect(() => {
    document.title = `Terms of Service — ${siteConfig.appName}`;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <h1>Terms of Service</h1>
          <p className="legal-meta">
            Effective Date: {siteConfig.lastUpdated} &middot; Website:{' '}
            <a href={siteConfig.siteUrl}>{siteConfig.siteUrl}</a> &middot; Contact:{' '}
            <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
          </p>
        </div>
      </section>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="Terms of Service Sections">
          <div className="legal-toc-title">On This Page</div>
          <ul>
            <li>
              <a href="#acceptance">1. Acceptance of Terms</a>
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
              <a href="#availability">6. Availability &amp; Disclaimers</a>
            </li>
            <li>
              <a href="#liability">7. Limitation of Liability</a>
            </li>
            <li>
              <a href="#termination">8. Termination</a>
            </li>
            <li>
              <a href="#contact">9. Contact Information</a>
            </li>
          </ul>
        </aside>

        <article className="legal-content">
          <section id="acceptance" className="legal-section">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing or using <strong>{siteConfig.appName}</strong> ({siteConfig.siteUrl}),
              including connecting a Gmail account via Google OAuth, you agree to be bound by these
              Terms of Service and our <Link to="/privacy">Privacy Policy</Link>. If you are
              connecting an account on behalf of a client or organization, you represent that you
              have authority to bind that entity to these terms.
            </p>
          </section>

          <section id="service" className="legal-section">
            <h2>2. Description of Service</h2>
            <p>
              {siteConfig.appName} provides inbox warm-up scheduling, multi-day outreach pacing,
              HTML template management, and delivery/open-rate monitoring for authorized team and
              client Gmail accounts.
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
                described in our <Link to="/privacy#revoke-access">Privacy Policy</Link>.
              </li>
            </ul>
          </section>

          <section id="acceptable-use" className="legal-section">
            <h2>4. Acceptable Use &amp; Anti-Spam Policy</h2>
            <p>You agree to use {siteConfig.appName} responsibly and lawfully. You must not:</p>
            <ul>
              <li>
                Send unsolicited bulk spam, phishing messages, malware, deceptive headers, or
                fraudulent content.
              </li>
              <li>
                Violate applicable email marketing and privacy laws, including CAN-SPAM, GDPR, or
                local anti-spam regulations.
              </li>
              <li>
                Exceed Google Gmail sending quotas or attempt to circumvent rate limits and
                anti-abuse controls.
              </li>
              <li>
                Upload recipient lists containing unlawfully obtained or non-consensual email
                addresses.
              </li>
            </ul>
          </section>

          <section id="google-terms" className="legal-section">
            <h2>5. Google API Compliance</h2>
            <p>
              Your use of Gmail connectivity within {siteConfig.appName} is also subject to
              Google&apos;s Terms of Service and Gmail Program Policies. {siteConfig.appName} acts
              strictly as a scheduling and dispatch tool using the <code>gmail.send</code> and{' '}
              <code>userinfo.email</code> scopes on your behalf.
            </p>
          </section>

          <section id="availability" className="legal-section">
            <h2>6. Service Availability &amp; Disclaimers</h2>
            <p>
              {siteConfig.appName} is provided on an &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; basis. While we monitor cron scheduling and queue reliability, we do
              not guarantee uninterrupted availability, specific inbox placement, or uninterrupted
              third-party API uptime from Google, hosting providers, or DNS networks.
            </p>
          </section>

          <section id="liability" className="legal-section">
            <h2>7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, {siteConfig.appName} and its operators shall
              not be liable for any indirect, incidental, special, consequential, or punitive
              damages, including lost profits, email deliverability changes, or account suspensions
              resulting from your campaign content or sending practices.
            </p>
          </section>

          <section id="termination" className="legal-section">
            <h2>8. Suspension &amp; Termination</h2>
            <p>
              We reserve the right to suspend or terminate access for any workspace or sender
              inbox found violating our Acceptable Use &amp; Anti-Spam Policy or applicable laws.
              You may stop using the service and revoke Gmail access at any time.
            </p>
          </section>

          <section id="contact" className="legal-section">
            <h2>9. Contact Information</h2>
            <p>
              Questions about these Terms of Service may be sent to{' '}
              <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
