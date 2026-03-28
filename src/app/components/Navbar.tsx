import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router';
import { LogoMark } from './LogoMark';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  }, [location.pathname]);

  // Restore scroll on unmount
  useEffect(() => {
    return () => { document.body.style.overflow = ''; };
  }, []);

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? 'hidden' : '';
  };

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  };

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <>
      {/* ── Desktop / Mobile Shell ── */}
      <nav className={`fm-nav${scrolled ? ' fm-nav--scrolled' : ''}`}>
        <div
          style={{
            maxWidth: 1240,
            margin: '0 auto',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 32,
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <LogoMark size={42} />
            <span
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: '1.35rem',
                fontWeight: 800,
                color: 'var(--fm-slt)',
                letterSpacing: '-0.5px',
              }}
            >
              Frame<span className="fm-gold">Maxx</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="fm-nav-links" style={{ listStyle: 'none', padding: 0, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 4 }}>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  style={{
                    fontFamily: 'var(--ff-display)',
                    fontWeight: 500,
                    fontSize: '0.9rem',
                    color: isActive(link.to) ? 'var(--fm-gold-lt)' : 'var(--fm-muted)',
                    padding: '8px 14px',
                    borderRadius: 9999,
                    transition: 'color 0.2s ease, background 0.2s ease',
                    background: isActive(link.to) ? 'rgba(201,168,76,0.08)' : 'transparent',
                    display: 'block',
                    textDecoration: 'none',
                    letterSpacing: 0.3,
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive(link.to)) {
                      (e.target as HTMLElement).style.color = 'var(--fm-gold-lt)';
                      (e.target as HTMLElement).style.background = 'rgba(201,168,76,0.06)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(link.to)) {
                      (e.target as HTMLElement).style.color = 'var(--fm-muted)';
                      (e.target as HTMLElement).style.background = 'transparent';
                    }
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <Link
            to="/contact"
            className="fm-nav-cta"
            style={{
              background: 'linear-gradient(135deg, var(--fm-gold-dk), var(--fm-gold))',
              color: '#0d0d0d',
              padding: '10px 22px',
              borderRadius: 9999,
              fontFamily: 'var(--ff-display)',
              fontWeight: 700,
              fontSize: '0.875rem',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              boxShadow: '0 2px 16px rgba(201,168,76,0.25)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(201,168,76,0.4)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(201,168,76,0.25)';
            }}
          >
            Get Started
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            className={`fm-nav-toggle${menuOpen ? ' open' : ''}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* ── Mobile Full-Screen Overlay — rendered via portal directly on body ── */}
      {createPortal(
        <div
          className={`fm-mobile-overlay${menuOpen ? ' open' : ''}`}
          aria-hidden={!menuOpen}
        >
          {/* Close (X) button */}
          <button
            onClick={closeMenu}
            aria-label="Close navigation"
            style={{
              position: 'absolute',
              top: 24,
              right: 24,
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '1.4rem',
              lineHeight: 1,
            }}
          >
            ✕
          </button>

          {/* Logo inside overlay */}
          <Link
            to="/"
            onClick={closeMenu}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              textDecoration: 'none',
              marginBottom: 40,
            }}
          >
            <LogoMark size={36} />
            <span style={{ fontFamily: 'var(--ff-display)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--fm-slt)' }}>
              Frame<span className="fm-gold">Maxx</span>
            </span>
          </Link>

          {/* Nav Links */}
          <nav style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: '100%', padding: '0 32px' }}>
            {navLinks.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                style={{
                  fontFamily: 'var(--ff-display)',
                  fontWeight: 700,
                  fontSize: '1.6rem',
                  color: isActive(link.to) ? 'var(--fm-gold-lt)' : 'rgba(255,255,255,0.75)',
                  padding: '10px 0',
                  textDecoration: 'none',
                  letterSpacing: '-0.5px',
                  width: '100%',
                  textAlign: 'center',
                  borderBottom: i < navLinks.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => { if (!isActive(link.to)) (e.currentTarget as HTMLElement).style.color = 'var(--fm-gold-lt)'; }}
                onMouseLeave={(e) => { if (!isActive(link.to)) (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.75)'; }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA inside overlay */}
          <Link
            to="/contact"
            onClick={closeMenu}
            style={{
              marginTop: 36,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'linear-gradient(135deg, var(--fm-gold-dk), var(--fm-gold), var(--fm-gold-lt))',
              color: '#0d0d0d',
              padding: '14px 36px',
              borderRadius: 9999,
              fontFamily: 'var(--ff-display)',
              fontWeight: 700,
              fontSize: '1rem',
              textDecoration: 'none',
              boxShadow: '0 4px 24px rgba(201,168,76,0.3)',
            }}
          >
            Book a Free Call
          </Link>
        </div>,
        document.body
      )}
    </>
  );
}