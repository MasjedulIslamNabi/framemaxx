import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ExternalLink, ArrowRight, Tag } from 'lucide-react';
import { useResponsive } from '../useResponsive';
import { SEO } from '../SEO';
import { useContent } from '../context/ContentContext';

export function Portfolio() {
  const { isTablet, isMobile } = useResponsive();
  const { content, loading } = useContent();
  const projects = content.projects || [];

  return (
    <>
      <SEO
        title="Our Portfolio | Case Studies & Featured Work"
        description="Explore the cinematic productions, high-performance ad campaigns, and stunning brand identities created by FrameMaxx."
        keywords="marketing portfolio, videography projects, case studies, agency work, brand showcase"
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
            <span className="ref-eyebrow" style={{ justifyContent: 'center' }}>Our Work</span>
            <h1
              className="ref-section-title"
              style={{
                margin: '22px auto 20px',
                fontSize: 'clamp(3rem, 6vw, 4.8rem)',
                lineHeight: 0.95,
              }}
            >
              Case <span className="fm-gold">Studies</span>
            </h1>
            <p
              className="ref-section-copy"
              style={{
                maxWidth: 560,
                margin: '0 auto',
              }}
            >
              A showcase of results-driven marketing, cinematic storytelling, and iconic brand transformations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section style={{ padding: '80px 0 120px', background: 'var(--fm-bg)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '100px 0' }}>
              <div style={{ width: 40, height: 40, border: '3px solid rgba(201,168,76,0.1)', borderTopColor: 'var(--fm-gold)', borderRadius: '50%', margin: '0 auto', animation: 'spin 1s linear infinite' }} />
            </div>
          ) : projects.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '100px 0', background: 'var(--fm-bg-2)', borderRadius: 32, border: '1px solid var(--fm-border2)' }}>
              <p style={{ color: 'var(--fm-muted)', fontSize: '1.1rem' }}>Our featured work is coming soon.</p>
            </div>
          ) : (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: isMobile ? '1fr' : isTablet ? '1fr 1fr' : 'repeat(auto-fill, minmax(380px, 1fr))', 
              gap: 32 
            }}>
              {projects.map((proj, i) => (
                <motion.div
                  key={proj.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                  className="fm-project-card"
                  style={{
                    position: 'relative',
                    borderRadius: 24,
                    overflow: 'hidden',
                    background: 'var(--fm-card)',
                    border: '1px solid var(--fm-border2)',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.3s ease, border-color 0.3s ease',
                  }}
                >
                  {/* Image wrap */}
                  <div style={{ 
                    position: 'relative', 
                    height: 260, 
                    overflow: 'hidden',
                    background: '#111' 
                  }}>
                    <img 
                      src={proj.imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000'} 
                      alt={proj.title}
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                      }}
                    />
                    <div style={{ 
                      position: 'absolute', 
                      top: 16, 
                      left: 16, 
                      zIndex: 2,
                      background: 'rgba(14,14,14,0.85)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      padding: '6px 14px',
                      borderRadius: 9999,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6
                    }}>
                      <Tag size={12} color="var(--fm-gold)" />
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {proj.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: '28px' }}>
                    <h3 style={{ 
                      fontFamily: 'var(--ff-display)', 
                      fontSize: '1.4rem', 
                      fontWeight: 800, 
                      color: 'var(--fm-text)', 
                      marginBottom: 12,
                      lineHeight: 1.2
                    }}>
                      {proj.title}
                    </h3>
                    <p style={{ 
                      fontSize: '0.92rem', 
                      color: 'var(--fm-muted)', 
                      lineHeight: 1.6,
                      marginBottom: 24,
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      minHeight: '4.8em'
                    }}>
                      {proj.description}
                    </p>
                    <div style={{ 
                      marginTop: 'auto',
                      paddingTop: 20,
                      borderTop: '1px solid var(--fm-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--fm-dim)', fontWeight: 600 }}>ID: {proj.id}</span>
                      <button style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: 'var(--fm-gold)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: 8,
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        padding: 0
                      }}>
                        View Details <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Explore Posts Banner */}
          <div style={{ marginTop: 70, textAlign: 'center' }}>
            <Link
              to="/posts"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '14px 28px',
                borderRadius: 9999,
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--fm-border2)',
                color: 'var(--fm-text)',
                fontSize: '0.92rem',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.25s ease',
              }}
            >
              <span>Looking for Social Media Posters & Ad Creatives?</span>
              <span style={{ color: 'var(--fm-gold)', fontWeight: 700 }}>Explore Posts →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '100px 0', background: 'var(--fm-bg-2)', textAlign: 'center' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px' }}>
           <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: '2.5rem', fontWeight: 900, color: 'var(--fm-text)', marginBottom: 20 }}>
            Want to see your brand <span className="fm-gold">featured here?</span>
           </h2>
           <p style={{ color: 'var(--fm-muted)', fontSize: '1.1rem', marginBottom: 40, maxWidth: 540, margin: '0 auto 40px' }}>
             Let's discuss how FrameMaxx can create your next success story.
           </p>
           <a href="/contact" style={{ 
             display: 'inline-flex', alignItems: 'center', gap: 10,
             background: 'linear-gradient(135deg, var(--fm-gold-dk), var(--fm-gold), var(--fm-gold-lt))',
             color: '#0d0d0d', padding: '16px 40px', borderRadius: 9999,
             fontFamily: 'var(--ff-display)', fontWeight: 800, fontSize: '1rem',
             textDecoration: 'none', boxShadow: '0 4px 24px rgba(201,168,76,0.3)'
           }}>
             Book Your Strategy Call <ArrowRight size={18} strokeWidth={2.5} />
           </a>
        </div>
      </section>
    </>
  );
}
