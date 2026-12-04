import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Mail, Menu, X, ExternalLink, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/site';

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
            <a href="/#features">Features</a>
            <a href="/#how-it-works">How It Works</a>
            <a href="/#google-integration">Google OAuth</a>
            <NavLink to="/privacy">Privacy Policy</NavLink>
            <NavLink to="/terms">Terms of Service</NavLink>
          </nav>

          <div className="header-actions">
            <a
              href={siteConfig.appUrl}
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
          <a href="/#features" onClick={closeMenu}>
            Features
          </a>
          <a href="/#how-it-works" onClick={closeMenu}>
            How It Works
          </a>
          <a href="/#google-integration" onClick={closeMenu}>
            Google OAuth
          </a>
          <Link to="/privacy" onClick={closeMenu}>
            Privacy Policy
          </Link>
          <Link to="/terms" onClick={closeMenu}>
            Terms of Service
          </Link>
          <a
            href={siteConfig.appUrl}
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
                {siteConfig.tagline}. Built for teams and clients to warm up Gmail inboxes,
                schedule multi-day campaigns, and monitor deliverability with minimal OAuth access.
              </p>
            </div>

            <div className="footer-col">
              <h4>Platform</h4>
              <ul className="footer-links">
                <li>
                  <a href="/#features">Features</a>
                </li>
                <li>
                  <a href="/#how-it-works">How It Works</a>
                </li>
                <li>
                  <a href="/#google-integration">Gmail OAuth &amp; Security</a>
                </li>
                <li>
                  <a href={siteConfig.appUrl} target="_blank" rel="noopener noreferrer">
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
                  <Link to="/privacy#revoke-access">Revoke Gmail Access</Link>
                </li>
                <li>
                  <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} {siteConfig.appName} ({siteConfig.domain}). All rights
              reserved.
            </span>
            <span className="trust-item">
              <ShieldCheck size={16} /> Google API Limited Use Compliant
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
