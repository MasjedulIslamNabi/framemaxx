import { useState } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Globe,
  Info,
  Package,
  Rocket,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { SEO } from '../SEO';
import pricingBg from '../../../assets/pricing-background.mp4';
import addonsBackground from '../../../assets/addons-background.jpg';

/* ─── Reveal helper ─── */
function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Data ─── */
const portfolioPlans = [
  {
    id: 'portfolio-starter',
    name: 'Starter',
    price: '৳6,000',
    delivery: '2–3 Days',
    features: [
      '1-page website',
      'Responsive design',
      'Contact links',
      'Basic SEO',
    ],
    popular: false,
    cta: 'Get Started',
  },
  {
    id: 'portfolio-standard',
    name: 'Standard',
    price: '৳12,000',
    delivery: '5–7 Days',
    features: [
      '3–5 pages',
      'Project gallery',
      'About & contact form',
      'Responsive design',
      'SEO',
    ],
    popular: true,
    cta: 'Get Started',
  },
  {
    id: 'portfolio-pro',
    name: 'Pro',
    price: '৳20,000',
    delivery: '7–14 Days',
    features: [
      '5–8 pages',
      'Custom design',
      'Case studies',
      'Blog-ready',
      'Speed optimization',
      'Advanced SEO',
    ],
    popular: false,
    cta: 'Get Started',
  },
];

const businessPlans = [
  {
    id: 'business-starter',
    name: 'Starter',
    price: '৳15,000',
    delivery: '5–7 Days',
    features: [
      '3–5 pages',
      'Professional template',
      'Responsive design',
      'Contact form',
      'Google Maps',
      'SEO',
    ],
    popular: false,
    cta: 'Get Started',
  },
  {
    id: 'business',
    name: 'Business',
    price: '৳25,000',
    delivery: '10–14 Days',
    features: [
      '5–8 pages',
      'Custom design',
      'Editable CMS',
      'Lead forms',
      'SEO',
      'Speed optimization',
    ],
    popular: true,
    cta: 'Get Started',
  },
  {
    id: 'business-pro',
    name: 'Business Pro',
    price: '৳40,000',
    delivery: '14–21 Days',
    features: [
      '8–12 pages',
      'Custom UI design',
      'Blog included',
      'Advanced forms',
      'Schema markup',
      'Analytics setup',
    ],
    popular: false,
    cta: 'Get Started',
  },
];

const bundles = [
  {
    id: 'portfolio-launch',
    name: 'Portfolio Launch',
    price: '৳14,500',
    icon: Globe,
    includes: ['Standard Portfolio website', 'Domain registration', 'Hosting setup', 'SSL certificate', 'Email setup'],
    tone: 'cyan',
  },
  {
    id: 'business-launch',
    name: 'Business Launch',
    price: '৳27,500',
    icon: Rocket,
    includes: ['Business Package website', 'Domain registration', 'Hosting setup', 'SSL certificate', 'Email setup'],
    tone: 'gold',
    featured: true,
  },
  {
    id: 'business-launch-pro',
    name: 'Business Launch Pro',
    price: '৳44,000',
    icon: Zap,
    includes: ['Business Pro website', 'Domain registration', 'Hosting setup', 'SSL certificate', 'Email setup', '1 Month Priority Support'],
    tone: 'violet',
  },
];

const addons = [
  { service: 'Social Media Management', price: '৳5,000/month' },
  { service: 'Domain & Hosting Setup', price: '৳3,500' },
  { service: 'Logo Design', price: '৳4,000–৳10,000' },
  { service: 'Bangla + English Website', price: '৳4,000' },
  { service: 'Content Writing', price: '৳1,500/page' },
  { service: 'Additional SEO Optimization', price: '৳5,000' },
  { service: 'Google Business Profile Setup', price: '৳2,500' },
  { service: 'E-commerce Functionality', price: '+৳25,000–৳45,000' },
  { service: 'Monthly Maintenance', price: '৳2,500/month' },
  { service: 'Priority Support', price: '৳4,000/month' },
];

