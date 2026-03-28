import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Home } from 'lucide-react';
import { SEO } from '../SEO';

export function NotFound() {
  return (
    <>
      <SEO
        title="404 — Page Not Found | FrameMaxx"
        description="The page you're looking for doesn't exist. Head back to FrameMaxx and explore our marketing services."
      />

      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--fm-bg)',
          position: 'relative',
          overflow: 'hidden',
          padding: '120px 24px',
        }}
      >
        {/* Grid BG */}
        <div className="fm-hero-grid" />

        {/* Glow */}
        <div
          style={{
            position: 'absolute',
            top: '30%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 600,
            height: 600,
            background:
              'radial-gradient(ellipse at center, rgba(201,168,76,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
            maxWidth: 560,
          }}
        >
          {/* 404 Number */}
          <div
            style={{
              fontFamily: 'var(--ff-display)',
              fontSize: 'clamp(6rem, 18vw, 12rem)',
              fontWeight: 900,
              lineHeight: 1,
              background:
                'linear-gradient(135deg, var(--fm-gold-dk) 0%, var(--fm-gold) 50%, var(--fm-gold-lt) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: 8,
              opacity: 0.85,
            }}
          >
            404
          </div>

          <h1
            style={{
              fontFamily: 'var(--ff-display)',
              fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              fontWeight: 800,
              color: 'var(--fm-text)',
              marginBottom: 16,
              lineHeight: 1.2,
            }}
          >
            Page Not Found
          </h1>

          <p
            style={{
              fontSize: '1rem',
              color: 'var(--fm-muted)',
              lineHeight: 1.75,
              marginBottom: 40,
              maxWidth: 400,
              margin: '0 auto 40px',
            }}
          >
            The page you're looking for doesn't exist or has been moved. Let's
            get you back on track.
          </p>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background:
                  'linear-gradient(135deg, var(--fm-gold-dk), var(--fm-gold), var(--fm-gold-lt))',
                color: '#0d0d0d',
                padding: '14px 28px',
                borderRadius: 9999,
                fontFamily: 'var(--ff-display)',
                fontWeight: 700,
                fontSize: '0.95rem',
                textDecoration: 'none',
                boxShadow: '0 4px 24px rgba(201,168,76,0.3)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                (e.currentTarget as HTMLElement).style.boxShadow =
                  '0 8px 32px rgba(201,168,76,0.45)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow =
                  '0 4px 24px rgba(201,168,76,0.3)';
              }}
            >
              <Home size={16} strokeWidth={2.5} />
              Back to Home
            </Link>

            <Link
              to="/contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'transparent',
                color: 'var(--fm-text)',
                padding: '14px 28px',
                borderRadius: 9999,
                fontFamily: 'var(--ff-display)',
                fontWeight: 600,
                fontSize: '0.95rem',
                textDecoration: 'none',
                border: '1px solid rgba(255,255,255,0.12)',
                transition: 'border-color 0.2s ease, color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--fm-gold)';
                (e.currentTarget as HTMLElement).style.color = 'var(--fm-gold-lt)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.12)';
                (e.currentTarget as HTMLElement).style.color = 'var(--fm-text)';
              }}
            >
              Contact Us <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
