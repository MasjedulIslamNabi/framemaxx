import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { MotionValue, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Globe,
  Megaphone,
  Minus,
  Pause,
  Play,
  Plus,
  Share2,
  Sparkles,
  Video,
} from 'lucide-react';
import { SEO } from '../SEO';
import { HeroTechTicker } from '../HeroTechTicker';
import { useContent } from '../context/ContentContext';
import heroWaves from '../../../assets/hero-waves.webp';
import homeBackgroundVideo from '../../../assets/home-background.mp4';
import proofSectionBackgroundVideo from '../../../assets/proof-section-background.mp4';
import videographyImage from '../../../assets/service-videography.webp';
import advertisingImage from '../../../assets/service-advertising.webp';
import socialMediaImage from '../../../assets/service-social-media.webp';
import webDevelopmentImage from '../../../assets/service-web-development.webp';
import logoDesignImage from '../../../assets/service-logo-design.webp';
import processDiscoverImage from '../../../assets/process-discover.webp';
import processDirectImage from '../../../assets/process-direct.webp';
import processDeliverImage from '../../../assets/process-deliver.webp';
import closingBackgroundVideo from '../../../assets/closing-background.mp4';
import servicesShowcaseVideo from '../../../assets/services-showcase.mp4';
import servicesShowcasePoster from '../../../assets/services-showcase-poster.webp';
import servicesShowcaseBackgroundVideo from '../../../assets/services-showcase-background.mp4';
import faqVideo from '../../../assets/faq-video.mp4';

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
      initial={reduceMotion ? false : { opacity: 0, y: 34 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

const services = [
  {
    number: '01',
    title: 'Videography',
    text: 'Clear, polished videos for your brand, products, events, and social channels.',
    to: '/services#videography',
    icon: Video,
    image: videographyImage,
    tone: 'amber',
  },
  {
    number: '02',
    title: 'Ad Creation',
    text: 'Focused creative and campaign support for the platforms your customers use.',
    to: '/services#ads',
    icon: Megaphone,
    image: advertisingImage,
    tone: 'coral',
  },
  {
    number: '03',
    title: 'Social Media',
    text: 'Content planning, creation, posting, and community management made simple.',
    to: '/services#social',
    icon: Share2,
    image: socialMediaImage,
    tone: 'violet',
  },
  {
    number: '04',
    title: 'Web Development',
    text: 'Responsive websites that are easy to use, quick to load, and built to grow.',
    to: '/services#web',
    icon: Globe,
    image: webDevelopmentImage,
    tone: 'cyan',
  },
  {
    number: '05',
    title: 'Logo Design',
    text: 'Distinct, flexible identities with every file your business needs.',
    to: '/services#logo',
    icon: Sparkles,
    image: logoDesignImage,
    tone: 'emerald',
  },
];

const process = [
  {
    number: '01',
    label: 'Discovery',
    title: 'Understand what matters',
    text: 'We learn how your business works, who you need to reach, and what success should look like.',
    image: processDiscoverImage,
    tone: 'amber',
  },
  {
    number: '02',
    label: 'Direction',
    title: 'Define the right path',
    text: 'Together, we agree on the priorities, creative direction, deliverables, timeline, and next steps.',
    image: processDirectImage,
    tone: 'blue',
  },
  {
    number: '03',
    label: 'Delivery',
    title: 'Create, refine, launch',
    text: 'We build the work, share progress clearly, refine the details with you, and deliver it ready to use.',
    image: processDeliverImage,
    tone: 'green',
  },
];

function ButtonLink({
  to,
  children,
  secondary = false,
}: {
  to: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link to={to} className={secondary ? 'ref-button ref-button--secondary' : 'ref-button'}>
      {children}
      <ArrowUpRight size={16} strokeWidth={1.8} />
    </Link>
  );
}

function HeroSection() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Hero Copy: as you scroll down, zooms out and flies up FAST
  const copyScale = useTransform(scrollYProgress, [0, 0.18], [1, 0.65]);
  const copyY = useTransform(scrollYProgress, [0, 0.18], [0, -180]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  // Brand Showcase ("Built for ambitious brands"):
  // Zooms full screen with scroll animation
  const showcaseScale = useTransform(scrollYProgress, [0, 0.24, 0.6], [0.84, 1.0, 1.06]);
  const showcaseY = useTransform(scrollYProgress, [0, 0.24], [100, -25]);
  const showcaseOpacity = useTransform(scrollYProgress, [0, 0.12], [0.55, 1]);

  return (
    <section className="ref-hero" ref={heroRef}>
      {!reduceMotion && (
        <video
          className="ref-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={homeBackgroundVideo} type="video/mp4" />
        </video>
      )}
      <div className="ref-hero-video-overlay" aria-hidden="true" />
      <motion.div
        className="ref-container ref-hero-copy"
        style={{
          scale: reduceMotion ? 1 : copyScale,
          y: reduceMotion ? 0 : copyY,
          opacity: reduceMotion ? 1 : copyOpacity,
          transformOrigin: 'center top',
          willChange: 'transform, opacity',
        }}
      >
        <h1>Scale Your Brand<br />To The Maxx</h1>
        <p>
          One focused team for video, advertising, social media, websites, and identity.
          Clear work, thoughtful strategy, and support that fits your next stage.
        </p>
        <ButtonLink to="/contact">Start a project</ButtonLink>
        <HeroTechTicker />
      </motion.div>

      <motion.div
        className="ref-showcase-shell"
        style={{
          scale: reduceMotion ? 1 : showcaseScale,
          y: reduceMotion ? 0 : showcaseY,
          opacity: reduceMotion ? 1 : showcaseOpacity,
          transformOrigin: 'center top',
          willChange: 'transform, opacity',
        }}
      >
        <div className="ref-showcase">
          <div className="ref-showcase-content">
            <div className="ref-showcase-copy">
              <span className="ref-eyebrow ref-eyebrow--green">Built for ambitious brands</span>
              <h2>
                Scale Your Brand
                <br />
                <span>To The Maxx</span>
              </h2>
              <p>
                Creative work and practical marketing support, brought together by one focused team.
              </p>
              <div className="ref-showcase-actions">
                <span>Explore services</span>
                <span>Book a free call</span>
              </div>
              <div className="ref-showcase-stats">
                <div><strong>12+</strong><span>clients served</span></div>
                <div><strong>30+</strong><span>projects delivered</span></div>
                <div><strong>5</strong><span>core services</span></div>
              </div>
            </div>

            <div className="ref-performance-card">
              <div className="ref-performance-top">
                <div>
                  <span>Campaign overview</span>
                  <strong>Steady growth</strong>
                </div>
                <BarChart3 size={20} />
              </div>
              {[
                ['Reach', '84%'],
                ['Engagement', '72%'],
                ['Conversion', '61%'],
              ].map(([label, value], index) => (
                <div className="ref-performance-row" key={label}>
                  <div><span>{label}</span><strong>{value}</strong></div>
                  <div className="ref-performance-track">
                    <span style={{ width: `${[84, 72, 61][index]}%` }} />
                  </div>
                </div>
              ))}
              <div className="ref-performance-note">
                <Check size={14} />
                Clear reporting. No guesswork.
              </div>
            </div>
          </div>
          <img className="ref-showcase-waves" src={heroWaves} alt="" />
        </div>
      </motion.div>
    </section>
  );
}

function ProofCard() {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  // When scrolling in: expands to 1.0 (full size)
  // When active in view (0.32 - 0.55): remains full size (1.0)
  // When scrolling down past the box (0.55 - 1.0): zooms out smoothly down to 0.62 (compact card size)
  // When scrolling up: zooms back in big to 1.0
  const cardScale = useTransform(
    scrollYProgress,
    [0, 0.32, 0.55, 1],
    [0.94, 1.0, 1.0, 0.62]
  );

  const cardOpacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.85, 1],
    [0.82, 1.0, 1.0, 0.68]
  );

  return (
    <motion.div
      ref={cardRef}
      className="ref-proof-card"
      style={{
        scale: reduceMotion ? 1 : cardScale,
        opacity: reduceMotion ? 1 : cardOpacity,
        transformOrigin: 'center center',
        willChange: 'transform',
      }}
    >
      <div className="ref-proof-copy">
        <span className="ref-eyebrow ref-eyebrow--green">Less noise. More momentum.</span>
        <h2 className="ref-section-title">Creative work that stays connected to the goal.</h2>
        <p>
          We keep communication direct, decisions clear, and every deliverable tied to what your business needs next.
        </p>
        <ButtonLink to="/portfolio" secondary>See our work</ButtonLink>
      </div>
      <div className="ref-proof-metrics">
        <div><strong>12+</strong><span>brands supported</span></div>
        <div><strong>30+</strong><span>projects completed</span></div>
        <div><strong>5</strong><span>services, one team</span></div>
        <div><strong>1:1</strong><span>direct collaboration</span></div>
      </div>
    </motion.div>
  );
}

