import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  Video, Megaphone, Share2, Globe, Sparkles, Rocket,
  Diamond, CircleDollarSign, BarChart3, Handshake, ArrowRight, Plus, Minus,
} from 'lucide-react';
import { useResponsive } from '../useResponsive';
import { SEO } from '../SEO';
import { useContent } from '../context/ContentContext';

/* ─── Count-up Hook ─── */
function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started || target === 0) return;
    let start: number;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return { count, ref };
}

/* ─── Shared Buttons ─── */
function PrimaryBtn({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        background: 'linear-gradient(135deg, var(--fm-gold-dk), var(--fm-gold), var(--fm-gold-lt))',
        color: '#0d0d0d', padding: '14px 30px', borderRadius: 9999,
        fontFamily: 'var(--ff-display)', fontWeight: 700, fontSize: '0.95rem',
        textDecoration: 'none', boxShadow: '0 4px 24px rgba(201,168,76,0.3)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease', whiteSpace: 'nowrap',
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(201,168,76,0.45)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(201,168,76,0.3)'; }}
    >
      {children} <ArrowRight size={16} strokeWidth={2.5} />
    </Link>
  );
}
function GhostBtn({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        background: 'rgba(255,255,255,0.04)', border: '1px solid var(--fm-border)',
        color: 'var(--fm-text)', padding: '14px 28px', borderRadius: 9999,
        fontFamily: 'var(--ff-display)', fontWeight: 600, fontSize: '0.95rem',
        textDecoration: 'none', transition: 'background 0.2s ease, border-color 0.2s ease',
        backdropFilter: 'blur(8px)', whiteSpace: 'nowrap',
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--fm-border2)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--fm-border)'; }}
    >
      {children}
    </Link>
  );
}

/* ─── Metrics Card ─── */
const metrics = [
  { label: 'ROI', pct: 88, value: '+320%' },
  { label: 'Reach', pct: 74, value: '+180%' },
  { label: 'Revenue', pct: 92, value: '+240%' },
  { label: 'CTR', pct: 65, value: '+95%' },
];
function MetricsCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: 'var(--fm-card)', border: '1px solid var(--fm-border)', borderRadius: 24,
        padding: '28px 28px 24px', width: 460,
        boxShadow: '0 24px 80px rgba(0,0,0,0.6), 0 0 40px rgba(201,168,76,0.07)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 22 }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#4ade80' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#facc15' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#f87171' }} />
        <span style={{ marginLeft: 8, fontFamily: 'var(--ff-display)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--fm-muted)' }}>
          Campaign Performance
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {metrics.map((m, i) => (
          <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontFamily: 'var(--ff-display)', fontSize: '0.78rem', fontWeight: 600, color: 'var(--fm-muted)', width: 52, flexShrink: 0 }}>{m.label}</span>
            <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 9999, overflow: 'hidden' }}>
              <div className="fm-bar" style={{ width: `${m.pct}%`, animationDelay: `${0.8 + i * 0.15}s` }} />
            </div>
            <span style={{ fontFamily: 'var(--ff-display)', fontSize: '0.8rem', fontWeight: 700, color: '#4ade80', width: 60, textAlign: 'right', flexShrink: 0 }}>{m.value}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 20, paddingTop: 18, borderTop: '1px solid var(--fm-border2)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.15)', borderRadius: 9999, padding: '6px 12px' }}>
          <span style={{ fontSize: '0.9rem' }}>📈</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--fm-muted)' }}>
            Overall Growth <strong style={{ color: '#4ade80' }}>+240%</strong>
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--fm-dim)' }}>Last 90 days</span>
      </div>
    </motion.div>
  );
}

