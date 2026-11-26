import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Send, CheckCircle, AlertCircle, Facebook } from 'lucide-react';
import { useResponsive } from '../useResponsive';
import { SEO } from '../SEO';
import { useContent } from '../context/ContentContext';
import contactBg from '../../../assets/contact-background.mp4';

// ─────────────────────────────────────────────────────────────
// Formspree endpoint — receives submissions and forwards to
// framemaxx26@gmail.com. No server-side key needed.
// ─────────────────────────────────────────────────────────────
const FORMSPREE_URL = 'https://formspree.io/f/mqegelgn';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message?: string;
}

const services = [
  'Videography',
  'Ad Creation',
  'Social Media Managing',
  'Web Development',
  'Logo Design',
  'Multiple Services',
];

const budgets = [
  'Under $500',
  '$500 – $1,000',
  '$1,000 – $2,500',
  '$2,500 – $5,000',
  '$5,000+',
  'Not sure yet',
];

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
    <path d="M12.031 2.054a10.024 10.024 0 0 0-8.5 15.222L2 22l4.908-1.503a10.008 10.008 0 0 0 5.122 1.4h.004a10 10 0 0 0 10-10 10.038 10.038 0 0 0-10-9.843zm0 18.067a8.318 8.318 0 0 1-4.246-1.16l-.304-.18-3.16.966.845-3.08-.198-.316A8.344 8.344 0 0 1 3.668 12.06c0-4.636 3.773-8.408 8.414-8.408A8.444 8.444 0 0 1 20.468 12c.003 4.63-3.766 8.4-8.398 8.4h-.039zm4.616-6.297c-.253-.127-1.496-.738-1.728-.823-.231-.084-.4-.127-.568.127-.169.253-.653.823-.8 1-.148.17-.294.19-.547.063-.253-.127-1.066-.393-2.03-1.25-.75-.668-1.258-1.494-1.406-1.748-.148-.254-.016-.391.11-.518.114-.114.253-.295.378-.444.127-.147.169-.253.253-.422.084-.17.042-.317-.02-.444-.064-.127-.568-1.373-.778-1.878-.205-.494-.413-.427-.568-.435l-.485-.008c-.169 0-.444.064-.675.317-.231.253-.886.866-.886 2.11s.907 2.45 1.034 2.62c.127.168 1.785 2.726 4.325 3.823.604.26 1.075.416 1.442.531.606.19 1.157.163 1.593.1.488-.072 1.496-.61 1.706-1.199.212-.59.212-1.096.148-1.199-.064-.105-.232-.17-.485-.295z" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.79a8.18 8.18 0 0 0 4.78 1.52V6.86a4.85 4.85 0 0 1-1.01-.17z" />
  </svg>
);