function FlyingChar({
  char,
  progress,
  start,
  end,
}: {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const y = useTransform(progress, [start, end], [55, 0]);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const scale = useTransform(progress, [start, end], [0.65, 1]);
  const rotateX = useTransform(progress, [start, end], [40, 0]);

  return (
    <motion.span
      style={{
        display: 'inline-block',
        y,
        opacity,
        scale,
        rotateX,
        transformOrigin: '50% 100%',
        willChange: 'transform, opacity',
      }}
    >
      {char}
    </motion.span>
  );
}

function FlyingText({
  text,
  progress,
  range,
  className,
  as: Component = 'span',
}: {
  text: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
  as?: 'h2' | 'p' | 'span';
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <Component className={className}>{text}</Component>;
  }

  const [rangeStart, rangeEnd] = range;
  const totalLength = text.length;
  // Overlap window so each character has smooth flight duration
  const overlap = (rangeEnd - rangeStart) * 0.22;
  const availableSpan = rangeEnd - rangeStart - overlap;

  // Split into words to prevent breaking words across line wraps
  const words = text.split(' ');
  let charCounter = 0;

  return (
    <Component className={className} style={{ perspective: 1000 }}>
      {words.map((word, wordIdx) => {
        const wordChars = word.split('');
        const wordElement = (
          <span
            key={`word-${wordIdx}`}
            style={{
              display: 'inline-block',
              whiteSpace: 'nowrap',
              transformStyle: 'preserve-3d',
            }}
          >
            {wordChars.map((char, cIdx) => {
              const charIndex = charCounter++;
              const start = rangeStart + (charIndex / totalLength) * availableSpan;
              const end = start + overlap;
              return (
                <FlyingChar
                  key={`c-${wordIdx}-${cIdx}`}
                  char={char}
                  progress={progress}
                  start={start}
                  end={end}
                />
              );
            })}
          </span>
        );

        if (wordIdx < words.length - 1) {
          charCounter++;
        }

        return (
          <span key={`w-wrap-${wordIdx}`}>
            {wordElement}
            {wordIdx < words.length - 1 && (
              <span style={{ display: 'inline-block' }}>{'\u00A0'}</span>
            )}
          </span>
        );
      })}
    </Component>
  );
}

function ProcessSectionHead() {
  const reduceMotion = useReducedMotion();
  const headRef = useRef<HTMLDivElement>(null);

  const fullHeading = 'A clear process from first conversation to launch.';
  const fullCopy =
    'Three focused stages keep the work moving, the decisions clear, and you involved at every important moment.';

  const { scrollYProgress } = useScroll({
    target: headRef,
    offset: ['start 0.95', 'center 0.25'],
  });

  // Smooth damped spring for unhurried, steady, and gradual character flying animation
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 32,
    stiffness: 75,
    mass: 0.5,
    restDelta: 0.0005,
  });

  const y = useTransform(smoothProgress, [0, 0.35], [40, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.12], [0, 1]);

  return (
    <motion.div
      ref={headRef}
      className="ref-section-head ref-process-head-animated"
      style={{
        y: reduceMotion ? 0 : y,
        opacity: reduceMotion ? 1 : opacity,
        willChange: 'transform, opacity',
      }}
    >
      <div>
        <span className="ref-eyebrow">How we work</span>
        <FlyingText
          as="h2"
          className="ref-section-title"
          text={fullHeading}
          progress={smoothProgress}
          range={[0.04, 0.55]}
        />
      </div>
      <FlyingText
        as="p"
        className="ref-section-copy"
        text={fullCopy}
        progress={smoothProgress}
        range={[0.42, 0.95]}
      />
    </motion.div>
  );
}

