import { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Video, Megaphone, Share2, Globe, Sparkles, Check, ArrowRight } from 'lucide-react';
import { useResponsive } from '../useResponsive';
import { SEO } from '../SEO';
import videographyImage from '../../../assets/service-videography.webp';
import advertisingImage from '../../../assets/service-advertising.webp';
import socialMediaImage from '../../../assets/service-social-media.webp';
import webDevelopmentImage from '../../../assets/service-web-development.webp';
import logoDesignImage from '../../../assets/service-logo-design.webp';

const serviceDetails = {
  videography: {
    desc1: 'We create polished videos that explain what you do and show your brand at its best.',
    desc2: 'We can help with planning, filming, editing, and delivery for web, ads, events, or social media.',
    features: ['Brand and company videos', 'Product videos', 'Reels, TikToks, and Shorts', 'Event coverage', 'Editing and colour correction'],
  },
  ads: {
    desc1: 'We create clear ads designed around your offer, audience, and campaign goal.',
    desc2: 'You get help with the message, visuals, platform setup, testing, and regular performance reviews.',
    features: ['Facebook and Instagram ads', 'Google and YouTube ads', 'Ad copy and creative', 'Audience and campaign setup', 'Testing and reporting'],
  },
  social: {
    desc1: 'We help your brand stay active online with useful content and a consistent schedule.',
    desc2: 'Choose the level of support you need, from planning and design to posting and community replies.',
    features: ['Content planning', 'Post and caption creation', 'Scheduling and publishing', 'Comment and message support', 'Monthly performance summary'],
  },
  web: {
    desc1: 'We design and build responsive websites that are clear, fast, and easy for visitors to use.',
    desc2: 'Every site is shaped around your business, from a focused landing page to a complete company website.',
    features: ['Business and portfolio websites', 'Landing pages', 'Online stores', 'Mobile-friendly design', 'SEO and performance basics'],
  },
  logo: {
    desc1: 'We create a logo that fits your business and works across websites, social media, packaging, and print.',
    desc2: 'The final package includes practical variations and files so your brand stays consistent everywhere.',
    features: ['Logo concepts', 'Primary and alternate versions', 'Colour and type recommendations', 'Social profile assets', 'SVG, PNG, and print-ready files'],
  },
};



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

/* ─── Service Section (Sticky Stacking Card) ─── */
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
  image: string;
  tone: 'amber' | 'coral' | 'violet' | 'cyan' | 'emerald';
  reversed?: boolean;
  index: number;
  total: number;
}

