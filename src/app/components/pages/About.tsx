import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Target, Clapperboard, ShieldCheck, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useResponsive } from '../useResponsive';
import { SEO } from '../SEO';
import { useContent } from '../context/ContentContext';


const pillars = [
  {
    icon: Target,
    title: 'Results-Driven',
    desc: 'Every decision is backed by data and optimized for ROI.',
  },
  {
    icon: Clapperboard,
    title: 'Creative Excellence',
    desc: 'Premium quality at every touchpoint — no compromises.',
  },
  {
    icon: ShieldCheck,
    title: 'Full Transparency',
    desc: 'You always know what\'s happening with your campaigns.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Discovery Call',
    desc: 'We learn your brand, goals, target audience, and budget to build a tailored strategy.',
  },
  {
    num: '02',
    title: 'Strategy & Planning',
    desc: 'Our team crafts a comprehensive marketing roadmap designed to hit your KPIs.',
  },
  {
    num: '03',
    title: 'Creation & Launch',
    desc: 'We produce, design, and deploy your campaigns across all relevant platforms.',
  },
  {
    num: '04',
    title: 'Scale & Optimize',
    desc: 'We monitor performance, iterate, and continuously push for better results.',
  },
];

export function About() {
  const { isTablet, isMobile } = useResponsive();
  const { content } = useContent();
  const ab = content.about;
  return (
    <>
      <SEO
        title="About FrameMaxx | Marketing Agency Built to Grow Brands"
        description="Learn about FrameMaxx — a results-driven marketing agency combining creative storytelling with data-backed strategy to scale your brand to the maximum."
        keywords="about FrameMaxx, marketing agency, brand growth, creative agency, digital marketing team"
      />
      {/* Page Hero */}
      <section className="fm-page-hero">
        <div
          style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto' }}
          >
            <span className="fm-tag">Who We Are</span>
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
              Welcome to <span className="fm-gold">FrameMaxx</span>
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
              We are a team of creative thinkers, strategists, and problem solvers dedicated to
              scaling your brand to the maximum.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Story */}
      <section
        id="about"
        style={{
          padding: '100px 0',
          background: 'var(--fm-bg-2)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* BG Glow */}
        <div
          style={{
            position: 'absolute',
            top: -200,
            right: -200,
            width: 700,
            height: 700,
            background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.04) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr',
              gap: isTablet ? 40 : 72,
              alignItems: 'center',
            }}
          >
            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'relative' }}
            >
              {/* Image Frame */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: 24,
                  overflow: 'hidden',
                  border: '1px solid var(--fm-border)',
                  boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
                }}
              >
                {/* Gold overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(201,168,76,0.08) 0%, transparent 60%)',
                    zIndex: 1,
                    pointerEvents: 'none',
                    borderRadius: 'inherit',
                  }}
                />
                <ImageWithFallback
                  src={ab.imageUrl}
                  alt="FrameMaxx creative agency team working on marketing campaigns"
                  loading="lazy"
                  style={{ width: '100%', height: 440, objectFit: 'cover', display: 'block', filter: 'brightness(0.85)' }}
                />
              </div>

              {/* Floating Badge 1 — bottom right */}
              <div
                className="fm-about-badge-br"
                style={{
                  position: 'absolute',
                  bottom: -20,
                  right: -20,
                  background: 'rgba(14,14,14,0.95)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid var(--fm-border)',
                  borderRadius: 16,
                  padding: '14px 20px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                  animation: 'floatCard 4s ease-in-out infinite',
                  animationDelay: '-2s',
                }}
              >
                <div style={{ fontFamily: 'var(--ff-display)', fontSize: '1.8rem', fontWeight: 900, background: 'linear-gradient(135deg, var(--fm-gold), var(--fm-gold-lt))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1 }}>
                  {ab.clientsBadge}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--fm-muted)', fontWeight: 500, marginTop: 4 }}>
                  Clients Served
                </div>
              </div>

              {/* Floating Badge 2 — top left */}
              <div
                className="fm-about-badge-tl"
                style={{
                  position: 'absolute',
                  top: -20,
                  left: -20,
                  background: 'rgba(14,14,14,0.95)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid var(--fm-border)',
                  borderRadius: 16,
                  padding: '14px 20px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                  animation: 'floatCard 4s ease-in-out infinite',
                  animationDelay: '0s',
                }}
              >
                <div style={{ fontFamily: 'var(--ff-display)', fontSize: '1.8rem', fontWeight: 900, background: 'linear-gradient(135deg, var(--fm-gold), var(--fm-gold-lt))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1 }}>
                  {ab.yearsBadge}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--fm-muted)', fontWeight: 500, marginTop: 4 }}>
                  Years Experience
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="fm-tag">{ab.badge}</span>
              <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, lineHeight: 1.15, color: 'var(--fm-text)', marginBottom: 20 }}>
                {ab.heading.split('Brands Grow').length > 1
                  ? <>{ab.heading.split('Brands Grow')[0]}<span className="fm-gold">Brands Grow</span></>
                  : ab.heading}
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--fm-muted)', lineHeight: 1.75, marginBottom: 16 }}>
                {ab.body1}
              </p>
              <p style={{ fontSize: '1rem', color: 'var(--fm-muted)', lineHeight: 1.75, marginBottom: 32 }}>
                {ab.body2}
              </p>

              {/* Pillars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {pillars.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <motion.div
                      key={p.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="fm-about-pillar"
                    >
                      <div
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 12,
                          background: 'rgba(201,168,76,0.08)',
                          border: '1px solid var(--fm-border)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={20} color="var(--fm-gold)" strokeWidth={1.5} />
                      </div>
                      <div>
                        <div
                          style={{
                            fontFamily: 'var(--ff-display)',
                            fontSize: '0.95rem',
                            fontWeight: 700,
                            color: 'var(--fm-text)',
                            marginBottom: 3,
                          }}
                        >
                          {p.title}
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--fm-muted)', lineHeight: 1.5 }}>
                          {p.desc}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" style={{ padding: '100px 0', background: 'var(--fm-bg)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            style={{ textAlign: 'center', marginBottom: 72 }}
          >
            <span className="fm-tag">How It Works</span>
            <h2
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                color: 'var(--fm-text)',
                marginBottom: 16,
              }}
            >
              Our <span className="fm-gold">Process</span>
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--fm-muted)', maxWidth: 520, margin: '0 auto' }}>
              From our first call to a thriving campaign — here's how we make it happen.
            </p>
          </motion.div>

          <div style={{ position: 'relative' }}>
            {/* Connector Line */}
            <div className="fm-process-line" />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
                gap: 24,
              }}
            >
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  style={{
                    textAlign: 'center',
                    padding: '40px 20px 32px',
                    position: 'relative',
                  }}
                >
                  {/* Step Number */}
                  <div
                    style={{
                      fontFamily: 'var(--ff-display)',
                      fontSize: '3rem',
                      fontWeight: 900,
                      background: 'linear-gradient(135deg, var(--fm-gold), var(--fm-gold-lt))',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      lineHeight: 1,
                      marginBottom: 20,
                      display: 'inline-block',
                      position: 'relative',
                    }}
                  >
                    {step.num}
                    {/* Connector Dot */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: -22,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--fm-gold), var(--fm-gold-lt))',
                        boxShadow: '0 0 16px rgba(201,168,76,0.5)',
                        border: '2px solid var(--fm-bg)',
                      }}
                    />
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--ff-display)',
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      color: 'var(--fm-text)',
                      marginBottom: 10,
                      marginTop: 28,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.875rem',
                      color: 'var(--fm-muted)',
                      lineHeight: 1.65,
                    }}
                  >
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: '100px 0',
          background: 'var(--fm-bg-2)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 40% 50%, rgba(201,168,76,0.07) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            maxWidth: 700,
            margin: '0 auto',
            padding: '0 24px',
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <h2
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 900,
                lineHeight: 1.15,
                color: 'var(--fm-text)',
                marginBottom: 18,
                letterSpacing: '-0.5px',
              }}
            >
              Let's Start Your{' '}
              <span className="fm-gold">Growth Journey</span>
            </h2>
            <p
              style={{
                fontSize: '1rem',
                color: 'var(--fm-muted)',
                lineHeight: 1.75,
                marginBottom: 36,
              }}
            >
              Book a free strategy call and let's figure out how FrameMaxx can take your brand to
              the next level — no commitment required.
            </p>
            <Link
              to="/contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'linear-gradient(135deg, var(--fm-gold-dk), var(--fm-gold), var(--fm-gold-lt))',
                color: '#0d0d0d',
                padding: '16px 36px',
                borderRadius: 9999,
                fontFamily: 'var(--ff-display)',
                fontWeight: 700,
                fontSize: '1rem',
                textDecoration: 'none',
                boxShadow: '0 4px 24px rgba(201,168,76,0.3)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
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
              Book a Free Call <ArrowRight size={16} strokeWidth={2.5} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}