/* ─── Hero Section ─── */
function HeroSection() {
  const { isTablet } = useResponsive();
  const { content } = useContent();
  const h = content.hero;
  const clients = useCountUp(h.clientsCount);
  const projects = useCountUp(h.projectsCount);

  return (
    <section
      style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: isTablet ? '120px 24px 80px' : '0 24px',
        background: 'var(--fm-bg)',
        overflow: 'hidden',
      }}
    >
      {/* BG Elements */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '15%', right: '-5%', width: '55%', height: '70%', background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.06) 0%, transparent 65%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '-10%', width: '40%', height: '50%', background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.03) 0%, transparent 70%)', borderRadius: '50%' }} />
        {[...Array(4)].map((_, i) => (
          <div key={i} style={{ position: 'absolute', top: `${15 + i * 22}%`, left: `${5 + i * 24}%`, width: 1, height: `${60 + i * 30}px`, background: 'linear-gradient(to bottom, transparent, rgba(201,168,76,0.12), transparent)', transform: 'rotate(-15deg)', opacity: 0.5 }} />
        ))}
      </div>

      <div style={{ maxWidth: 1240, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', justifyContent: isTablet ? 'center' : 'space-between', gap: isTablet ? 0 : 40, flexDirection: isTablet ? 'column' : 'row', position: 'relative', zIndex: 1 }}>
        {/* LEFT: Content */}
        <div style={{ flex: 1, maxWidth: isTablet ? '100%' : 620 }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(201,168,76,0.07)', border: '1px solid var(--fm-border)', padding: '8px 16px', borderRadius: 9999, marginBottom: 28, backdropFilter: 'blur(8px)', marginTop: isTablet ? 0 : 50 }}
          >
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80', animation: 'pulseDot 2s ease-in-out infinite', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--ff-display)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--fm-gold-lt)', letterSpacing: '0.5px' }}>
              {h.badge}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(3rem, 6vw, 5.2rem)', fontWeight: 900, lineHeight: 1.04, letterSpacing: '-2px', marginBottom: 24 }}>
              <span style={{ display: 'block', color: 'var(--fm-text)' }}>{h.heading1}</span>
              <span className="fm-gold" style={{ display: 'block' }}>{h.heading2}</span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ fontSize: '1.1rem', color: 'var(--fm-muted)', lineHeight: 1.75, marginBottom: 40, maxWidth: 520 }}
          >
            {h.subtitle.split('let\'s scale together.').length > 1 ? (
              <>{h.subtitle.split("let's scale together.")[0]}<strong style={{ color: 'var(--fm-gold-lt)', fontWeight: 600 }}>let's scale together.</strong></>
            ) : h.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 52 }}
          >
            <PrimaryBtn to="/services">Explore Services</PrimaryBtn>
            <GhostBtn to="/contact">Book a Free Call</GhostBtn>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="fm-hero-stats"
            style={{ display: 'flex', alignItems: 'center', gap: 32 }}
          >
            {/* Clients */}
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                <span ref={clients.ref} style={statNumSt}>{clients.count}</span>
                <span style={{ fontFamily: 'var(--ff-display)', fontSize: '1.3rem', fontWeight: 800, color: 'var(--fm-gold)' }}>+</span>
              </div>
              <div style={statLabelSt}>Clients Served</div>
            </div>
            <div className="fm-stat-divider" style={{ width: 1, height: 44, background: 'linear-gradient(to bottom, transparent, var(--fm-border), transparent)', flexShrink: 0 }} />
            {/* Projects */}
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                <span ref={projects.ref} style={statNumSt}>{projects.count}</span>
                <span style={{ fontFamily: 'var(--ff-display)', fontSize: '1.3rem', fontWeight: 800, color: 'var(--fm-gold)' }}>+</span>
              </div>
              <div style={statLabelSt}>Projects Done</div>
            </div>
            <div className="fm-stat-divider" style={{ width: 1, height: 44, background: 'linear-gradient(to bottom, transparent, var(--fm-border), transparent)', flexShrink: 0 }} />
            {/* Free call */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80', animation: 'pulseDot 2s ease-in-out infinite', flexShrink: 0 }} />
                <span style={{ fontFamily: 'var(--ff-display)', fontSize: '1.15rem', fontWeight: 900, color: '#4ade80', lineHeight: 1 }}>Free</span>
              </div>
              <div style={statLabelSt}>Strategy Call</div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: Metrics Card */}
        {!isTablet && (
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            <MetricsCard />
            <div style={{ background: 'rgba(20,20,20,0.95)', backdropFilter: 'blur(16px)', border: '1px solid var(--fm-border)', borderRadius: 14, padding: '12px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '1.1rem' }}>⚡</span>
                <div>
                  <div style={{ fontFamily: 'var(--ff-display)', fontSize: '0.82rem', fontWeight: 700, color: 'var(--fm-text)' }}>Conversions</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--fm-muted)' }}>Tracked in real-time</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(74,222,128,0.07)', border: '1px solid rgba(74,222,128,0.18)', borderRadius: 9999, padding: '4px 10px' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80', animation: 'pulseDot 2s ease-in-out infinite', flexShrink: 0 }} />
                <span style={{ fontSize: '0.72rem', color: '#4ade80', fontWeight: 600 }}>Live</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
      >
        <span style={{ fontSize: '0.65rem', color: 'var(--fm-dim)', letterSpacing: '2px', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }} style={{ width: 1, height: 32, background: 'linear-gradient(to bottom, var(--fm-gold), transparent)' }} />
      </motion.div>
    </section>
  );
}

const statNumSt: React.CSSProperties = {
  fontFamily: 'var(--ff-display)', fontSize: '2.2rem', fontWeight: 900,
  background: 'linear-gradient(135deg, var(--fm-gold), var(--fm-gold-lt))',
  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1,
};
const statLabelSt: React.CSSProperties = {
  fontSize: '0.72rem', fontWeight: 500, color: 'var(--fm-dim)',
  letterSpacing: '0.5px', textTransform: 'uppercase', marginTop: 4,
};

/* ─── Ticker ─── */
const tickerItems = ['Videography', 'Ad Creation', 'Social Media', 'Web Development', 'Logo Design', 'Brand Strategy', 'Content Creation', 'Paid Ads'];
function Ticker() {
  return (
    <div style={{ overflow: 'hidden', background: 'var(--fm-gold-dk)', padding: '14px 0', borderTop: '1px solid rgba(201,168,76,0.3)', borderBottom: '1px solid rgba(201,168,76,0.3)' }}>
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
        style={{ display: 'flex', gap: 0, whiteSpace: 'nowrap' }}
      >
        {[...tickerItems, ...tickerItems].map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 20, padding: '0 28px', fontFamily: 'var(--ff-display)', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(13,13,13,0.85)' }}>
            {item} <span style={{ color: 'rgba(13,13,13,0.4)' }}>✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ─── Services Section ─── */
const homeServices = [
  { icon: Video, label: 'Videography', desc: 'Cinematic content that stops the scroll and converts viewers into clients.', to: '/services#videography' },
  { icon: Megaphone, label: 'Ad Creation', desc: 'Data-driven paid campaigns across Meta, Google, YouTube, and more.', to: '/services#ads' },
  { icon: Share2, label: 'Social Media', desc: 'Full management — strategy, content, posting, and community growth.', to: '/services#social' },
  { icon: Globe, label: 'Web Development', desc: 'Fast, stunning websites built to impress and convert.', to: '/services#web' },
  { icon: Sparkles, label: 'Logo Design', desc: 'Iconic brand marks that define your identity and command respect.', to: '/services#logo' },
];
function ServicesSection() {
  return (
    <section style={{ padding: '100px 0', background: 'var(--fm-bg)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="fm-tag">What We Do</span>
          <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.15, color: 'var(--fm-text)', marginBottom: 16 }}>
            Five Services. <span className="fm-gold">One Agency.</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--fm-muted)', maxWidth: 520, margin: '0 auto' }}>
            Everything your brand needs to grow, convert, and dominate — all under one roof.
          </p>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
          {homeServices.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div key={svc.label} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.6, delay: i * 0.08 }}>
                <Link to={svc.to} className="fm-service-card" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(201,168,76,0.08)', border: '1px solid var(--fm-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                    <Icon size={22} color="var(--fm-gold)" strokeWidth={1.5} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--fm-text)', marginBottom: 10 }}>{svc.label}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--fm-muted)', lineHeight: 1.65, marginBottom: 18 }}>{svc.desc}</p>
                  <span style={{ fontSize: '0.82rem', color: 'var(--fm-gold)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 5 }}>Learn more <ArrowRight size={13} /></span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Value Banner ─── */
const values = [
  { icon: Diamond, title: 'Premium Quality', desc: 'Agency-grade output on every single deliverable.' },
  { icon: CircleDollarSign, title: 'Transparent Pricing', desc: 'No hidden fees. No surprise invoices. Ever.' },
  { icon: BarChart3, title: 'Measurable Results', desc: 'Every campaign is tracked, reported, and optimized.' },
  { icon: Handshake, title: 'Long-Term Partnership', desc: 'We grow with you — your wins are our wins.' },
];
function ValueBanner() {
  return (
    <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #0d0b00, #0f0e01, #0a0a00)', borderTop: '1px solid rgba(201,168,76,0.1)', borderBottom: '1px solid rgba(201,168,76,0.1)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 32 }}>
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: i * 0.1 }} style={{ display: 'flex', gap: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(201,168,76,0.08)', border: '1px solid var(--fm-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} color="var(--fm-gold)" strokeWidth={1.5} />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--ff-display)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--fm-text)', marginBottom: 6 }}>{v.title}</div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--fm-muted)', lineHeight: 1.65, margin: 0 }}>{v.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ─── */
function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  const { content } = useContent();
  const faqs = content.faq;

  useEffect(() => {
    const id = 'fm-faq-jsonld';
    if (!document.getElementById(id)) {
      const script = document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      });
      document.head.appendChild(script);
    }
    return () => { document.getElementById(id)?.remove(); };
  }, [faqs]);

  return (
    <section id="faq" style={{ padding: '100px 0', background: 'var(--fm-bg-2)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="fm-tag">Got Questions?</span>
          <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.15, color: 'var(--fm-text)', marginBottom: 16 }}>
            Frequently Asked <span className="fm-gold">Questions</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--fm-muted)', maxWidth: 520, margin: '0 auto' }}>
            Everything you need to know before we start building your brand together.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 48, alignItems: 'start' }}>
          {/* Accordion */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {faqs.map((faq, i) => {
              const isOpen = open === faq.id;
              return (
                <motion.div key={faq.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: i * 0.07 }}>
                  <button
                    onClick={() => setOpen(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '20px 22px', background: isOpen ? 'linear-gradient(145deg, #1c1600, #1a1400)' : 'var(--fm-card)', border: `1px solid ${isOpen ? 'rgba(201,168,76,0.28)' : 'var(--fm-border2)'}`, borderRadius: isOpen ? '16px 16px 0 0' : 16, cursor: 'pointer', textAlign: 'left', transition: 'background 0.25s ease, border-color 0.25s ease' }}
                  >
                    <span style={{ fontFamily: 'var(--ff-display)', fontSize: '0.97rem', fontWeight: 700, color: isOpen ? 'var(--fm-gold-lt)' : 'var(--fm-text)', lineHeight: 1.4, transition: 'color 0.25s ease' }}>{faq.q}</span>
                    <span style={{ flexShrink: 0, width: 28, height: 28, borderRadius: '50%', background: isOpen ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.04)', border: `1px solid ${isOpen ? 'var(--fm-border)' : 'var(--fm-border2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: isOpen ? 'var(--fm-gold)' : 'var(--fm-dim)', transition: 'all 0.25s ease' }}>
                      {isOpen ? <Minus size={13} strokeWidth={2.5} /> : <Plus size={13} strokeWidth={2.5} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div key="answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} style={{ overflow: 'hidden' }}>
                        <div style={{ padding: '18px 22px 22px', background: 'linear-gradient(145deg, #181200, #161000)', border: '1px solid rgba(201,168,76,0.2)', borderTop: 'none', borderRadius: '0 0 16px 16px' }}>
                          <p style={{ fontSize: '0.92rem', color: 'var(--fm-muted)', lineHeight: 1.75, margin: 0 }}>{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Sticky CTA Card */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} style={{ position: 'sticky', top: 110 }}>
            <div style={{ background: 'linear-gradient(145deg, #161600, #111000, #0e0d00)', border: '1px solid rgba(201,168,76,0.22)', borderRadius: 24, padding: '40px 32px', boxShadow: '0 0 60px rgba(201,168,76,0.07), 0 20px 60px rgba(0,0,0,0.4)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, background: 'radial-gradient(ellipse, rgba(201,168,76,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
              <div style={{ width: 52, height: 52, borderRadius: 15, background: 'rgba(201,168,76,0.1)', border: '1px solid var(--fm-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                <Rocket size={24} color="var(--fm-gold)" strokeWidth={1.5} />
              </div>
              <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--fm-text)', marginBottom: 12, lineHeight: 1.2 }}>Still have questions?</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--fm-muted)', lineHeight: 1.7, marginBottom: 28 }}>
                Book a free 30-minute call and we'll walk you through exactly how FrameMaxx can help grow your brand — no pressure, no commitment.
              </p>
              <Link to="/contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: 'linear-gradient(135deg, var(--fm-gold-dk), var(--fm-gold), var(--fm-gold-lt))', color: '#0d0d0d', padding: '14px 24px', borderRadius: 12, fontFamily: 'var(--ff-display)', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 4px 24px rgba(201,168,76,0.3)', transition: 'transform 0.2s ease, box-shadow 0.2s ease', marginBottom: 12 }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(201,168,76,0.45)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(201,168,76,0.3)'; }}
              >
                Book a Free Call <ArrowRight size={15} strokeWidth={2.5} />
              </Link>
              <a href="https://wa.me/8801816730348" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '13px 24px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', background: 'transparent', color: 'var(--fm-muted)', fontFamily: 'var(--ff-display)', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', transition: 'border-color 0.2s ease, color 0.2s ease' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,162,68,0.4)'; (e.currentTarget as HTMLElement).style.color = '#4ade80'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.color = 'var(--fm-muted)'; }}
              >
                💬 Message us on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Banner ─── */
function CTABanner() {
  return (
    <section style={{ padding: '100px 0', background: 'var(--fm-bg)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 740, margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <span className="fm-tag">Ready to Grow?</span>
          <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-1.5px', color: 'var(--fm-text)', marginBottom: 20 }}>
            Let's Build Something <span className="fm-gold">Extraordinary</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--fm-muted)', lineHeight: 1.75, marginBottom: 40, maxWidth: 560, margin: '0 auto 40px' }}>
            Stop leaving growth on the table. Book your free strategy call today and let's map out exactly how FrameMaxx will take your brand to the next level.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <PrimaryBtn to="/contact">Start Today — It's Free</PrimaryBtn>
            <GhostBtn to="/services">View All Services</GhostBtn>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Page ─── */
export function Home() {
  return (
    <>
      <SEO
        title="FrameMaxx | Scale Your Brand To The Maxx"
        description="FrameMaxx is a full-service marketing agency offering videography, ad creation, social media management, web development, and logo design. Scale your brand with us."
        keywords="marketing agency, videography, ad creation, social media management, web development, logo design, brand growth"
      />
      <HeroSection />
      <Ticker />
      <ServicesSection />
      <ValueBanner />
      <FAQSection />
      <CTABanner />
    </>
  );
}