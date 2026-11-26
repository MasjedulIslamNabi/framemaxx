import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router';
import { Target, Clapperboard, ShieldCheck, ArrowRight, Compass, Rocket, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useResponsive } from '../useResponsive';
import { SEO } from '../SEO';
import { useContent } from '../context/ContentContext';
import aboutStoryBackground from '../../../assets/about-story-background.jpg';
import aboutProcessBackground from '../../../assets/about-process-background.jpg';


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

function AboutProcessCards() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="ref-about-process-stage">
      {steps.map((step, index) => {
        const isActive = activeIndex === index;
        return (
          <motion.article
            key={step.num}
            className={`ref-process-card ref-about-process-card${isActive ? ' is-active' : ''}`}
            onClick={() => setActiveIndex(index)}
            layout={!reduceMotion}
            initial={false}
            animate={
              reduceMotion
                ? {}
                : {
                    scale: isActive ? 1.03 : 0.97,
                    opacity: isActive ? 1 : 0.78,
                    y: isActive ? 0 : 6,
                  }
            }
            transition={{
              type: 'spring',
              stiffness: 280,
              damping: 26,
            }}
            tabIndex={0}
            role="button"
            aria-label={`Select step ${step.num}: ${step.title}`}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setActiveIndex(index);
              }
            }}
          >
            {!reduceMotion && (
              <div className="ref-process-card-border-circle" aria-hidden="true" />
            )}
            <div className="ref-process-card-inner ref-about-card-inner">
              <div className="ref-about-card-header">
                <div className="ref-process-number-wrap">
                  <span className="ref-process-number">{step.num}</span>
                  {!reduceMotion && (
                    <span className="ref-process-circle-running" aria-hidden="true" />
                  )}
                </div>
              </div>

              <div className="ref-about-card-body">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>

              {isActive && (
                <div className="ref-process-card-glow" aria-hidden="true" />
              )}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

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
      {/* About Story */}
      <section
        id="about"
        style={{
          padding: 'clamp(140px, 16vw, 170px) 0 100px',
          background: 'var(--fm-bg-2)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Story Background Image Texture */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        >
          <img
            src={aboutStoryBackground}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              opacity: 0.38,
              filter: 'brightness(0.7) contrast(1.15) saturate(0.9)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to bottom, var(--fm-bg-2) 0%, rgba(9, 9, 9, 0.6) 25%, rgba(9, 9, 9, 0.72) 75%, var(--fm-bg-2) 100%), radial-gradient(ellipse at 50% 50%, rgba(5, 5, 5, 0.35) 0%, rgba(5, 5, 5, 0.82) 85%)',
            }}
          />
        </div>

        {/* BG Glow */}
        <div
          style={{
            position: 'absolute',
            top: -200,
            right: -200,
            width: 700,
            height: 700,
            background: 'radial-gradient(ellipse at center, rgba(55, 198, 139, 0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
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
              <span className="ref-eyebrow">{ab.badge}</span>
              <h2
                className="ref-section-title"
                style={{
                  fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                  lineHeight: 1.05,
                  margin: '18px 0 20px',
                }}
              >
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
      <section
        id="process"
        style={{
          padding: '110px 0',
          background: 'var(--fm-bg)',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid var(--fm-border2)',
        }}
      >
        {/* Process Background Texture (horizontal beam) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        >
          <img
            src={aboutProcessBackground}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              opacity: 0.48,
              filter: 'brightness(0.8) contrast(1.18)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to bottom, var(--fm-bg) 0%, rgba(5, 5, 5, 0.42) 22%, rgba(5, 5, 5, 0.58) 78%, var(--fm-bg) 100%), radial-gradient(ellipse at 50% 50%, rgba(201, 168, 76, 0.04) 0%, rgba(5, 5, 5, 0.45) 85%)',
            }}
          />
        </div>

        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            style={{ textAlign: 'center', marginBottom: 72 }}
          >
            <span className="ref-eyebrow" style={{ justifyContent: 'center' }}>How It Works</span>
            <h2
              className="ref-section-title"
              style={{
                margin: '18px auto 14px',
                fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
              }}
            >
              Our <span className="fm-gold">Process</span>
            </h2>
            <p className="ref-section-copy" style={{ margin: '0 auto', maxWidth: 520 }}>
              From our first call to a thriving campaign — here's how we make it happen.
            </p>
          </motion.div>

          <AboutProcessCards />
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