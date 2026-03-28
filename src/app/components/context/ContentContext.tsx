import React, { createContext, useContext, useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../../../../utils/supabase/info';

export const SERVER = `https://${projectId}.supabase.co/functions/v1/make-server-d16f6aa2`;

// ── Types ──────────────────────────────────────────────────────────────────
export interface HeroContent {
  badge: string;
  heading1: string;
  heading2: string;
  subtitle: string;
  clientsCount: number;
  projectsCount: number;
}

export interface AboutContent {
  badge: string;
  heading: string;
  body1: string;
  body2: string;
  imageUrl: string;
  clientsBadge: string;
  yearsBadge: string;
}

export interface ServiceItem {
  id: string;
  desc1: string;
  desc2: string;
  features: string[];
}

export interface FAQItem {
  id: number;
  q: string;
  a: string;
}

export interface ContactContent {
  email: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}

export interface SiteContent {
  hero: HeroContent;
  about: AboutContent;
  services: ServiceItem[];
  faq: FAQItem[];
  contact: ContactContent;
  projects?: ProjectItem[];
}

// ── Defaults ───────────────────────────────────────────────────────────────
export const DEFAULT_CONTENT: SiteContent = {
  hero: {
    badge: 'Now Accepting New Clients',
    heading1: 'Scale Your Brand',
    heading2: 'To The Maxx',
    subtitle:
      "Innovative marketing solutions for the next generation of brands. From cinematic videography to full-scale social media domination — let's scale together.",
    clientsCount: 12,
    projectsCount: 30,
  },
  about: {
    badge: 'Our Story',
    heading: 'Built to Make Brands Grow',
    body1:
      "FrameMaxx is a full-service marketing agency built on one core belief: your brand deserves to be seen. For over a year, we have combined creative storytelling with data-driven strategy to craft marketing that doesn't just look good — it performs.",
    body2:
      "Whether you're a solo entrepreneur building your personal brand or an established business ready to scale, we have the tools, talent, and track record to take you further. We aren't just an agency; we are your growth partners.",
    imageUrl:
      'https://images.unsplash.com/photo-1758520144667-3041caeff3c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtYXJrZXRpbmclMjBjcmVhdGl2ZSUyMGFnZW5jeSUyMGRhcmslMjBvZmZpY2V8ZW58MXx8fHwxNzc0NTQ3MDI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    clientsBadge: '12+',
    yearsBadge: '1+',
  },
  services: [
    {
      id: 'videography',
      desc1:
        "In a world where attention spans last 3 seconds, your video content needs to stop people dead in their tracks. Our videography team shoots, directs, and edits content that doesn't just look good — it converts.",
      desc2:
        "Whether it's a brand film, product showcase, or viral short-form content, we handle every frame with precision and cinematic intention.",
      features: [
        'Brand films & commercials',
        'Product showcase videos',
        'Drone aerial footage',
        'Short-form content (Reels, TikTok, Shorts)',
        'Event & corporate video coverage',
        'Video editing & colour grading',
      ],
    },
    {
      id: 'ads',
      desc1:
        "Most ads get scrolled past. Ours don't. We combine compelling creative with data-backed strategy to craft paid campaigns that generate real, measurable return on investment.",
      desc2:
        "From copy to creative to targeting and optimization — our team manages every layer of your paid advertising so you can focus on running your business.",
      features: [
        'Facebook & Instagram Ads',
        'Google Search & Display Ads',
        'YouTube video ads',
        'TikTok & Snapchat Ads',
        'Ad copywriting & creative design',
        'A/B testing & performance optimization',
      ],
    },
    {
      id: 'social',
      desc1:
        "Consistency is the secret to social media success — and that's exactly what we deliver. Our social media managers plan, create, schedule, and engage on your behalf so your brand stays active and relevant around the clock.",
      desc2:
        'We grow your audience with content that resonates, builds trust, and turns followers into loyal customers.',
      features: [
        'Content strategy & calendar planning',
        'Daily posting & scheduling',
        'Graphic design & caption writing',
        'Community & DM management',
        'Hashtag research & SEO',
        'Monthly analytics & growth reports',
      ],
    },
    {
      id: 'web',
      desc1:
        "Your website is your digital storefront — and if it doesn't impress in the first 3 seconds, visitors leave. We build fast, stunning, and conversion-optimized websites that make your brand look world-class.",
      desc2:
        'From personal portfolios to full business sites and e-commerce stores — we handle design, development, and launch.',
      features: [
        'Personal portfolio websites',
        'Business & corporate websites',
        'E-commerce & online stores',
        'Landing pages & sales funnels',
        'Website redesigns & revamps',
        'SEO optimization & performance tuning',
      ],
    },
    {
      id: 'logo',
      desc1:
        "Your logo is the face of your brand — the first thing people see and the last thing they forget. We design iconic, professional logos that go beyond aesthetics and tell your brand's story at a glance.",
      desc2:
        'From minimalist wordmarks to bold emblems, our designers craft logos that command respect, build trust, and position your brand as the premium choice in your space.',
      features: [
        'Primary logo & full brand mark',
        'Logo variations (horizontal, stacked, icon)',
        'Colour palette & typography selection',
        'Brand guidelines document',
        'Social media profile kits',
        'All source files (AI, SVG, PNG, PDF)',
      ],
    },
  ],
  faq: [
    {
      id: 1,
      q: 'Do you work with small businesses or startups?',
      a: 'Absolutely. We work with brands at every stage — from founders just launching their first product to established businesses ready to scale. Every strategy is tailored to your goals and budget, not a one-size-fits-all template.',
    },
    {
      id: 2,
      q: 'Do I need to sign a long-term contract?',
      a: "No. We operate on flexible, month-to-month arrangements. We earn your continued business through real results — not locked-in paperwork. Stay because it's working, not because you have to.",
    },
    {
      id: 3,
      q: 'How soon will I start seeing results?',
      a: 'It depends on the service. Paid ad campaigns can generate leads within the first few days. Social media growth and organic content typically build momentum over 30–90 days. We set honest, realistic expectations from day one and report transparently throughout.',
    },
    {
      id: 4,
      q: 'How much does it cost?',
      a: "Pricing varies by service scope and deliverables. We don't believe in bloated agency fees — our packages are transparent and fair. Book a free call and we'll put together a quote built around your actual budget.",
    },
    {
      id: 5,
      q: 'What platforms do you cover for social media?',
      a: "We work across Instagram, Facebook, TikTok, YouTube, LinkedIn, and more. We'll focus on the channels where your specific audience actually spends their time — not every platform just to pad a report.",
    },
    {
      id: 6,
      q: 'Can FrameMaxx handle everything for my brand?',
      a: "Yes — that's exactly the point. From cinema-quality video to paid ads, social media management, web development, and logo design, we're a full-service team. One agency, one consistent vision, zero juggling between vendors.",
    },
    {
      id: 7,
      q: 'How do I get started?',
      a: "Fill out the contact form on our Contact page or message us directly on WhatsApp for the fastest response. We'll book a free 30-minute strategy call, learn your goals, and take it from there — no commitment required.",
    },
  ],
  contact: {
    email: 'framemaxx26@gmail.com',
    phone: '+880 181 673 0348',
    whatsapp: 'https://wa.me/8801816730348',
    instagram: 'https://www.instagram.com/frame_maxx/',
    facebook: 'https://www.facebook.com/profile.php?id=61576426256030',
  },
  projects: [],
};

// ── Context ────────────────────────────────────────────────────────────────
interface ContentCtxValue {
  content: SiteContent;
  logoUrl: string | null;
  loading: boolean;
  refresh: () => void;
}

const ContentContext = createContext<ContentCtxValue>({
  content: DEFAULT_CONTENT,
  logoUrl: null,
  loading: false,
  refresh: () => {},
});

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchContent = async () => {
    try {
      const auth = { apikey: publicAnonKey }; // Public-only headers
      const [contentRes, logoRes] = await Promise.all([
        fetch(`${SERVER}/content`, { headers: auth }),
        fetch(`${SERVER}/logo`,    { headers: auth }),
      ]);

      const data = await contentRes.json();
      if (data.content) {
        setContent({
          hero:     data.content.hero     ?? DEFAULT_CONTENT.hero,
          about:    data.content.about    ?? DEFAULT_CONTENT.about,
          services: data.content.services ?? DEFAULT_CONTENT.services,
          faq:      data.content.faq      ?? DEFAULT_CONTENT.faq,
          contact:  data.content.contact  ?? DEFAULT_CONTENT.contact,
          projects: data.content.projects ?? DEFAULT_CONTENT.projects,
        });
      }

      const logoData = await logoRes.json();
      if (logoData.logoUrl) setLogoUrl(logoData.logoUrl);
    } catch (err) {
      console.error('Failed to load site content:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  return (
    <ContentContext.Provider value={{ content, logoUrl, loading, refresh: fetchContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}