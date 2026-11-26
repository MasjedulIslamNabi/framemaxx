import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { postersData, PosterItem } from '../../data/postersData';
import postsBackgroundVideo from '../../../assets/posts-background.mp4';

export function PostersSection() {
  const [selectedPoster, setSelectedPoster] = useState<PosterItem | null>(null);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPoster(null);
    };
    if (selectedPoster) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedPoster]);

  const currentIndex = selectedPoster
    ? postersData.findIndex((p) => p.id === selectedPoster.id)
    : -1;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      setSelectedPoster(postersData[currentIndex - 1]);
    } else {
      setSelectedPoster(postersData[postersData.length - 1]);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex < postersData.length - 1) {
      setSelectedPoster(postersData[currentIndex + 1]);
    } else {
      setSelectedPoster(postersData[0]);
    }
  };

  return (
    <section
      id="posters"
      className="ref-section ref-posters-section"
      style={{
        position: 'relative',
        padding: 'clamp(140px, 16vw, 170px) 0 110px',
        background: 'transparent',
        minHeight: '100vh',
      }}
    >
      {/* Fixed Atmospheric Background Video — stays pinned on scroll */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
        aria-hidden="true"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            opacity: 0.28,
            filter: 'brightness(0.6) contrast(1.18)',
          }}
        >
          <source src={postsBackgroundVideo} type="video/mp4" />
        </video>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(5, 5, 5, 0.6) 0%, rgba(5, 5, 5, 0.38) 20%, rgba(5, 5, 5, 0.5) 80%, rgba(5, 5, 5, 0.95) 100%), radial-gradient(circle at 50% 30%, rgba(201, 168, 76, 0.03) 0%, rgba(5, 5, 5, 0.55) 85%)',
          }}
        />
      </div>

      <div
        className="ref-container"
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 24px',
        }}
      >
        {/* Posters Grid */}
        <div
          className="fm-posters-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 28,
            alignItems: 'start',
          }}
        >
          {postersData.map((poster, index) => (
            <motion.article
              key={poster.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              className="fm-poster-card"
              onClick={() => setSelectedPoster(poster)}
              style={{
                position: 'relative',
                borderRadius: 20,
                overflow: 'hidden',
                background: 'rgba(13, 13, 13, 0.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65)',
                cursor: 'zoom-in',
                transition: 'border-color 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(201, 168, 76, 0.55)';
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow =
                  '0 24px 50px rgba(0, 0, 0, 0.75), 0 0 35px rgba(201, 168, 76, 0.18)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(0, 0, 0, 0.55)';
              }}
            >
              {/* Poster Image Frame */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  overflow: 'hidden',
                  background: '#0a0a0a',
                }}
              >
                <img
                  src={poster.image}
                  alt={poster.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="fm-poster-img"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedPoster(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              background: 'rgba(5, 5, 5, 0.94)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedPoster(null)}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: 24,
                right: 24,
                zIndex: 10001,
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <X size={20} />
            </button>

            {/* Prev Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous poster"
              style={{
                position: 'absolute',
                left: 20,
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10001,
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'rgba(15, 15, 15, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronLeft size={24} />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next poster"
              style={{
                position: 'absolute',
                right: 20,
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10001,
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'rgba(15, 15, 15, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronRight size={24} />
            </button>

            {/* Modal Dialog Content */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: 820,
                width: '100%',
                maxHeight: '92vh',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 22,
                overflow: 'hidden',
                background: '#0e0e0e',
                border: '1px solid rgba(201, 168, 76, 0.35)',
                boxShadow: '0 30px 80px rgba(0, 0, 0, 0.85), 0 0 50px rgba(201, 168, 76, 0.18)',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  maxHeight: '85vh',
                  overflow: 'hidden',
                  background: '#050505',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={selectedPoster.image}
                  alt={selectedPoster.title}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '85vh',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
