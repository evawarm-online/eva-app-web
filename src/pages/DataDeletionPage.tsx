import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_META, siteConfig } from '../config/site';

export function DataDeletionPage() {
  useEffect(() => {
    document.title = ROUTE_META['/data-deletion'].title;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <h1>Data Deletion &amp; OAuth Revocation</h1>
          <p className="legal-meta">
            Instructions for disconnecting Gmail inboxes, revoking Google OAuth permissions, and
            deleting data stored in {siteConfig.appName}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="legal-content">
            <section className="legal-section">
              <h2>1. Disconnect a Gmail Inbox Inside {siteConfig.appName}</h2>
              <ul>
                <li>
                  Sign in to the workspace at{' '}
                  <a href={siteConfig.appUrl} target="_blank" rel="noopener noreferrer">
                    {siteConfig.appUrl}
                  </a>
                  .
                </li>
                <li>
                  Open the <strong>Inboxes</strong> page and click <strong>Disconnect</strong> next
                  to the Gmail address you want to remove.
                </li>
                <li>
                  All stored OAuth access and refresh tokens for that inbox are deleted immediately
                  and scheduled sends for that inbox are halted.
                </li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>2. Revoke Access From Your Google Account</h2>
              <p>You can also revoke {siteConfig.appName}&apos;s access directly through Google:</p>
              <ul>
                <li>
                  Go to{' '}
                  <a
                    href="https://myaccount.google.com/permissions"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://myaccount.google.com/permissions
                  </a>
                  .
                </li>
                <li>
                  Select <strong>{siteConfig.appName}</strong> in the list of connected third-party
                  apps.
                </li>
                <li>
                  Click <strong>Remove Access</strong>. When Google invalidates the token, our
                  system removes the corresponding stored token.
                </li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>3. Delete Recipient Lists, Campaigns, or Your Entire Workspace</h2>
              <ul>
                <li>
                  <strong>Recipient lists &amp; templates:</strong> Delete any list or template from
                  the workspace UI to remove those records.
                </li>
                <li>
                  <strong>Full workspace &amp; account deletion:</strong> Delete your workspace from
                  account settings, or email{' '}
                  <a href={`mailto:${siteConfig.privacyEmail}`}>{siteConfig.privacyEmail}</a> with
                  the subject <code>Data Deletion Request</code> and the connected email address(es).
                </li>
                <li>
                  We complete full deletion requests within <strong>30 days</strong> and send
                  written confirmation. See our <Link to="/privacy#retention">Privacy Policy</Link>{' '}
                  for retention periods by data category.
                </li>
              </ul>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