function ProcessCards() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 900);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Left card: in place, then slides out to the left and fades as you scroll past (0.48 -> 0.88)
  const leftX = useTransform(scrollYProgress, [0, 0.48, 0.88], ['0%', '0%', '-160%']);
  const leftRotate = useTransform(scrollYProgress, [0, 0.48, 0.88], [-4.5, -4.5, -18]);
  const leftOpacity = useTransform(scrollYProgress, [0, 0.48, 0.78, 0.88], [1, 1, 0.5, 0]);

  // Right card: in place, then slides out to the right and fades as you scroll past (0.48 -> 0.88)
  const rightX = useTransform(scrollYProgress, [0, 0.48, 0.88], ['0%', '0%', '160%']);
  const rightRotate = useTransform(scrollYProgress, [0, 0.48, 0.88], [4.5, 4.5, 18]);
  const rightOpacity = useTransform(scrollYProgress, [0, 0.48, 0.78, 0.88], [1, 1, 0.5, 0]);

  // Middle card: in place (a bit up), then zooms out small as you scroll past (0.48 -> 0.88)
  const middleScale = useTransform(scrollYProgress, [0, 0.48, 0.88], [1.02, 1.02, 0.56]);
  const middleY = useTransform(scrollYProgress, [0, 0.48, 0.88], [-24, -24, 8]);
  const middleOpacity = useTransform(scrollYProgress, [0, 0.48, 0.82, 0.92], [1, 1, 0.85, 0.65]);

  return (
    <div className="ref-process-interactive" ref={containerRef}>
      <div className="ref-process-stage ref-process-stage--trio">
        {process.map((step, index) => {
          const isActive = activeIndex === index;
          const positionClass = index === 0 ? 'card-left' : index === 1 ? 'card-middle' : 'card-right';

          const cardStyle = (() => {
            if (reduceMotion || isMobile) {
              return {
                scale: isActive ? 1.02 : 1,
                zIndex: isActive ? 3 : 1,
              };
            }
            if (index === 0) {
              return {
                x: leftX,
                rotate: leftRotate,
                opacity: leftOpacity,
                y: 14,
                zIndex: isActive ? 3 : 1,
                transformOrigin: 'center bottom',
                willChange: 'transform',
              };
            }
            if (index === 1) {
              return {
                scale: middleScale,
                y: middleY,
                opacity: middleOpacity,
                rotate: 0,
                zIndex: 4,
                transformOrigin: 'center center',
                willChange: 'transform',
              };
            }
            return {
              x: rightX,
              rotate: rightRotate,
              opacity: rightOpacity,
              y: 14,
              zIndex: isActive ? 3 : 1,
              transformOrigin: 'center bottom',
              willChange: 'transform',
            };
          })();

          return (
            <motion.article
              key={step.title}
              className={`ref-process-card ref-process-card--${step.tone} ref-process-card--${positionClass}${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(index)}
              style={cardStyle}
              tabIndex={0}
              role="button"
              aria-label={`Select: ${step.title}`}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  setActiveIndex(index);
                }
              }}
            >
              {/* Running circle animated border for each card */}
              {!reduceMotion && (
                <div className="ref-process-card-border-circle" aria-hidden="true" />
              )}
              <div className="ref-process-card-inner">
                <div className="ref-process-media">
                  <img src={step.image} alt={step.title} loading="lazy" />
                </div>
                <div className="ref-process-body">
                  <div className="ref-process-body-top">
                    <span className="ref-process-label">{step.label}</span>
                    {isActive && (
                      <span className="ref-process-active-tag">Active Stage</span>
                    )}
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>

                {isActive && (
                  <div className="ref-process-card-glow" aria-hidden="true" />
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

function FAQ() {
  const { content } = useContent();
  const [open, setOpen] = useState<number | null>(content.faq[0]?.id ?? null);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" className="ref-section ref-faq">
      <div className="ref-container">
        <Reveal className="ref-section-head ref-faq-head">
          <div>
            <span className="ref-eyebrow">Questions, answered</span>
            <h2 className="ref-section-title">A clear start makes better work.</h2>
          </div>
          <div>
            <p className="ref-section-copy">
              A few quick answers about working with FrameMaxx. If your question is not here, send us a message.
            </p>
            <ButtonLink to="/contact" secondary>Ask a question</ButtonLink>
          </div>
        </Reveal>

        <div className="ref-faq-content">
          <div className="ref-faq-list">
            {content.faq.slice(0, 5).map((item, index) => {
              const isOpen = open === item.id;
              return (
                <motion.div
                  className="ref-faq-item"
                  key={item.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.16 }}
                  transition={{ duration: 0.55, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button onClick={() => setOpen(isOpen ? null : item.id)} aria-expanded={isOpen}>
                    <span>{item.q}</span>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                  {isOpen && <p>{item.a}</p>}
                </motion.div>
              );
            })}
          </div>

          {!reduceMotion && (
            <div className="ref-faq-media">
              <video
                className="ref-faq-video"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                tabIndex={-1}
              >
                <source src={faqVideo} type="video/mp4" />
              </video>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ShowcaseVideo() {
  const reduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  // Start small (0.76) and smoothly zoom big (1.06) as you scroll down
  const frameScale = useTransform(scrollYProgress, [0, 0.55, 1], [0.76, 1.06, 1.06]);
  const innerVideoScale = useTransform(scrollYProgress, [0, 0.55, 1], [1.0, 1.06, 1.06]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <motion.div
      className="ref-services-showcase-frame"
      ref={frameRef}
      style={{
        scale: reduceMotion ? 1 : frameScale,
        transformOrigin: 'center center',
        willChange: 'transform',
      }}
    >
      <div
        className="ref-services-showcase-media"
        onClick={togglePlay}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            togglePlay();
          }
        }}
        style={{ cursor: 'pointer' }}
        aria-label={isPlaying ? 'Pause showcase video' : 'Play showcase video'}
      >
        {reduceMotion ? (
          <img src={servicesShowcasePoster} alt="FrameMaxx creative production showcase" />
        ) : (
          <>
            <motion.video
              ref={videoRef}
              style={{ scale: innerVideoScale, willChange: 'transform' }}
              muted
              loop
              playsInline
              preload="metadata"
              poster={servicesShowcasePoster}
              aria-label="FrameMaxx creative production showcase"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              <source src={servicesShowcaseVideo} type="video/mp4" />
            </motion.video>
            <div className={`ref-showcase-play-overlay${isPlaying ? ' is-playing' : ''}`}>
              <div className="ref-showcase-play-button">
                {isPlaying ? (
                  <Pause size={26} fill="currentColor" />
                ) : (
                  <Play size={26} fill="currentColor" style={{ marginLeft: 3 }} />
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}

function ServicesSectionHead() {
  const reduceMotion = useReducedMotion();
  const headRef = useRef<HTMLDivElement>(null);

  const fullHeading = 'Specialist services. One connected team.';
  const fullCopy =
    'Engage us for a focused project or build a complete creative partnership. Every scope is shaped around your goals, priorities, and stage of growth.';

  const [headingText, setHeadingText] = useState(reduceMotion ? fullHeading : '');
  const [copyText, setCopyText] = useState(reduceMotion ? fullCopy : '');
  const [cursorTarget, setCursorTarget] = useState<'heading' | 'copy' | 'none'>(
    reduceMotion ? 'none' : 'heading'
  );

  const { scrollYProgress } = useScroll({
    target: headRef,
    offset: ['start 0.95', 'center -0.05'],
  });

  // Smooth damped spring for unhurried, slow, and gradual character typing
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 42,
    stiffness: 48,
    mass: 0.8,
    restDelta: 0.0005,
  });

  const y = useTransform(smoothProgress, [0, 0.3], [50, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.12], [0, 1]);

  useEffect(() => {
    if (reduceMotion) {
      setHeadingText(fullHeading);
      setCopyText(fullCopy);
      setCursorTarget('none');
      return;
    }

    const updateTyping = (latest: number) => {
      // Heading types slowly and smoothly across expanded scroll distance
      const hProgress = Math.min(Math.max((latest - 0.02) / (0.42 - 0.02), 0), 1);
      const hCount = Math.floor(hProgress * fullHeading.length);
      setHeadingText(fullHeading.slice(0, hCount));

      // Paragraph copy follows at an unhurried, slow and graceful pace
      const cProgress = Math.min(Math.max((latest - 0.38) / (0.95 - 0.38), 0), 1);
      const cCount = Math.floor(cProgress * fullCopy.length);
      setCopyText(fullCopy.slice(0, cCount));

      if (hProgress < 1) {
        setCursorTarget('heading');
      } else if (cProgress < 1) {
        setCursorTarget('copy');
      } else {
        setCursorTarget('none');
      }
    };

    updateTyping(smoothProgress.get());
    const unsubscribe = smoothProgress.on('change', updateTyping);
    return () => unsubscribe();
  }, [smoothProgress, reduceMotion]);

  return (
    <motion.div
      ref={headRef}
      className="ref-section-head ref-services-head-animated"
      style={{
        y: reduceMotion ? 0 : y,
        opacity: reduceMotion ? 1 : opacity,
        willChange: 'transform, opacity',
      }}
    >
      <div>
        <span className="ref-eyebrow">Integrated creative services</span>
        <h2 className="ref-section-title">
          {headingText || (reduceMotion ? fullHeading : '\u00A0')}
          {cursorTarget === 'heading' && !reduceMotion && (
            <span className="ref-closing-cursor" aria-hidden="true">|</span>
          )}
        </h2>
      </div>
      <p className="ref-section-copy">
        {copyText || (reduceMotion ? fullCopy : '\u00A0')}
        {cursorTarget === 'copy' && !reduceMotion && (
          <span className="ref-closing-cursor" aria-hidden="true">|</span>
        )}
      </p>
    </motion.div>
  );
}

function ClosingSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const fullHeading = 'Ready when you are.';
  const fullParagraph = 'Tell us what you are building, where you are stuck, or what you want to improve.';

  const [headingText, setHeadingText] = useState(reduceMotion ? fullHeading : '');
  const [paragraphText, setParagraphText] = useState(reduceMotion ? fullParagraph : '');
  const [cursorTarget, setCursorTarget] = useState<'heading' | 'paragraph' | 'none'>(reduceMotion ? 'none' : 'heading');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  // Down to up translation and opacity in direct lockstep with scroll
  const contentY = useTransform(scrollYProgress, [0, 0.55], [80, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);

  const buttonY = useTransform(scrollYProgress, [0.55, 0.85], [30, 0]);
  const buttonOpacity = useTransform(scrollYProgress, [0.55, 0.78], [0, 1]);
  const buttonScale = useTransform(scrollYProgress, [0.55, 0.85], [0.92, 1]);

  useEffect(() => {
    if (reduceMotion) {
      setHeadingText(fullHeading);
      setParagraphText(fullParagraph);
      setCursorTarget('none');
      return;
    }

    const updateTyping = (latest: number) => {
      // In direct lockstep with scroll:
      // Heading types from 0.05 to 0.40
      const hProgress = Math.min(Math.max((latest - 0.05) / (0.40 - 0.05), 0), 1);
      const hCount = Math.floor(hProgress * fullHeading.length);
      setHeadingText(fullHeading.slice(0, hCount));

      // Paragraph types from 0.35 to 0.75
      const pProgress = Math.min(Math.max((latest - 0.35) / (0.75 - 0.35), 0), 1);
      const pCount = Math.floor(pProgress * fullParagraph.length);
      setParagraphText(fullParagraph.slice(0, pCount));

      if (hProgress < 1) {
        setCursorTarget('heading');
      } else if (pProgress < 1) {
        setCursorTarget('paragraph');
      } else {
        setCursorTarget('none');
      }
    };

    updateTyping(scrollYProgress.get());
    const unsubscribe = scrollYProgress.on('change', updateTyping);
    return () => unsubscribe();
  }, [scrollYProgress, reduceMotion]);

  return (
    <section className="ref-closing" ref={sectionRef}>
      {!reduceMotion && (
        <video
          className="ref-closing-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={closingBackgroundVideo} type="video/mp4" />
        </video>
      )}
      <div className="ref-closing-video-overlay" aria-hidden="true" />
      <motion.div
        className="ref-container ref-closing-content"
        style={{
          y: reduceMotion ? 0 : contentY,
          opacity: reduceMotion ? 1 : contentOpacity,
          willChange: 'transform, opacity',
        }}
      >
        <span className="ref-eyebrow">Your next chapter</span>
        <h2>
          {headingText || (reduceMotion ? fullHeading : '\u00A0')}
          {cursorTarget === 'heading' && !reduceMotion && (
            <span className="ref-closing-cursor" aria-hidden="true">|</span>
          )}
        </h2>
        <p>
          {paragraphText || (reduceMotion ? fullParagraph : '\u00A0')}
          {cursorTarget === 'paragraph' && !reduceMotion && (
            <span className="ref-closing-cursor" aria-hidden="true">|</span>
          )}
        </p>
        <motion.div
          style={{
            y: reduceMotion ? 0 : buttonY,
            opacity: reduceMotion ? 1 : buttonOpacity,
            scale: reduceMotion ? 1 : buttonScale,
            display: 'inline-block',
            willChange: 'transform, opacity',
          }}
        >
          <ButtonLink to="/contact">Let&apos;s talk</ButtonLink>
        </motion.div>
      </motion.div>
    </section>
  );
}

export function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <SEO
        title="FrameMaxx | Scale Your Brand To The Maxx"
        description="FrameMaxx brings videography, advertising, social media, web development, and logo design together for growing brands."
        keywords="marketing agency, videography, ad creation, social media management, web development, logo design"
      />

      <HeroSection />

      <section className="ref-section ref-services">
        {!reduceMotion && (
          <video
            className="ref-services-showcase-background"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            onLoadedMetadata={(event) => {
              event.currentTarget.defaultPlaybackRate = 0.3;
              event.currentTarget.playbackRate = 0.3;
            }}
            onPlay={(event) => {
              event.currentTarget.playbackRate = 0.3;
            }}
          >
            <source src={servicesShowcaseBackgroundVideo} type="video/mp4" />
          </video>
        )}
        <div className="ref-services-showcase-background-overlay" aria-hidden="true" />
        <div className="ref-container">
          <Reveal className="ref-services-showcase">
            <ShowcaseVideo />
          </Reveal>

          <ServicesSectionHead />

          <Reveal className="ref-service-list">
            <div className="ref-service-track">
              {[false, true].map((duplicate) => (
                <div
                  className="ref-service-group"
                  key={duplicate ? 'duplicate' : 'primary'}
                  aria-hidden={duplicate || undefined}
                >
                  {services.map((service) => {
                    const Icon = service.icon;
                    return (
                      <div className="ref-service-item" key={`${duplicate ? 'copy-' : ''}${service.number}`}>
                        <Link
                          to={service.to}
                          className={`ref-service-row ref-service-row--${service.tone}`}
                          tabIndex={duplicate ? -1 : undefined}
                        >
                          <div className="ref-service-media">
                            <img src={service.image} alt="" loading="lazy" />
                            <div className="ref-service-card-top">
                              <span className="ref-service-number">{service.number}</span>
                              <span className="ref-service-icon"><Icon size={21} strokeWidth={1.5} /></span>
                            </div>
                          </div>
                          <div className="ref-service-card-body">
                            <h3>{service.title}</h3>
                            <p>{service.text}</p>
                            <span className="ref-service-action">
                              Explore service
                              <ArrowRight size={16} strokeWidth={1.5} />
                            </span>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ref-section ref-proof">
        {!reduceMotion && (
          <video
            className="ref-proof-section-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            onLoadedMetadata={(event) => {
              event.currentTarget.defaultPlaybackRate = 0.55;
              event.currentTarget.playbackRate = 0.55;
            }}
          >
            <source src={proofSectionBackgroundVideo} type="video/mp4" />
          </video>
        )}
        <div className="ref-proof-section-overlay" aria-hidden="true" />
        <div className="ref-container">
          <ProofCard />
        </div>
      </section>

      <section className="ref-section ref-process">
        <div className="ref-container">
          <ProcessSectionHead />
          <ProcessCards />
        </div>
      </section>

      <FAQ />

      <ClosingSection />
    </>
  );
}