const toneStyles: Record<string, { bg: string; border: string; glow: string }> = {
  amber: {
    bg: 'linear-gradient(175deg, #181105 0%, #0d0903 45%, #060401 100%)',
    border: 'rgba(232, 166, 60, 0.35)',
    glow: 'radial-gradient(ellipse 70% 50% at 85% 50%, rgba(232, 166, 60, 0.12) 0%, transparent 70%)',
  },
  coral: {
    bg: 'linear-gradient(175deg, #1c0a07 0%, #100604 45%, #070201 100%)',
    border: 'rgba(240, 91, 70, 0.35)',
    glow: 'radial-gradient(ellipse 70% 50% at 15% 50%, rgba(240, 91, 70, 0.12) 0%, transparent 70%)',
  },
  violet: {
    bg: 'linear-gradient(175deg, #160724 0%, #0c0414 45%, #050109 100%)',
    border: 'rgba(180, 87, 255, 0.35)',
    glow: 'radial-gradient(ellipse 70% 50% at 85% 50%, rgba(180, 87, 255, 0.12) 0%, transparent 70%)',
  },
  cyan: {
    bg: 'linear-gradient(175deg, #051624 0%, #030d15 45%, #01050a 100%)',
    border: 'rgba(52, 178, 255, 0.35)',
    glow: 'radial-gradient(ellipse 70% 50% at 15% 50%, rgba(52, 178, 255, 0.12) 0%, transparent 70%)',
  },
  emerald: {
    bg: 'linear-gradient(175deg, #051a10 0%, #030f09 45%, #010603 100%)',
    border: 'rgba(55, 198, 139, 0.35)',
    glow: 'radial-gradient(ellipse 70% 50% at 85% 50%, rgba(55, 198, 139, 0.12) 0%, transparent 70%)',
  },
};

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
  image,
  tone,
  reversed,
  index,
  total,
}: ServiceSectionProps) {
  const { isTablet } = useResponsive();
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  // Track scroll progress while this card is pinned at top: 0
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  const isLast = index === total - 1;
  // As the next service slides up and overlaps this one, scale down slightly and dim
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.93]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, isLast ? 1 : 0.7, isLast ? 1 : 0.35]);
  const filter = useTransform(scrollYProgress, [0, 1], ['brightness(1)', isLast ? 'brightness(1)' : 'brightness(0.6)']);

  const currentTone = toneStyles[tone] || toneStyles.amber;

  return (
    <section
      ref={cardRef}
      id={id}
      style={{
        position: isTablet ? 'relative' : 'sticky',
        top: 0,
        zIndex: 10 + index * 10,
        minHeight: isTablet ? 'auto' : '100vh',
        height: isTablet ? 'auto' : '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: isTablet ? '80px 0 60px' : '110px 0 50px',
        background: currentTone.bg,
        borderTop: index > 0 ? `1px solid ${currentTone.border}` : 'none',
        borderRadius: isTablet ? '0' : index > 0 ? '28px 28px 0 0' : '0',
        boxShadow: index > 0
          ? '0 -35px 80px rgba(0, 0, 0, 0.95), 0 -1px 0 rgba(201, 168, 76, 0.3)'
          : 'none',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* Tone Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: currentTone.glow,
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />

      <motion.div
        style={{
          scale: reduceMotion || isTablet ? 1 : scale,
          opacity: reduceMotion || isTablet ? 1 : opacity,
          filter: reduceMotion || isTablet ? 'none' : filter,
          transformOrigin: 'center 40%',
          width: '100%',
          maxWidth: 1240,
          margin: '0 auto',
          padding: '0 24px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr',
            gap: isTablet ? 40 : 72,
            alignItems: 'center',
          }}
        >
          {/* Content Column */}
          <div style={{ order: !isTablet && reversed ? 2 : 1 }}>
            <div
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: isTablet ? '4rem' : '5.5rem',
                fontWeight: 900,
                background: 'linear-gradient(135deg, var(--fm-gold), var(--fm-gold-lt))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1,
                marginBottom: 10,
                opacity: 0.5,
              }}
            >
              {num}
            </div>

            <span className="ref-eyebrow">{tag}</span>
            <h2
              className="ref-section-title"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                lineHeight: 1.05,
                margin: '18px 0 20px',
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
                <li
                  key={f}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 0 }}
                >
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: 'rgba(201, 168, 76, 0.12)',
                      border: '1px solid rgba(201, 168, 76, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Check size={13} color="var(--fm-gold)" strokeWidth={2.5} />
                  </div>
                  <span style={{ fontSize: '0.94rem', color: '#dededb', lineHeight: 1.5 }}>{f}</span>
                </li>
              ))}
            </ul>

            <PrimaryBtn to="/contact">{ctaLabel}</PrimaryBtn>
          </div>

          {/* Visual Showcase Card */}
          <div style={{ order: !isTablet && reversed ? 1 : 2 }}>
            <div className={`fm-sviz-card fm-sviz-card--${tone}`}>
              <div className="fm-sviz-media">
                <img src={image} alt="" loading="lazy" />
                <div className="fm-sviz-icon">
                  <IconComponent size={34} color="currentColor" strokeWidth={1.3} />
                </div>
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
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ─── Page ─── */
export function Services() {
  const reduceMotion = useReducedMotion();
  const svc = (id: keyof typeof serviceDetails) => serviceDetails[id];

  return (
    <>
      <SEO
        title="Our Services | Videography, Ads, Social Media & More"
        description="Explore FrameMaxx's 5 powerful marketing services: cinema-quality videography, high-converting ad creation, social media management, web development, and logo design."
        keywords="videography, ad creation, social media management, web development, logo design, marketing services"
      />

      {/* ── Sticky Stacking Services Deck ── */}
      <div className="fm-services-deck" style={{ position: 'relative' }}>
        <ServiceSection
          id="videography"
          num="01"
          tag="Videography"
          title={<>Professional <span className="fm-gold">Video Production</span></>}
          desc1={svc('videography').desc1}
          desc2={svc('videography').desc2}
          features={svc('videography').features}
          ctaLabel="Discuss a Video"
          stats={[{ value: 'Brand', label: 'Stories' }, { value: 'Product', label: 'Content' }, { value: 'Social', label: 'Clips' }]}
          IconComponent={Video}
          image={videographyImage}
          tone="amber"
          index={0}
          total={5}
        />

        <ServiceSection
          id="ads"
          num="02"
          tag="Ad Creation"
          title={<>Clear, Focused <span className="fm-gold">Ad Campaigns</span></>}
          desc1={svc('ads').desc1}
          desc2={svc('ads').desc2}
          features={svc('ads').features}
          ctaLabel="Discuss Your Ads"
          stats={[{ value: 'Meta', label: 'Ads' }, { value: 'Google', label: 'Ads' }, { value: 'YouTube', label: 'Ads' }]}
          IconComponent={Megaphone}
          image={advertisingImage}
          tone="coral"
          reversed
          index={1}
          total={5}
        />

        <ServiceSection
          id="social"
          num="03"
          tag="Social Media Management"
          title={<>Consistent <span className="fm-gold">Social Media</span></>}
          desc1={svc('social').desc1}
          desc2={svc('social').desc2}
          features={svc('social').features}
          ctaLabel="Plan Your Content"
          stats={[{ value: 'Plan', label: 'Content' }, { value: 'Create', label: 'Posts' }, { value: 'Manage', label: 'Channels' }]}
          IconComponent={Share2}
          image={socialMediaImage}
          tone="violet"
          index={2}
          total={5}
        />

        <ServiceSection
          id="web"
          num="04"
          tag="Web Development"
          title={<>Useful, Modern <span className="fm-gold">Websites</span></>}
          desc1={svc('web').desc1}
          desc2={svc('web').desc2}
          features={svc('web').features}
          ctaLabel="Discuss Your Website"
          stats={[{ value: 'Fast', label: 'Loading' }, { value: 'Mobile', label: 'Friendly' }, { value: 'SEO', label: 'Ready' }]}
          IconComponent={Globe}
          image={webDevelopmentImage}
          tone="cyan"
          reversed
          index={3}
          total={5}
        />

        <ServiceSection
          id="logo"
          num="05"
          tag="Logo Design"
          title={<>A Logo That <span className="fm-gold">Fits Your Brand</span></>}
          desc1={svc('logo').desc1}
          desc2={svc('logo').desc2}
          features={svc('logo').features}
          ctaLabel="Discuss Your Logo"
          stats={[{ value: 'Primary', label: 'Logo' }, { value: 'Alternate', label: 'Versions' }, { value: 'Source', label: 'Files' }]}
          IconComponent={Sparkles}
          image={logoDesignImage}
          tone="emerald"
          index={4}
          total={5}
        />
      </div>

      {/* Value CTA */}
      <section style={{ padding: '100px 0', background: 'var(--fm-bg-2)', position: 'relative', zIndex: 60, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.07) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.04) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 700, margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 35 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ amount: 0.3, once: false }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="ref-eyebrow" style={{ justifyContent: 'center' }}>Our Promise</span>
            <h2
              className="ref-section-title"
              style={{
                margin: '18px auto 16px',
                fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
              }}
            >
              Clear Work. <span className="fm-gold">Honest Pricing.</span>
            </h2>
            <p className="ref-section-copy" style={{ margin: '0 auto 36px', maxWidth: 580 }}>
              Tell us what you need and we will recommend a practical scope, timeline, and price. You will know what is included before work begins.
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
