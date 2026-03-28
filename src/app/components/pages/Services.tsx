import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Video, Megaphone, Share2, Globe, Sparkles, Check, ArrowRight } from 'lucide-react';
import { useResponsive } from '../useResponsive';
import { SEO } from '../SEO';
import { useContent } from '../context/ContentContext';

/* ─── Shared Buttons ─── */
function PrimaryBtn({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        background: 'linear-gradient(135deg, var(--fm-gold-dk), var(--fm-gold), var(--fm-gold-lt))',
        color: '#0d0d0d',
        padding: '14px 30px',
        borderRadius: 9999,
        fontFamily: 'var(--ff-display)',
        fontWeight: 700,
        fontSize: '0.95rem',
        textDecoration: 'none',
        boxShadow: '0 4px 24px rgba(201,168,76,0.3)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(201,168,76,0.45)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(201,168,76,0.3)';
      }}
    >
      {children} <ArrowRight size={16} strokeWidth={2.5} />
    </Link>
  );
}

/* ─── Service Section ─── */
interface ServiceSectionProps {
  id: string;
  num: string;
  tag: string;
  title: React.ReactNode;
  desc1: string;
  desc2: string;
  features: string[];
  ctaLabel: string;
  stats: { value: string; label: string }[];
  IconComponent: React.ComponentType<{ size?: string | number; strokeWidth?: string | number; color?: string }>;
  reversed?: boolean;
  alt?: boolean;
}

