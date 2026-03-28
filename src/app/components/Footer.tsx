import { Link } from 'react-router';
import { Mail, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { LogoMark } from './LogoMark';

const serviceLinks = [
  { label: 'Videography', to: '/services#videography' },
  { label: 'Ad Creation', to: '/services#ads' },
  { label: 'Social Media', to: '/services#social' },
  { label: 'Web Development', to: '/services#web' },
  { label: 'Logo Design', to: '/services#logo' },
];

const companyLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Our Process', to: '/about#process' },
  { label: 'FAQ', to: '/#faq' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: '#0a0a0a',
        borderTop: '1px solid var(--fm-border2)',
        padding: '72px 0 0',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px' }}>
        {/* Top Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 48,
            paddingBottom: 56,
            borderBottom: '1px solid var(--fm-border2)',
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                textDecoration: 'none',
                marginBottom: 16,
              }}
            >
              {/* Logo */}
              <LogoMark size={38} />
              <span
                style={{
                  fontFamily: 'var(--ff-display)',
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  color: 'var(--fm-slt)',
                }}
              >
                Frame<span className="fm-gold">Maxx</span>
              </span>
            </Link>
            <p
              style={{
                fontSize: '0.875rem',
                color: 'var(--fm-muted)',
                lineHeight: 1.7,
                maxWidth: 240,
              }}
            >
              Innovative marketing solutions for the next generation of brands. Let's scale together.
            </p>

            {/* Social */}
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <a
                href="https://www.instagram.com/frame_maxx/"
                target="_blank"
                rel="noopener noreferrer"
                className="fm-social-btn"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61576426256030"
                target="_blank"
                rel="noopener noreferrer"
                className="fm-social-btn"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://wa.me/8801816730348"
                target="_blank"
                rel="noopener noreferrer"
                className="fm-social-btn"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="mailto:framemaxx26@gmail.com"
                className="fm-social-btn"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--fm-gold)',
                marginBottom: 20,
              }}
            >
              Services
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {serviceLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="fm-footer-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--fm-gold)',
                marginBottom: 20,
              }}
            >
              Company
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {companyLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="fm-footer-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--fm-gold)',
                marginBottom: 20,
              }}
            >
              Contact
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li>
                <a href="mailto:framemaxx26@gmail.com" className="fm-footer-link">
                  framemaxx26@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/8801816730348"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-footer-link"
                >
                  WhatsApp Us
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/frame_maxx/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-footer-link"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=61576426256030"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-footer-link"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            padding: '24px 0',
          }}
        >
          <p style={{ fontSize: '0.82rem', color: 'var(--fm-dim)' }}>
            © {year} FrameMaxx. All rights reserved.
          </p>
          <p style={{ fontSize: '0.82rem', color: 'var(--fm-dim)' }}>
            Built to help brands grow —{' '}
            <span className="fm-gold" style={{ fontWeight: 600 }}>
              Let's scale together.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}