const FacebookIcon = () => <Facebook size={18} />;

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const { isTablet } = useResponsive();
  const { content } = useContent();
  const ci = content.contact;
  const [searchParams] = useSearchParams();
  const planParam = searchParams.get('plan') || '';

  const getInitialService = () => {
    if (planParam.includes('social')) return 'Social Media Managing';
    if (planParam.includes('portfolio') || planParam.includes('business')) return 'Web Development';
    if (planParam.includes('logo')) return 'Logo Design';
    return '';
  };

  const [form, setForm] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    service: getInitialService(),
    budget: planParam.includes('social') ? '$500 – $1,000' : '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2)
      newErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Please enter a valid email address.';
    if (!form.service) newErrors.service = 'Please select a service.';
    if (!form.message.trim() || form.message.trim().length < 10)
      newErrors.message = 'Please tell us a bit more (at least 10 characters).';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    try {
      // Sanitize: trim all string values before sending
      const sanitized = {
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        service: form.service,
        budget: form.budget,
        message: form.message.trim(),
      };

      const payload = {
        name: sanitized.fullName,
        email: sanitized.email,
        phone: sanitized.phone || 'Not provided',
        service: sanitized.service,
        budget: sanitized.budget || 'Not specified',
        message: sanitized.message,
        _subject: `[FrameMaxx] New Inquiry — ${sanitized.fullName} (${sanitized.service})`,
        _replyto: sanitized.email,
      };

      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus('success');
        setForm({ fullName: '', email: '', phone: '', service: '', budget: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setErrors({});
  };

  return (
    <>
      <SEO
        title="Contact FrameMaxx"
        description="Get in touch with FrameMaxx for your video production, ad creation, social media management, web development, logo design, and more. Reach us via WhatsApp, email, or our contact form."
        keywords="FrameMaxx, contact, video production, ad creation, social media management, web development, logo design, inquiry, FrameMaxx website"
      />
      {/* Contact Content */}
      <section
        id="contact"
        style={{
          padding: 'clamp(140px, 16vw, 170px) 0 100px',
          background: 'var(--fm-bg-2)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Video Background */}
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
            opacity: 0.18,
            zIndex: 0,
            pointerEvents: 'none',
          }}
        >
          <source src={contactBg} type="video/mp4" />
        </video>
        {/* Gradient overlay for readability */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, var(--fm-bg-2) 0%, transparent 20%, transparent 80%, var(--fm-bg-2) 100%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isTablet ? '1fr' : '1fr 1.4fr',
              gap: isTablet ? 48 : 60,
              alignItems: 'start',
            }}
          >
            {/* LEFT: Info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                className="ref-section-title"
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
                  lineHeight: 1.05,
                  margin: '0 0 16px',
                }}
              >
                Reach Out <span className="fm-gold">Directly</span>
              </h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--fm-muted)', lineHeight: 1.75, marginBottom: 32 }}>
                We respond to all queries. Drop us a message via WhatsApp for the quickest response,
                or write us an email.
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 36 }}>
                <a
                  href={ci.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-btn-wa"
                >
                  <WhatsAppIcon />
                  Chat on WhatsApp
                </a>
                <a href={`mailto:${ci.email}`} className="fm-btn-email">
                  <Mail size={20} />
                  Email Us Directly
                </a>
              </div>

              {/* Contact Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
                {[
                  { icon: Mail, label: 'Email Address', value: ci.email, href: `mailto:${ci.email}` },
                  { icon: Phone, label: 'WhatsApp / Phone', value: ci.phone, href: ci.whatsapp },
                  { icon: MapPin, label: 'Location', value: 'Available Worldwide — Remote Base', href: null },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 14,
                        padding: '16px 18px',
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid var(--fm-border2)',
                        borderRadius: 14,
                      }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 11,
                          background: 'rgba(201,168,76,0.08)',
                          border: '1px solid var(--fm-border)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={18} color="var(--fm-gold)" strokeWidth={1.5} />
                      </div>
                      <div>
                        <div
                          style={{
                            fontFamily: 'var(--ff-display)',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            color: 'var(--fm-muted)',
                            marginBottom: 4,
                            letterSpacing: '0.3px',
                          }}
                        >
                          {item.label}
                        </div>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            style={{
                              fontSize: '0.9rem',
                              color: 'var(--fm-text)',
                              textDecoration: 'none',
                              fontWeight: 500,
                              transition: 'color 0.2s ease',
                            }}
                            onMouseEnter={(e) =>
                              ((e.target as HTMLElement).style.color = 'var(--fm-gold-lt)')
                            }
                            onMouseLeave={(e) =>
                              ((e.target as HTMLElement).style.color = 'var(--fm-text)')
                            }
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span style={{ fontSize: '0.9rem', color: 'var(--fm-text)', fontWeight: 500 }}>
                            {item.value}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div style={{ display: 'flex', gap: 10 }}>
                <a href={ci.instagram} target="_blank" rel="noopener noreferrer" className="fm-social-btn" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
                <a href={ci.facebook} target="_blank" rel="noopener noreferrer" className="fm-social-btn" aria-label="Facebook">
                  <FacebookIcon />
                </a>
                <a href={ci.whatsapp} target="_blank" rel="noopener noreferrer" className="fm-social-btn" aria-label="WhatsApp">
                  <WhatsAppIcon />
                </a>
              </div>
            </motion.div>

            {/* RIGHT: Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                style={{
                  background: 'var(--fm-card)',
                  border: '1px solid var(--fm-border)',
                  borderRadius: 24,
                  padding: '40px 36px',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <AnimatePresence mode="wait">
                  {/* ── SUCCESS STATE ── */}
                  {status === 'success' && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        padding: '40px 20px',
                        gap: 20,
                      }}
                    >
                      <div
                        style={{
                          width: 72,
                          height: 72,
                          borderRadius: '50%',
                          background: 'rgba(201,168,76,0.1)',
                          border: '1px solid var(--fm-gold)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <CheckCircle size={34} color="var(--fm-gold)" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3
                          style={{
                            fontFamily: 'var(--ff-display)',
                            fontSize: '1.4rem',
                            fontWeight: 800,
                            color: 'var(--fm-text)',
                            marginBottom: 10,
                          }}
                        >
                          Message Sent!
                        </h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--fm-muted)', lineHeight: 1.7, maxWidth: 320 }}>
                          Your message has been delivered to our inbox. We'll get back to you within
                          <span className="fm-gold"> 24 hours</span>.
                        </p>
                      </div>
                      <button
                        onClick={resetForm}
                        style={{
                          marginTop: 8,
                          padding: '12px 28px',
                          borderRadius: 10,
                          border: '1px solid var(--fm-border)',
                          background: 'transparent',
                          color: 'var(--fm-muted)',
                          fontFamily: 'var(--ff-display)',
                          fontWeight: 600,
                          fontSize: '0.9rem',
                          cursor: 'pointer',
                          transition: 'border-color 0.2s, color 0.2s',
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor = 'var(--fm-gold)';
                          (e.currentTarget as HTMLElement).style.color = 'var(--fm-gold)';
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor = 'var(--fm-border)';
                          (e.currentTarget as HTMLElement).style.color = 'var(--fm-muted)';
                        }}
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  )}

                  {/* ── ERROR STATE ── */}
                  {status === 'error' && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        padding: '40px 20px',
                        gap: 20,
                      }}
                    >
                      <div
                        style={{
                          width: 72,
                          height: 72,
                          borderRadius: '50%',
                          background: 'rgba(239,68,68,0.08)',
                          border: '1px solid rgba(239,68,68,0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <AlertCircle size={34} color="#f87171" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3
                          style={{
                            fontFamily: 'var(--ff-display)',
                            fontSize: '1.3rem',
                            fontWeight: 800,
                            color: 'var(--fm-text)',
                            marginBottom: 10,
                          }}
                        >
                          Something went wrong
                        </h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--fm-muted)', lineHeight: 1.7, maxWidth: 300 }}>
                          The message couldn't be sent. Please try again or reach us directly on{' '}
                          <a href="https://wa.me/8801816730348" style={{ color: 'var(--fm-gold)', textDecoration: 'none' }}>
                            WhatsApp
                          </a>.
                        </p>
                      </div>
                      <button
                        onClick={resetForm}
                        style={{
                          marginTop: 8,
                          padding: '12px 28px',
                          borderRadius: 10,
                          border: '1px solid rgba(239,68,68,0.3)',
                          background: 'transparent',
                          color: '#f87171',
                          fontFamily: 'var(--ff-display)',
                          fontWeight: 600,
                          fontSize: '0.9rem',
                          cursor: 'pointer',
                        }}
                      >
                        Try Again
                      </button>
                    </motion.div>
                  )}

                  {/* ── FORM STATE ── */}
                  {(status === 'idle' || status === 'sending') && (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Form Header */}
                      <div style={{ marginBottom: 28 }}>
                        <h3
                          style={{
                            fontFamily: 'var(--ff-display)',
                            fontSize: '1.3rem',
                            fontWeight: 800,
                            color: 'var(--fm-text)',
                            marginBottom: 8,
                          }}
                        >
                          Send Us a Message
                        </h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--fm-muted)', lineHeight: 1.6 }}>
                          Fill out the form and we'll email you back within 24 hours.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} noValidate>
                        {/* ── Honeypot: hidden from real users, trips bots ── */}
                        <input
                          type="checkbox"
                          name="botcheck"
                          style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
                          tabIndex={-1}
                          aria-hidden="true"
                        />

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                          {/* Full Name + Phone row */}
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr',
                              gap: 16,
                            }}
                          >
                            <div>
                              <label style={labelStyle}>
                                Full Name <span style={{ color: '#ef4444' }}>*</span>
                              </label>
                              <input
                                type="text"
                                name="fullName"
                                value={form.fullName}
                                onChange={handleChange}
                                placeholder="Your Name"
                                className={`fm-input${errors.fullName ? ' error' : ''}`}
                                autoComplete="name"
                                maxLength={100}
                              />
                              {errors.fullName && <ErrorMsg>{errors.fullName}</ErrorMsg>}
                            </div>
                            <div>
                              <label style={labelStyle}>Phone / WhatsApp</label>
                              <input
                                type="tel"
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                placeholder="+1 234 567 8900"
                                className="fm-input"
                                autoComplete="tel"
                                maxLength={30}
                              />
                            </div>
                          </div>

                          {/* Email */}
                          <div>
                            <label style={labelStyle}>
                              Email Address <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={form.email}
                              onChange={handleChange}
                              placeholder="email@example.com"
                              className={`fm-input${errors.email ? ' error' : ''}`}
                              autoComplete="email"
                              maxLength={100}
                            />
                            {errors.email && <ErrorMsg>{errors.email}</ErrorMsg>}
                          </div>

                          {/* Service + Budget row */}
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr',
                              gap: 16,
                            }}
                          >
                            <div>
                              <label style={labelStyle}>
                                Service Interested In <span style={{ color: '#ef4444' }}>*</span>
                              </label>
                              <select
                                name="service"
                                value={form.service}
                                onChange={handleChange}
                                className={`fm-input${errors.service ? ' error' : ''}`}
                              >
                                <option value="">Select a service…</option>
                                {services.map((s) => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                ))}
                              </select>
                              {errors.service && <ErrorMsg>{errors.service}</ErrorMsg>}
                            </div>
                            <div>
                              <label style={labelStyle}>Budget Range</label>
                              <select
                                name="budget"
                                value={form.budget}
                                onChange={handleChange}
                                className="fm-input"
                              >
                                <option value="">Select budget…</option>
                                {budgets.map((b) => (
                                  <option key={b} value={b}>
                                    {b}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          {/* Message */}
                          <div>
                            <label style={labelStyle}>
                              Tell Us About Your Goals <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <textarea
                              name="message"
                              value={form.message}
                              onChange={handleChange}
                              rows={5}
                              placeholder="Tell us about your business, current challenges, and what you'd like to achieve…"
                              className={`fm-input${errors.message ? ' error' : ''}`}
                              style={{ resize: 'vertical' }}
                              maxLength={5000}
                            />
                            {errors.message && <ErrorMsg>{errors.message}</ErrorMsg>}
                          </div>

                          {/* Submit */}
                          <button
                            type="submit"
                            disabled={status === 'sending'}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: 10,
                              background:
                                status === 'sending'
                                  ? 'rgba(201,168,76,0.5)'
                                  : 'linear-gradient(135deg, var(--fm-gold-dk), var(--fm-gold), var(--fm-gold-lt))',
                              color: '#0d0d0d',
                              padding: '16px 28px',
                              borderRadius: 12,
                              fontFamily: 'var(--ff-display)',
                              fontWeight: 700,
                              fontSize: '1rem',
                              border: 'none',
                              cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                              boxShadow: '0 4px 24px rgba(201,168,76,0.3)',
                              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                              width: '100%',
                            }}
                            onMouseEnter={(e) => {
                              if (status !== 'sending') {
                                (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                                (e.currentTarget as HTMLElement).style.boxShadow =
                                  '0 8px 32px rgba(201,168,76,0.4)';
                              }
                            }}
                            onMouseLeave={(e) => {
                              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                              (e.currentTarget as HTMLElement).style.boxShadow =
                                '0 4px 24px rgba(201,168,76,0.3)';
                            }}
                          >
                            {status === 'sending' ? (
                              <>
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                                  style={{
                                    width: 18,
                                    height: 18,
                                    border: '2px solid rgba(0,0,0,0.2)',
                                    borderTopColor: '#0d0d0d',
                                    borderRadius: '50%',
                                  }}
                                />
                                Sending…
                              </>
                            ) : (
                              <>
                                <Send size={18} strokeWidth={2} />
                                Send Message
                              </>
                            )}
                          </button>

                          <p style={{ fontSize: '0.78rem', color: 'var(--fm-dim)', textAlign: 'center', marginTop: -8 }}>
                            We'll reply to your email within 24 hours.
                          </p>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontFamily: 'var(--ff-display)',
  fontSize: '0.85rem',
  fontWeight: 600,
  color: 'var(--fm-muted)',
  marginBottom: 8,
  letterSpacing: '0.2px',
};

function ErrorMsg({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        display: 'block',
        fontSize: '0.8rem',
        color: '#f87171',
        marginTop: 6,
        fontWeight: 500,
      }}
    >
      {children}
    </span>
  );
}