function ServiceSection({
  id,
  num,
  tag,
  title,
  desc1,
  desc2,
  features,
  ctaLabel,
  stats,
  IconComponent,
  reversed,
  alt,
}: ServiceSectionProps) {
  const { isTablet } = useResponsive();

  return (
    <section
      id={id}
      style={{
        padding: '100px 0',
        background: alt ? 'var(--fm-bg-2)' : 'var(--fm-bg)',
        borderBottom: '1px solid var(--fm-border2)',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr',
            gap: isTablet ? 40 : 72,
            alignItems: 'center',
            direction: (!isTablet && reversed) ? 'rtl' : 'ltr',
          }}
        >
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: reversed ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ direction: 'ltr' }}
          >
            <div
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: '5rem',
                fontWeight: 900,
                background: 'linear-gradient(135deg, var(--fm-gold), var(--fm-gold-lt))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1,
                marginBottom: 12,
                opacity: 0.5,
              }}
            >
              {num}
            </div>
            <span className="fm-tag">{tag}</span>
            <h2
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                color: 'var(--fm-text)',
                marginBottom: 20,
              }}
            >
              {title}
            </h2>
            <p
              style={{
                fontSize: '1rem',
                color: 'var(--fm-muted)',
                lineHeight: 1.75,
                marginBottom: 14,
              }}
            >
              {desc1}
            </p>
            <p
              style={{
                fontSize: '1rem',
                color: 'var(--fm-muted)',
                lineHeight: 1.75,
                marginBottom: 28,
              }}
            >
              {desc2}
            </p>

            {/* Feature List */}
            <ul className="fm-detail-list" style={{ marginBottom: 36 }}>
              {features.map((f) => (
                <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 0 }}>
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: 'rgba(201,168,76,0.1)',
                      border: '1px solid var(--fm-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Check size={12} color="var(--fm-gold)" strokeWidth={3} />
                  </div>
                  <span style={{ fontSize: '0.92rem', color: 'var(--fm-muted)' }}>{f}</span>
                </li>
              ))}
            </ul>

            <PrimaryBtn to="/contact">{ctaLabel}</PrimaryBtn>
          </motion.div>

          {/* Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: reversed ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ direction: 'ltr' }}
          >
            <div className="fm-sviz-card">
              {/* Icon */}
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 22,
                  background: 'rgba(201,168,76,0.1)',
                  border: '1px solid var(--fm-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                }}
              >
                <IconComponent size={38} color="var(--fm-gold)" strokeWidth={1.3} />
              </div>

              {/* Stats Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${stats.length}, 1fr)`,
                  gap: 1,
                  background: 'var(--fm-border2)',
                  borderRadius: 16,
                  overflow: 'hidden',
                  marginTop: 28,
                }}
              >
                {stats.map((s, i) => (
                  <div
                    key={i}
                    style={{
                      background: 'var(--fm-card)',
                      padding: '20px 14px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--ff-display)',
                        fontSize: '1.4rem',
                        fontWeight: 800,
                        background: 'linear-gradient(135deg, var(--fm-gold), var(--fm-gold-lt))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        lineHeight: 1,
                        marginBottom: 6,
                      }}
                    >
                      {s.value}
                    </div>
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 500,
                        color: 'var(--fm-dim)',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Page ─── */
export function Services() {
  const { content } = useContent();

  const svc = (id: string) => content.services.find((s) => s.id === id) ?? content.services[0];

  return (
    <>
      <SEO
        title="Our Services | Videography, Ads, Social Media & More"
        description="Explore FrameMaxx's 5 powerful marketing services: cinema-quality videography, high-converting ad creation, social media management, web development, and logo design."
        keywords="videography, ad creation, social media management, web development, logo design, marketing services"
      />
      {/* Page Hero */}
      <section className="fm-page-hero">
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto' }}
          >
            <span className="fm-tag">What We Offer</span>
            <h1
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-1.5px',
                color: 'var(--fm-text)',
                marginBottom: 20,
              }}
            >
              Our <span className="fm-gold">Services</span>
            </h1>
            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--fm-muted)',
                lineHeight: 1.7,
                maxWidth: 560,
                margin: '0 auto',
              }}
            >
              Five powerful services. One agency. Everything your brand needs to grow, convert, and dominate.
            </p>
          </motion.div>
        </div>
      </section>

      <ServiceSection id="videography" num="01" tag="Videography"
        title={<>Cinema-Quality <span className="fm-gold">Video Production</span></>}
        desc1={svc('videography').desc1} desc2={svc('videography').desc2} features={svc('videography').features}
        ctaLabel="Get a Quote" stats={[{ value: '4K', label: 'Resolution' }, { value: '48h', label: 'Turnaround' }, { value: '∞', label: 'Revisions' }]}
        IconComponent={Video} />

      <ServiceSection id="ads" num="02" tag="Ad Creation"
        title={<>Ads That <span className="fm-gold">Actually Convert</span></>}
        desc1={svc('ads').desc1} desc2={svc('ads').desc2} features={svc('ads').features}
        ctaLabel="Start Advertising" stats={[{ value: '+320%', label: 'Avg. ROI' }, { value: '5+', label: 'Platforms' }, { value: 'Live', label: 'Reporting' }]}
        IconComponent={Megaphone} reversed alt />

      <ServiceSection id="social" num="03" tag="Social Media Managing"
        title={<>Build a Brand That <span className="fm-gold">People Follow</span></>}
        desc1={svc('social').desc1} desc2={svc('social').desc2} features={svc('social').features}
        ctaLabel="Grow My Social" stats={[{ value: 'Daily', label: 'Posting' }, { value: '3x', label: 'Avg. Growth' }, { value: '24/7', label: 'Monitoring' }]}
        IconComponent={Share2} />

      <ServiceSection id="web" num="04" tag="Web Development"
        title={<>Websites That <span className="fm-gold">Work For You</span></>}
        desc1={svc('web').desc1} desc2={svc('web').desc2} features={svc('web').features}
        ctaLabel="Build My Website" stats={[{ value: '100', label: 'PageSpeed' }, { value: 'Mobile', label: 'First' }, { value: 'SEO', label: 'Optimized' }]}
        IconComponent={Globe} reversed alt />

      <ServiceSection id="logo" num="05" tag="Logo Design"
        title={<>Logos That <span className="fm-gold">Define You</span></>}
        desc1={svc('logo').desc1} desc2={svc('logo').desc2} features={svc('logo').features}
        ctaLabel="Design My Logo" stats={[{ value: '3', label: 'Concepts' }, { value: '∞', label: 'Revisions' }, { value: 'All', label: 'File Types' }]}
        IconComponent={Sparkles} />

      {/* Value CTA */}
      <section style={{ padding: '100px 0', background: 'var(--fm-bg-2)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.07) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.04) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 700, margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7 }}>
            <span className="fm-tag">Our Promise</span>
            <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 800, lineHeight: 1.2, color: 'var(--fm-text)', marginBottom: 18 }}>
              Premium Marketing. <span className="fm-gold">Prices That Make Sense.</span>
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--fm-muted)', lineHeight: 1.75, marginBottom: 36 }}>
              We believe world-class marketing shouldn't be reserved for big corporations. At FrameMaxx, you get{' '}
              <strong style={{ color: 'var(--fm-gold-lt)', fontWeight: 600 }}>agency-grade results at transparent, honest pricing</strong>{' '}— no hidden fees, no fluff.
            </p>
            <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg, var(--fm-gold-dk), var(--fm-gold), var(--fm-gold-lt))', color: '#0d0d0d', padding: '16px 36px', borderRadius: 9999, fontFamily: 'var(--ff-display)', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: '0 4px 24px rgba(201,168,76,0.3)', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(201,168,76,0.45)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(201,168,76,0.3)'; }}
            >
              Get a Free Quote <ArrowRight size={16} strokeWidth={2.5} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}