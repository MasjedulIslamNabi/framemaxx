/**
 * SEO.tsx — Dynamic head tag manager
 * Updates <title>, meta description, Open Graph, Twitter Card,
 * canonical URL, and Google Fonts preconnect on every page change.
 *
 * NOTE: Replace SITE_URL with your real deployed domain once live.
 */
import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogType?: 'website' | 'article';
}

const SITE_NAME = 'FrameMaxx';
// ── Update this to your real domain when live ──────────────────
const SITE_URL = 'https://framemaxx.com';
// ── Update this to your own OG image when available ────────────
const OG_IMAGE = 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=80&fit=crop';

let fontsPreconnected = false;

function upsertMeta(attr: 'name' | 'property', value: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${value}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, value);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
  if (extra) Object.entries(extra).forEach(([k, v]) => el!.setAttribute(k, v));
}

export function SEO({
  title,
  description,
  keywords,
  ogType = 'website',
}: SEOProps) {
  useEffect(() => {
    // ── HTML lang ────────────────────────────────────────────────
    document.documentElement.lang = 'en';

    // ── Page title ───────────────────────────────────────────────
    const fullTitle = title.includes(SITE_NAME)
      ? title
      : `${title} | ${SITE_NAME}`;
    document.title = fullTitle;

    // ── Basic meta ───────────────────────────────────────────────
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', 'index, follow');
    upsertMeta('name', 'referrer', 'strict-origin-when-cross-origin');
    if (keywords) upsertMeta('name', 'keywords', keywords);

    // ── Open Graph ───────────────────────────────────────────────
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:image', OG_IMAGE);
    upsertMeta('property', 'og:url', window.location.href);

    // ── Twitter / X Card ─────────────────────────────────────────
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', OG_IMAGE);

    // ── Canonical ────────────────────────────────────────────────
    upsertLink('canonical', window.location.href);

    // ── Google Fonts preconnect (runs once) ──────────────────────
    if (!fontsPreconnected) {
      fontsPreconnected = true;
      if (!document.querySelector('link[rel="preconnect"][href="https://fonts.googleapis.com"]')) {
        const pc1 = document.createElement('link');
        pc1.rel = 'preconnect';
        pc1.href = 'https://fonts.googleapis.com';
        document.head.insertBefore(pc1, document.head.firstChild);
      }
      if (!document.querySelector('link[rel="preconnect"][href="https://fonts.gstatic.com"]')) {
        const pc2 = document.createElement('link');
        pc2.rel = 'preconnect';
        pc2.href = 'https://fonts.gstatic.com';
        pc2.crossOrigin = 'anonymous';
        document.head.insertBefore(pc2, document.head.firstChild);
      }
    }
  }, [title, description, keywords, ogType]);

  return null;
}
