/* =============================================
   main.js — FrameMaxx Interactive JavaScript
   ============================================= */

'use strict';

// ── DOM Ready ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initHeroParticles();
  initCountUpStats();
  initScrollReveal();
  initActiveNavLinks();
  initContactForm();
  initFooterYear();
  initSmoothScroll();
});

/* ── Navbar scroll effect ── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ── Mobile Menu Toggle ── */
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && menu.classList.contains('open')) {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* ── Hero Particles ── */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  // Respect reduced motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const el = document.createElement('div');
    el.className = 'hero-particle';

    const size    = Math.random() * 4 + 1;
    const left    = Math.random() * 100;
    const top     = Math.random() * 100;
    const dur     = (Math.random() * 8 + 6).toFixed(1);
    const delay   = (Math.random() * 8 * -1).toFixed(1);
    const opacity = (Math.random() * 0.5 + 0.1).toFixed(2);

    el.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      top: ${top}%;
      opacity: ${opacity};
      --dur: ${dur}s;
      --delay: ${delay}s;
    `;
    container.appendChild(el);
  }
}

/* ── Count-up Stats Animation ── */
function initCountUpStats() {
  const statEls = document.querySelectorAll('.stat-number[data-target]');
  if (!statEls.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const countUp = (el, target) => {
    if (prefersReduced) { el.textContent = target; return; }

    const duration = 2000;
    const start    = performance.now();

    const tick = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        countUp(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statEls.forEach(el => observer.observe(el));
}

/* ── Scroll Reveal ── */
function initScrollReveal() {
  // Add reveal class to elements
  const selectors = [
    '.service-card',
    '.review-card',
    '.process-step',
    '.about-inner > *',
    '.contact-inner > *',
    '.pill',
    '.section-header',
    '.value-pillar',
    '.sviz-card',
    '.page-hero-content',
    '.badge-float',
  ];

  const elements = document.querySelectorAll(selectors.join(', '));

  elements.forEach((el, i) => {
    el.classList.add('reveal');
    // Add stagger delays for grids
    const parent = el.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children).filter(c => c.classList.contains('reveal'));
      const idx = siblings.indexOf(el);
      if (idx >= 0 && idx <= 3) {
        el.classList.add(`reveal-delay-${idx + 1}`);
      }
    }
  });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    // Show all immediately
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ── Active Nav Link on Scroll ── */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const setActive = () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
}

/* ── Contact Form Validation ── */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  const validate = () => {
    let valid = true;

    const fields = [
      { id: 'fullName',  check: v => v.trim().length >= 2,   msg: 'Please enter your full name.' },
      { id: 'email',     check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email address.' },
      { id: 'service',   check: v => v !== '',                msg: 'Please select a service.' },
      { id: 'message',   check: v => v.trim().length >= 10,  msg: 'Please tell us a bit more (at least 10 characters).' },
    ];

    fields.forEach(({ id, check, msg }) => {
      const input = document.getElementById(id);
      const error = document.getElementById(`error-${id}`);
      if (!input) return;

      const ok = check(input.value);
      input.classList.toggle('error', !ok);
      if (error) error.textContent = ok ? '' : msg;
      if (!ok) valid = false;
    });

    return valid;
  };

  // Live validation on blur
  ['fullName', 'email', 'service', 'message'].forEach(id => {
    const input = document.getElementById(id);
    if (input) input.addEventListener('blur', validate);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;

    const btn = document.getElementById('submitForm');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Sending…';
    }

    // Redirect to WhatsApp
    const name    = encodeURIComponent(document.getElementById('fullName').value);
    const email   = encodeURIComponent(document.getElementById('email').value);
    const svc     = encodeURIComponent(document.getElementById('service').value);
    const msg     = encodeURIComponent(document.getElementById('message').value);
    
    const waText = `Hello FrameMaxx!%0A%0AMy name is ${name} (${email}).%0AI am interested in: ${svc}.%0A%0AGoals: ${msg}`;
    const waUrl  = `https://wa.me/8801816730348?text=${waText}`;

    setTimeout(() => {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Send via WhatsApp';
      }
      form.reset();
      window.open(waUrl, '_blank');
      if (success) success.classList.add('show');
      setTimeout(() => success?.classList.remove('show'), 6000);
    }, 1000);
  });
}

/* ── Footer Year ── */
function initFooterYear() {
  const els = document.querySelectorAll('.footer-year');
  els.forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}

/* ── Smooth Scroll Anchor Override ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id  = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = 80; // nav height offset
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}
