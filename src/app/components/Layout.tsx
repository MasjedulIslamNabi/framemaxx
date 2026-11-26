import { Outlet, useLocation } from 'react-router';
import { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Chatbot } from './Chatbot';

// ── JSON-LD LocalBusiness schema (injected once) ──────────────────────────────
// Update the "url" field to your real deployed domain when live.
const JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'FrameMaxx',
  description:
    'Full-service marketing agency offering videography, ad creation, social media management, web development, and logo design.',
  url: 'https://framemaxx.com',
  email: 'framemaxx26@gmail.com',
  telephone: '+8801816730348',
  priceRange: '$$',
  areaServed: 'Worldwide',
  sameAs: [
    'https://www.instagram.com/frame_maxx/',
    'https://www.facebook.com/profile.php?id=61576426256030',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Marketing Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Videography' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ad Creation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Social Media Management' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Logo Design' } },
    ],
  },
};

export function Layout() {
  const { pathname, hash } = useLocation();

  // ── Inject JSON-LD once ────────────────────────────────────────────────────
  useEffect(() => {
    if (!document.getElementById('fm-jsonld')) {
      const script = document.createElement('script');
      script.id = 'fm-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(JSONLD);
      document.head.appendChild(script);
    }
  }, []);

  // ── Scroll to top / anchor on route change ─────────────────────────────────
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    // Delay so the page renders before scrolling to anchor ─ store timer for cleanup
    const timer = setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        const offset = 90;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 150);

    return () => clearTimeout(timer); // ← fixes the memory leak
  }, [pathname, hash]);

  return (
    <div style={{ background: 'var(--fm-bg)', minHeight: '100vh', color: 'var(--fm-text)' }}>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
