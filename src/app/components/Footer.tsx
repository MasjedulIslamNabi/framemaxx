import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const indexLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/portfolio' },
  { label: 'Posts', to: '/posts' },
  { label: 'About', to: '/about' },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/frame_maxx/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61576426256030' },
];

function HomeAnimatedWordmark() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [canClick, setCanClick] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 26,
    stiffness: 110,
    mass: 0.4,
    restDelta: 0.001,
  });

  // Full-page dark luxury cover rises from bottom to top fast ("end to first")
  const coverY = useTransform(smoothProgress, [0.02, 0.45], ['100%', '0%']);
  const coverOpacity = useTransform(smoothProgress, [0.02, 0.25], [0, 1]);

  // Combined stage (FRAMEMAXX + Contact Now button) rises smoothly from bottom resting to exact middle
  const stageY = useTransform(smoothProgress, [0.05, 0.62], ['28vh', '0vh']);
  const wordmarkScale = useTransform(smoothProgress, [0.08, 0.65], [0.96, 1.04]);

  // "Contact Now" button reveals fast below wordmark and locks together in exact middle
  const buttonY = useTransform(smoothProgress, [0.35, 0.65], [26, 0]);
  const buttonOpacity = useTransform(smoothProgress, [0.35, 0.60], [0, 1]);
  const buttonScale = useTransform(smoothProgress, [0.35, 0.65], [0.92, 1]);

  useEffect(() => {
    const unsub = smoothProgress.on('change', (v) => {
      setCanClick(v > 0.4);
    });
    return () => unsub();
  }, [smoothProgress]);

  if (reduceMotion) {
    return (
      <div className="ref-footer-inner">
        <div className="ref-footer-wordmark" aria-label="FrameMaxx">
          FRAMEMAXX
        </div>
      </div>
    );
  }

  return (
    <div className="ref-footer-wordmark-track" ref={trackRef}>
      <div
        className="ref-footer-wordmark-sticky"
        style={{ pointerEvents: canClick ? 'auto' : 'none' }}
      >
        {/* Full-page cover that elevates up from bottom to top ("full page cover it end to first") */}
        <motion.div
          className="ref-footer-fullpage-curtain"
          style={{
            y: coverY,
            opacity: coverOpacity,
            willChange: 'transform, opacity',
          }}
        >
          <div className="ref-footer-takeover-glow" aria-hidden="true" />
        </motion.div>

        {/* The single, only FRAMEMAXX + Contact Now stage — ends exactly in the middle */}
        <motion.div
          className="ref-footer-wordmark-stage"
          style={{
            y: stageY,
            willChange: 'transform',
          }}
        >
          <motion.div
            className="ref-footer-wordmark ref-footer-wordmark--animated"
            style={{
              scale: wordmarkScale,
              willChange: 'transform',
            }}
            aria-label="FrameMaxx"
          >
            FRAMEMAXX
          </motion.div>

          <motion.div
            className="ref-footer-takeover-action"
            style={{
              y: buttonY,
              opacity: buttonOpacity,
              scale: buttonScale,
              willChange: 'transform, opacity',
            }}
          >
            <Link to="/contact" className="ref-footer-contact-now-btn">
              <span>Contact Now</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export function Footer() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <footer className={`ref-footer${isHome ? ' ref-footer--home' : ''}`}>
      <div className="ref-footer-inner">
        <div className="ref-footer-directory">
          <div className="ref-footer-column">
            <span className="ref-footer-label">Index</span>
            <nav>
              {indexLinks.map((link) => (
                <Link key={link.to} to={link.to}>{link.label}</Link>
              ))}
            </nav>
          </div>

          <div className="ref-footer-column">
            <span className="ref-footer-label">Social</span>
            <div>
              {socialLinks.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="ref-footer-column">
            <span className="ref-footer-label">Contact</span>
            <div>
              <a href="mailto:framemaxx26@gmail.com">framemaxx26@gmail.com</a>
              <a href="tel:+8801816730348">+880 181 673 0348</a>
            </div>
          </div>

          <div className="ref-footer-column">
            <span className="ref-footer-label">Based in</span>
            <div>
              <span>Dhaka, BD · Worldwide</span>
            </div>
          </div>
        </div>

        <div className="ref-footer-meta">
          <span>© {new Date().getFullYear()} FrameMaxx</span>
          <Link to="/contact">Start a project</Link>
        </div>
      </div>

      {/* Exactly ONE "FRAMEMAXX" Wordmark: animated on Home, static on other pages */}
      {isHome ? (
        <HomeAnimatedWordmark />
      ) : (
        <div className="ref-footer-inner">
          <div className="ref-footer-wordmark" aria-label="FrameMaxx">
            FRAMEMAXX
          </div>
        </div>
      )}
    </footer>
  );
}
