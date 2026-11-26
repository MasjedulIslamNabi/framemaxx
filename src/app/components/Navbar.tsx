import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { LogoMark } from './LogoMark';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/portfolio' },
  { label: 'Posts', to: '/posts' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(top > 10);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  }, [location.pathname]);

  useEffect(() => () => {
    document.body.style.overflow = '';
  }, []);

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? 'hidden' : '';
  };

  const isActive = (to: string) => to === '/'
    ? location.pathname === '/'
    : location.pathname.startsWith(to);

  return (
    <>
      <header className={`ref-nav${scrolled ? ' ref-nav--scrolled' : ''}`}>
        <Link to="/" className="ref-nav-brand" aria-label="FrameMaxx home">
          <LogoMark size={27} />
          <span>FrameMaxx</span>
        </Link>

        <nav className="ref-nav-links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className={isActive(link.to) ? 'active' : ''}>
              {link.label}
            </Link>
          ))}
        </nav>

        <Link to="/contact" className="ref-nav-cta">
          Start a project
          <ArrowUpRight size={14} />
        </Link>

        <button className="ref-nav-toggle" onClick={toggleMenu} aria-label="Open navigation" aria-expanded={menuOpen}>
          <Menu size={20} />
        </button>
      </header>

      {createPortal(
        <div className={`ref-mobile-menu${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
          <div className="ref-mobile-menu-top">
            <Link to="/" className="ref-nav-brand">
              <LogoMark size={28} />
              <span>FrameMaxx</span>
            </Link>
            <button onClick={toggleMenu} aria-label="Close navigation"><X size={20} /></button>
          </div>
          <nav>
            {navLinks.map((link, index) => (
              <Link key={link.to} to={link.to}>
                <span>0{index + 1}</span>
                {link.label}
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </nav>
          <Link to="/contact" className="ref-button">Start a project <ArrowUpRight size={16} /></Link>
        </div>,
        document.body,
      )}
    </>
  );
}