const socialPlans = [
  {
    id: 'social-media-management',
    name: 'Social Media Management',
    price: '৳5,000',
    period: '/month',
    delivery: 'Monthly Retainer',
    features: [
      'Graphic Design',
      'Video Editing',
      'Product Images',
      'Social Media Marketing',
      '12 Social Media Posts',
      '4 Reels / Videos',
      'Captions & Hashtags',
      'Content Scheduling',
      'Page Management',
    ],
    popular: true,
    badge: '🚀 Monthly Growth',
    cta: 'Get Started',
  },
];

const paymentTerms = [
  '50% advance payment required to begin',
  '50% upon project completion',
  '2 revision rounds included in every package',
  'Additional revisions: ৳1,000/round',
  'Rush delivery (under 72 hours): +40% surcharge',
];

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="uiverse-check">
      <path
        fill="currentColor"
        d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z"
        clipRule="evenodd"
        fillRule="evenodd"
      />
    </svg>
  );
}

type Tab = 'portfolio' | 'business' | 'social';

interface PlanItem {
  id: string;
  name: string;
  price: string;
  period?: string;
  delivery?: string;
  features: string[];
  popular?: boolean;
  badge?: string;
  cta?: string;
}

/* ─── Price Card ─── */
function PriceCard({
  plan,
  index,
}: {
  plan: PlanItem;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={`uiverse-card${plan.popular ? ' uiverse-card--popular' : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: 36, scale: 0.97 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {(plan.popular || plan.badge) && (
        <div className="uiverse-badge">
          <Star size={12} strokeWidth={2.5} />
          <span>{plan.badge || 'Most Popular'}</span>
        </div>
      )}

      <div className="uiverse-card-header">
        <span className="uiverse-plan-name">{plan.name}</span>
        {plan.delivery && (
          <span className="uiverse-delivery-tag">
            <Clock size={12} strokeWidth={2} />
            {plan.delivery}
          </span>
        )}
      </div>

      <p className="uiverse-price">
        {plan.price}
        {plan.period && (
          <span
            style={{
              fontSize: '0.95rem',
              color: 'var(--fm-muted)',
              fontWeight: 500,
              marginLeft: 6,
              letterSpacing: 'normal',
            }}
          >
            {plan.period}
          </span>
        )}
      </p>

      <ul className="uiverse-lists">
        {plan.features.map((f) => (
          <li key={f} className="uiverse-list">
            <CheckIcon />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <Link
        to={`/contact?plan=${plan.id}`}
        className={`uiverse-action${plan.popular ? ' uiverse-action--popular' : ''}`}
      >
        {plan.cta || 'Get Started'}
      </Link>
    </motion.div>
  );
}

/* ─── Bundle Card ─── */
function BundleCard({
  bundle,
  index,
}: {
  bundle: (typeof bundles)[0];
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const Icon = bundle.icon;
  return (
    <motion.div
      className={`uiverse-card uiverse-card--bundle${bundle.featured ? ' uiverse-card--popular' : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {bundle.featured && (
        <div className="uiverse-badge">
          <Sparkles size={12} strokeWidth={2.5} />
          <span>Best Value</span>
        </div>
      )}

      <div className="uiverse-card-header">
        <span className="uiverse-plan-name">{bundle.name}</span>
        <span className="uiverse-bundle-icon-wrap">
          <Icon size={16} strokeWidth={1.8} />
        </span>
      </div>

      <p className="uiverse-price">{bundle.price}</p>

      <ul className="uiverse-lists">
        {bundle.includes.map((item) => (
          <li key={item} className="uiverse-list">
            <CheckIcon />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <Link
        to={`/contact?plan=${bundle.id}`}
        className={`uiverse-action${bundle.featured ? ' uiverse-action--popular' : ''}`}
      >
        Get started
      </Link>
    </motion.div>
  );
}

/* ─── Page ─── */
export function Pricing() {
  const [tab, setTab] = useState<Tab>(() => {
    if (typeof window !== 'undefined' && (window.location.hash === '#social' || window.location.search.includes('plan=social'))) {
      return 'social';
    }
    return 'portfolio';
  });
  const reduceMotion = useReducedMotion();

  const plans = tab === 'portfolio' ? portfolioPlans : businessPlans;

  return (
    <>
      <SEO
        title="Pricing & Packages | FrameMaxx"
        description="Transparent pricing for websites, complete launch bundles, and monthly social media management (৳5,000/mo). Starter to Pro packages."
        keywords="website pricing Bangladesh, social media management pricing, portfolio website cost, business website price, digital marketing retainer"
      />

      {/* ── Website Packages (Pricing Section) ── */}
      <section
        id="pricing"
        style={{
          position: 'relative',
          padding: '160px 0 100px',
          background: '#080808',
          overflow: 'hidden',
        }}
      >
        {/* Background Video */}
        {!reduceMotion && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.44,
              filter: 'saturate(0.95) contrast(1.15)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          >
            <source src={pricingBg} type="video/mp4" />
          </video>
        )}
        {/* Soft dark vignette and gradient overlay for readability without washing out the video */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, var(--fm-bg) 0%, rgba(8, 8, 8, 0.45) 15%, rgba(8, 8, 8, 0.45) 85%, var(--fm-bg) 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
          aria-hidden="true"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 25%, rgba(201, 168, 76, 0.06) 0%, transparent 65%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
          aria-hidden="true"
        />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 54 }}>
              <span className="ref-eyebrow" style={{ justifyContent: 'center' }}>Transparent Packages</span>
              <h2
                className="ref-section-title"
                style={{ margin: '18px auto 14px' }}
              >
                Pick your{' '}
                <span className="fm-gold">perfect plan</span>
              </h2>
              <p className="ref-section-copy" style={{ maxWidth: 520, margin: '0 auto 32px' }}>
                Choose between Portfolio, Business websites, or monthly Social Media Management — then pick the tier that fits your scope.
              </p>

              {/* Tab switcher */}
              <div className="fm-price-tabs">
                <button
                  className={`fm-price-tab${tab === 'portfolio' ? ' active' : ''}`}
                  onClick={() => setTab('portfolio')}
                >
                  Portfolio & Personal
                </button>
                <button
                  className={`fm-price-tab${tab === 'business' ? ' active' : ''}`}
                  onClick={() => setTab('business')}
                >
                  Business
                </button>
                <button
                  className={`fm-price-tab${tab === 'social' ? ' active' : ''}`}
                  onClick={() => setTab('social')}
                >
                  🚀 Social Media
                </button>
              </div>
            </div>
          </Reveal>

          {tab === 'social' ? (
            <div style={{ maxWidth: 440, margin: '0 auto', width: '100%' }}>
              <PriceCard plan={socialPlans[0]} index={0} />
            </div>
          ) : (
            <>
              <div className="fm-price-grid">
                {plans.map((plan, i) => (
                  <PriceCard key={plan.id} plan={plan} index={i} />
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: 42 }}>
                <button
                  type="button"
                  className="fm-social-teaser-btn"
                  onClick={() => setTab('social')}
                >
                  <span className="fm-social-teaser-tag">🚀 Monthly Growth</span>
                  <span>Looking for Social Media Management? <strong>৳5,000/month</strong> — View Retainer Plan →</span>
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── Launch Bundles ── */}
      <section
        style={{
          position: 'relative',
          padding: '110px 0',
          background: 'var(--fm-bg-2)',
          borderTop: '1px solid var(--fm-border2)',
          overflow: 'hidden',
        }}
      >
        {/* Background Video for Bundles */}
        {!reduceMotion && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.38,
              filter: 'saturate(0.95) contrast(1.15)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          >
            <source src={pricingBg} type="video/mp4" />
          </video>
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, var(--fm-bg-2) 0%, rgba(8, 8, 8, 0.5) 15%, rgba(8, 8, 8, 0.5) 85%, var(--fm-bg-2) 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
          aria-hidden="true"
        />
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 54 }}>
              <span className="ref-eyebrow" style={{ justifyContent: 'center' }}>
                Complete Launch Bundles
              </span>
              <h2
                className="ref-section-title"
                style={{ margin: '18px auto 14px' }}
              >
                Everything to{' '}
                <span className="fm-gold">go live</span>
              </h2>
              <p className="ref-section-copy" style={{ maxWidth: 480, margin: '0 auto' }}>
                Website + domain + hosting + SSL + email — bundled together and ready to launch.
              </p>
            </div>
          </Reveal>

          <div className="fm-bundle-grid">
            {bundles.map((bundle, i) => (
              <BundleCard key={bundle.id} bundle={bundle} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Add-ons ── */}
      <section
        className="fm-addons-section"
        style={{
          padding: '120px 0',
          background: 'var(--fm-bg)',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid var(--fm-border2)',
        }}
      >
        {/* Background Texture & Glow */}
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
            src={addonsBackground}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 35%',
              opacity: 0.52,
              filter: 'brightness(0.75) contrast(1.18) saturate(1.1)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to bottom, var(--fm-bg) 0%, rgba(5, 5, 5, 0.42) 28%, rgba(5, 5, 5, 0.62) 70%, var(--fm-bg) 100%), radial-gradient(circle at 50% 40%, rgba(201, 168, 76, 0.08) 0%, rgba(5, 5, 5, 0.48) 85%)',
            }}
          />
        </div>

        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 50 }}>
              <span className="ref-eyebrow" style={{ justifyContent: 'center' }}>Additional Services</span>
              <h2
                className="ref-section-title"
                style={{ margin: '18px auto 14px' }}
              >
                Add-ons &{' '}
                <span className="fm-gold">extras</span>
              </h2>
              <p className="ref-section-copy" style={{ maxWidth: 440, margin: '0 auto' }}>
                Bolt on exactly what you need — nothing more.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="fm-addon-table">
              {addons.map((item, i) => (
                <div
                  key={item.service}
                  className={`fm-addon-row${i % 2 === 0 ? '' : ' fm-addon-row--alt'}`}
                >
                  <span className="fm-addon-name">{item.service}</span>
                  <span className="fm-addon-price">{item.price}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Payment Terms ── */}
      <section style={{ padding: '90px 0', background: 'var(--fm-bg-2)', borderTop: '1px solid var(--fm-border2)' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', padding: '0 24px' }}>
          <Reveal>
            <div className="fm-terms-card">
              <div className="fm-terms-header">
                <Info size={20} strokeWidth={1.8} />
                <h3>Payment Terms</h3>
              </div>
              <ul className="fm-terms-list">
                {paymentTerms.map((term) => (
                  <li key={term}>
                    <span className="fm-price-check">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {term}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="fm-cta-banner" style={{ padding: '110px 0', background: 'var(--fm-bg)', position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 65%)',
            pointerEvents: 'none',
          }}
        />
        <Reveal>
          <div style={{ maxWidth: 640, margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <span className="ref-eyebrow" style={{ justifyContent: 'center' }}>Ready to start?</span>
            <h2
              className="ref-section-title"
              style={{
                margin: '20px auto 16px',
                fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
              }}
            >
              Not sure which plan?{' '}
              <span className="fm-gold">Let's talk.</span>
            </h2>
            <p className="ref-section-copy" style={{ margin: '0 auto 36px', maxWidth: 480 }}>
              Tell us about your project and we'll recommend the right package,
              timeline, and price — no commitment needed.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="ref-button">
                Start a project <ArrowUpRight size={15} />
              </Link>
              <a
                href="https://wa.me/8801XXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="fm-btn-wa"
                style={{ fontSize: '0.95rem', padding: '14px 26px' }}
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
