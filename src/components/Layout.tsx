import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Mail, Menu, X, ExternalLink } from 'lucide-react';
import { APP_URL, GOOGLE_USER_DATA_POLICY_URL, siteConfig } from '../config/site';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <div>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              <Mail size={18} />
            </span>
            <span>{siteConfig.appName}</span>
          </Link>

          <nav className="nav-links" aria-label="Primary Navigation">
            <Link to="/#features">Features</Link>
            <Link to="/#google-integration">Google OAuth</Link>
            <NavLink to="/security">Security</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/privacy">Privacy Policy</NavLink>
            <NavLink to="/terms">Terms</NavLink>
          </nav>

          <div className="header-actions">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Launch App <ExternalLink size={15} />
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          <Link to="/#features" onClick={closeMenu}>
            Features
          </Link>
          <Link to="/#google-integration" onClick={closeMenu}>
            Google OAuth
          </Link>
          <Link to="/security" onClick={closeMenu}>
            Security
          </Link>
          <Link to="/contact" onClick={closeMenu}>
            Contact
          </Link>
          <Link to="/privacy" onClick={closeMenu}>
            Privacy Policy
          </Link>
          <Link to="/terms" onClick={closeMenu}>
            Terms of Service
          </Link>
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={closeMenu}
          >
            Launch App <ExternalLink size={15} />
          </a>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="footer-brand">
                <span className="brand-mark" aria-hidden="true">
                  <Mail size={17} />
                </span>
                <span>{siteConfig.appName}</span>
              </Link>
              <p className="footer-desc">
                {siteConfig.tagline}. Private workspace platform for our organization and authorized
                client teams to schedule and pace internal staff communications from their own Gmail
                inboxes, within daily provider limits.
              </p>
            </div>

            <div className="footer-col">
              <h4>Platform</h4>
              <ul className="footer-links">
                <li>
                  <Link to="/#features">Features</Link>
                </li>
                <li>
                  <Link to="/#how-it-works">How It Works</Link>
                </li>
                <li>
                  <Link to="/#google-integration">Gmail OAuth &amp; Scopes</Link>
                </li>
                <li>
                  <Link to="/security">Security</Link>
                </li>
                <li>
                  <a href={APP_URL} target="_blank" rel="noopener noreferrer">
                    Open Dashboard
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Legal &amp; Support</h4>
              <ul className="footer-links">
                <li>
                  <Link to="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/terms">Terms of Service</Link>
                </li>
                <li>
                  <Link to="/data-deletion">Data Deletion</Link>
                </li>
                <li>
                  <Link to="/contact">Contact &amp; Abuse</Link>
                </li>
                <li>
                  <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} {siteConfig.appName} ({siteConfig.domain}). Private
              organization &amp; client platform.
            </span>
            <span>
              Use of Google APIs adheres to the{' '}
              <a
                href={GOOGLE_USER_DATA_POLICY_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'underline' }}
              >
                Google API Services User Data Policy
              </a>
              .
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
