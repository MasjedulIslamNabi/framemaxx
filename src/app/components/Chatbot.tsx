import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, ArrowRight } from 'lucide-react';
import { LogoMark } from './LogoMark';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actions?: {
    label: string;
    type: 'whatsapp' | 'contact' | 'services' | 'pricing' | 'portfolio';
    url?: string;
  }[];
}

const WHATSAPP_NUMBER = '8801816730348';

function getBotResponse(input: string): { text: string; actions?: Message['actions'] } {
  const lower = input.toLowerCase().trim();
  const waUrl = (msg: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

  // Identify intent types
  const isPriceQuery =
    /(price|pricing|cost|how much|rate|rates|fee|fees|package|packages|budget|bdt|taka|৳|charge|charges|how expensive)/i.test(
      lower
    );

  const isWebQuery =
    /(web|website|web dev|developer|landing page|ecommerce|online store|front ?end|wordpress|react site|web design|web development)/i.test(
      lower
    );

  const isVideoQuery =
    /(video|videograph|film|commercial|reels?|tiktok|camera|shoot|shooting|editing|color grad|cinematic|video production)/i.test(
      lower
    );

  const isSocialQuery =
    /(social media|social|instagram|facebook page|smm|posting|content plan|monthly retainer|retainer)/i.test(
      lower
    );

  const isAdsQuery =
    /\b(ad|ads|advertising|campaign|meta ads|facebook ads|google ads|youtube ads|paid ads|traffic|lead gen)\b/i.test(
      lower
    );

  const isLogoQuery =
    /(logo|branding|brand design|visual identity|graphic design|brand guideline|brand identity)/i.test(
      lower
    );

  // 1. Owner / Founder / Leadership
  if (
    /(owner|founder|co-?founder|who owns|who created|who started|who is (the )?(boss|ceo|owner)|who runs)/i.test(
      lower
    )
  ) {
    return {
      text:
        'FrameMaxx was founded by **Masjedul Islam Nabi** (Founder) and **Arefin Siddiqui** (Co-founder).\n\nTogether with our creative and production specialists, they lead the agency in delivering high-impact video production, advertising campaigns, web development, and brand strategy for growing businesses.',
      actions: [
        {
          label: 'Chat on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello! I would like to connect with the FrameMaxx team.'),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 2. Thank You / Gratitude
  if (
    /(thank|thanks|thx|thank you|appreciate|dhonnobad|grateful)/i.test(lower) &&
    !isWebQuery &&
    !isVideoQuery &&
    !isSocialQuery &&
    !isAdsQuery &&
    !isLogoQuery
  ) {
    return {
      text:
        'You are very welcome! If you have any further questions or are ready to scale your brand, our team is always available to connect on WhatsApp or through our contact form.',
      actions: [
        {
          label: 'Chat on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx, thank you for your assistance!'),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 3. Specific: Web Development Pricing
  if (isWebQuery && isPriceQuery) {
    return {
      text:
        '**Web Development Pricing at FrameMaxx**:\n\n• **Starter**: ৳6,000 (1-page focused website, responsive design, contact links, basic SEO — 2–3 business days)\n• **Standard**: ৳12,000 (3–5 pages, project gallery, about & contact form, responsive, SEO — 5–7 business days)\n• **Pro**: ৳20,000 (5–8 pages, custom design, case studies, blog-ready, speed optimization — 7–14 business days)\n• **Business Plans**: Starter (৳15,000), Business with CMS (৳25,000), Business Pro 8–12 pages (৳40,000)\n• **Complete Launch Bundles**: Website + domain, hosting, SSL & business email from ৳14,500\n\nAll website plans include 2 revision rounds and direct collaboration.',
      actions: [
        {
          label: 'View Pricing Table',
          type: 'pricing',
        },
        {
          label: 'Get Web Quote on WhatsApp',
          type: 'whatsapp',
          url: waUrl(`Hello FrameMaxx, I want to discuss web development pricing: "${input}"`),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 4. Specific: Web Development Service (Only Web Development topics)
  if (isWebQuery) {
    return {
      text:
        '**Web Development Service at FrameMaxx**:\n\nWe design and build fast, modern, responsive websites shaped specifically around your business goals:\n\n• **What We Build**: Business websites, personal and agency portfolios, high-converting landing pages, and online stores.\n• **Mobile-First & Responsive**: Clean, fluid design perfectly optimized across mobile phones, tablets, and desktop displays.\n• **Modern Tech Stack**: Engineered with HTML5, CSS3, JavaScript, TypeScript, and React for maximum speed and security.\n• **Performance & SEO**: Built with clean code architecture, fast page load speeds, and search engine optimization basics.\n• **Essential Integrations**: Lead capture and contact forms, interactive project galleries, Google Maps, and social media links.\n• **Delivery Timeline**: 2–3 business days for Starter pages, 5–7 days for Standard sites.',
      actions: [
        {
          label: 'View Web Pricing',
          type: 'pricing',
        },
        {
          label: 'Discuss Website on WhatsApp',
          type: 'whatsapp',
          url: waUrl(`Hello FrameMaxx, I want to discuss your Web Development service: "${input}"`),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 5. Specific: Videography Pricing
  if (isVideoQuery && isPriceQuery) {
    return {
      text:
        '**Videography Pricing at FrameMaxx**:\n\nBecause every production is unique, videography is quoted based on your exact creative requirements:\n\n• **Custom Project Quotes**: Pricing is tailored to shoot duration, filming locations, camera and lighting gear, and post-production scope.\n• **What Is Covered**: Concept planning, on-location filming, professional audio, Premiere Pro editing, and DaVinci Resolve color grading.\n• **Revisions**: 2 revision rounds included in every production quote.\n• **Turnaround**: Typically 5–10 business days from shoot completion to final master delivery.',
      actions: [
        {
          label: 'Get Video Quote on WhatsApp',
          type: 'whatsapp',
          url: waUrl(`Hello FrameMaxx, I would like to request a quote for videography: "${input}"`),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 6. Specific: Videography Service (Only Videography topics)
  if (isVideoQuery) {
    return {
      text:
        '**Videography & Production Service at FrameMaxx**:\n\nWe provide cinema-quality video production to showcase your brand at its best:\n\n• **Brand & Company Videos**: Polished storytelling films that explain what you do and build authority.\n• **Product Videos**: Engaging showcases emphasizing product features, craftsmanship, and customer benefits.\n• **Social Media Content**: High-retention vertical reels, TikToks, and YouTube Shorts designed to drive engagement.\n• **Event Coverage**: Capturing key moments, announcements, and corporate gatherings.\n• **End-to-End Production**: Creative planning, scripting, on-location filming, professional audio, Premiere Pro editing, and DaVinci Resolve colour correction.',
      actions: [
        {
          label: 'Discuss Video on WhatsApp',
          type: 'whatsapp',
          url: waUrl(`Hello FrameMaxx, I would like to discuss a video project: "${input}"`),
        },
        {
          label: 'View Services',
          type: 'services',
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 7. Specific: Social Media Management Pricing
  if (isSocialQuery && isPriceQuery) {
    return {
      text:
        '**Social Media Management Pricing at FrameMaxx**:\n\nWe provide an all-inclusive monthly growth retainer:\n\n• **Price**: **৳5,000 / month** flat rate\n• **What You Get Each Month**:\n  - 12 Custom Social Media Posts / Graphic Designs\n  - 4 Video Reels / Shorts\n  - Compelling captions & targeted hashtag research\n  - Content calendar scheduling & publishing\n  - Page management & comment/message replies\n• **Activation**: Active posting begins within 48 hours of onboarding.',
      actions: [
        {
          label: 'Start for ৳5,000/mo on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx, I would like to start the Social Media Management retainer (৳5,000/mo).'),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 8. Specific: Social Media Management Service (Only Social Media topics)
  if (isSocialQuery) {
    return {
      text:
        '**Social Media Management Service at FrameMaxx**:\n\nWe help your brand stay active, consistent, and engaging across your social channels:\n\n• **Content Strategy**: Tailored monthly content schedule aligned with your brand voice.\n• **Post & Caption Creation**: Custom-designed posters, product graphics, and persuasive copywriting with targeted hashtags.\n• **Short-Form Video**: Engaging video reels and shorts to boost reach and engagement.\n• **Publishing & Scheduling**: Consistent, timed posting across Facebook and Instagram.\n• **Community Engagement**: Monitoring comments, messages, and answering customer inquiries.\n• **Monthly Reviews**: Performance summaries analyzing reach, engagement, and audience growth.',
      actions: [
        {
          label: 'Start Social Retainer on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx, I want to learn more about your Social Media Management service.'),
        },
        {
          label: 'View Pricing',
          type: 'pricing',
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 9. Specific: Advertising / Paid Ads Pricing
  if (isAdsQuery && isPriceQuery) {
    return {
      text:
        '**Advertising & Paid Ads Pricing at FrameMaxx**:\n\n• **Management Model**: Tailored project setup or monthly campaign management fee based on campaign complexity and ad spend budget.\n• **Includes**: Audience targeting setup, creative design, copywriting, tracking pixel integration, and regular performance reporting.\n• **Ad Spend**: Ad spend budget is paid directly to advertising platforms (Meta, Google) according to your goals.',
      actions: [
        {
          label: 'Discuss Ads Budget on WhatsApp',
          type: 'whatsapp',
          url: waUrl(`Hello FrameMaxx, I want to discuss ad management pricing and budget: "${input}"`),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 10. Specific: Advertising / Paid Ads Service (Only Advertising topics)
  if (isAdsQuery) {
    return {
      text:
        '**Advertising Service at FrameMaxx**:\n\nWe build and run targeted advertising campaigns designed around your specific offer and target audience:\n\n• **Meta Ads (Facebook & Instagram)**: High-converting audience targeting, lookalikes, creative testing, and retargeting.\n• **Google & YouTube Ads**: High-intent search campaigns, display ads, and video commercials.\n• **Ad Creative & Copy**: High-impact visuals, posters, and persuasive ad copy crafted for conversion.\n• **Tracking & Analytics**: Pixel setup, conversion event configuration, and transparent performance reports.',
      actions: [
        {
          label: 'Discuss Ads on WhatsApp',
          type: 'whatsapp',
          url: waUrl(`Hello FrameMaxx, I want to discuss an advertising campaign: "${input}"`),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 11. Specific: Logo Design & Branding Pricing
  if (isLogoQuery && isPriceQuery) {
    return {
      text:
        '**Logo Design & Branding Pricing at FrameMaxx**:\n\n• **Price Range**: **৳4,000 to ৳10,000** depending on package depth and brand asset scope.\n• **Included Deliverables**: Primary logo, alternate marks, vector source files (SVG, AI, PDF), transparent web PNGs, and color/type palette.\n• **Revisions**: 2 revision rounds included to refine the design to your satisfaction.\n• **Delivery Timeline**: 3–7 business days.',
      actions: [
        {
          label: 'Order Logo on WhatsApp',
          type: 'whatsapp',
          url: waUrl(`Hello FrameMaxx, I want to order a logo design (৳4,000–৳10,000): "${input}"`),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 12. Specific: Logo Design & Branding Service (Only Logo & Branding topics)
  if (isLogoQuery) {
    return {
      text:
        '**Branding & Logo Design Service at FrameMaxx**:\n\nWe craft distinctive logos and visual identities that work seamlessly across web, social media, print, and packaging:\n\n• **Logo Concepts**: Creative primary logo design with flexible horizontal and vertical variations.\n• **Color & Typography**: Curated color palettes and typography pairings that fit your brand character.\n• **Social Media Assets**: Profile icons, cover banners, and branded templates.\n• **Source & Vector Files**: Full deliverable package including SVG, AI, PDF, and high-resolution transparent PNGs.\n• **Brand Consistency**: Guidelines so your brand stays cohesive everywhere.',
      actions: [
        {
          label: 'Discuss Logo on WhatsApp',
          type: 'whatsapp',
          url: waUrl(`Hello FrameMaxx, I would like to discuss branding & logo design: "${input}"`),
        },
        {
          label: 'View Pricing',
          type: 'pricing',
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 13. Specific: Domain, Hosting & Add-ons
  if (/(domain|hosting|ssl|server)/i.test(lower)) {
    return {
      text:
        '**Domain & Hosting Services at FrameMaxx**:\n\n• **Standalone Setup**: ৳3,500 (domain registration assistance, hosting configuration, SSL certificate & business email setup).\n• **Included in Bundles**: Free in our **Portfolio Launch** (৳14,500), **Business Launch** (৳27,500), and **Business Launch Pro** (৳44,000) packages.\n• **Maintenance**: Monthly website maintenance is available at ৳2,500/month.',
      actions: [
        {
          label: 'View Launch Bundles',
          type: 'pricing',
        },
        {
          label: 'Discuss on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx, I have a question about domain and hosting.'),
        },
      ],
    };
  }

  // 14. Specific: Website Maintenance & Support
  if (/(maintenance|support|update website)/i.test(lower)) {
    return {
      text:
        '**Website Maintenance & Support at FrameMaxx**:\n\n• **Monthly Maintenance**: ৳2,500 / month (updates, backups, security checks, and minor content updates).\n• **Priority Support**: ৳4,000 / month (faster turnaround, priority bug fixes, dedicated assistance).',
      actions: [
        {
          label: 'Request Support on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx, I need website maintenance or priority support.'),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 15. Specific: E-commerce Functionality
  if (/(ecommerce|online store|online shop|cart|checkout)/i.test(lower)) {
    return {
      text:
        '**E-commerce Development at FrameMaxx**:\n\n• **E-commerce Functionality**: +৳25,000–৳45,000 (product catalogs, shopping cart, checkout, payment gateway integration, inventory management).\n• **Custom Store Solutions**: Tailored to your product volume and business model.',
      actions: [
        {
          label: 'Discuss E-commerce on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx, I would like to discuss building an online store / e-commerce website.'),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 16. Specific: SEO Services
  if (/(seo|search engine|google ranking)/i.test(lower)) {
    return {
      text:
        '**SEO Services at FrameMaxx**:\n\n• **Basic SEO**: Included free in all website packages (meta titles, descriptions, clean semantic markup, mobile optimization).\n• **Additional SEO Optimization Add-on**: ৳5,000 (keyword research, advanced schema markup, sitemaps, Google Search Console setup).\n• **Google Business Profile Setup**: ৳2,500.',
      actions: [
        {
          label: 'Discuss SEO on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx, I would like to improve my website SEO and Google ranking.'),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 17. Specific: Tools, Software & Technologies
  if (
    /(tech|technolog|stack|tools|software|photoshop|canva|davinci|premiere|react|typescript|html|css|javascript)/i.test(
      lower
    )
  ) {
    return {
      text:
        '**Technologies & Tools We Use at FrameMaxx**:\n\n• **Web Development**: HTML5, CSS3, JavaScript, TypeScript, React, and modern responsive frameworks.\n• **Design & Branding**: Adobe Photoshop, Illustrator, and Canva for vector marks, graphics, and social creatives.\n• **Video Production & Editing**: DaVinci Resolve (color grading & mastering) and Adobe Premiere Pro (video editing & timeline assembly).\n• **Production Equipment**: High-grade cinema cameras, lighting setups, and directional audio microphones.',
      actions: [
        {
          label: 'Chat on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx, I have a question about the technologies and tools you use.'),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 18. General Pricing (Only when asking general pricing without specifying a single service)
  if (isPriceQuery) {
    return {
      text:
        '**Pricing Overview at FrameMaxx**:\n\n• **Websites**: Starter (৳6,000), Standard (৳12,000), Pro (৳20,000), Business (৳15,000–৳40,000)\n• **Complete Launch Bundles**: Website + domain, hosting, SSL & business email from ৳14,500\n• **Social Media Management**: ৳5,000 / month flat retainer\n• **Logo Design & Branding**: ৳4,000 to ৳10,000\n• **Videography & Advertising**: Custom project quotes based on production scope\n• **Payment Terms**: 50% advance to start, 50% on completion (2 revisions included).\n\nAsk about any specific service for its exact package breakdown!',
      actions: [
        {
          label: 'View Full Pricing Page',
          type: 'pricing',
        },
        {
          label: 'Get Quote on WhatsApp',
          type: 'whatsapp',
          url: waUrl(`Hello FrameMaxx, I would like to get a quote regarding: "${input}"`),
        },
      ],
    };
  }

  // 19. General Services Overview (When asking what services we offer)
  if (
    /(service|services|what do you do|what we offer|what can you do|capabilities|offerings)/i.test(
      lower
    )
  ) {
    return {
      text:
        '**Our Core Services at FrameMaxx**:\n\n1. **Web Development**: Fast, responsive, conversion-focused websites & landing pages.\n2. **Videography**: Cinema-quality commercials, brand stories, product videos, and reels.\n3. **Paid Advertising**: Targeted Meta, Google, and YouTube ad campaigns.\n4. **Social Media Management**: Monthly content planning, graphics, reels, and page management (৳5,000/mo).\n5. **Branding & Logo Design**: Distinctive logo marks and complete brand identity packages.\n\nWhich service would you like to know more about?',
      actions: [
        {
          label: 'View Services Page',
          type: 'services',
        },
        {
          label: 'Chat on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx, I would like to learn more about your services.'),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 20. Ordering / Hiring / How to Start / Process
  if (
    /(order|hire|start a project|how to start|get started|how we work|process|steps|consultation|strategy call|book)/i.test(
      lower
    )
  ) {
    return {
      text:
        '**How to Start a Project with FrameMaxx**:\n\n1. **Discover**: We align on your brand goals, target audience, deliverables, and timeline.\n2. **Direct**: Our creative specialists produce your video, design creatives, launch campaigns, or develop your website.\n3. **Deliver**: You review drafts, we apply revisions, and launch your final assets.\n\nWe require a 50% advance to begin and 50% upon final delivery.',
      actions: [
        {
          label: 'Start on WhatsApp',
          type: 'whatsapp',
          url: waUrl(`Hello FrameMaxx, I am ready to start a project: "${input}"`),
        },
        {
          label: 'Open Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 21. Turnaround / Delivery Timelines
  if (
    /(time|timeline|how long|duration|turnaround|delivery time|how fast|days|rush)/i.test(
      lower
    )
  ) {
    return {
      text:
        '**Delivery Timelines at FrameMaxx**:\n\n• **Starter Websites**: 2–3 business days\n• **Standard Websites**: 5–7 business days\n• **Business Websites**: 10–21 business days\n• **Logo Design**: 3–7 business days\n• **Social Media Management**: Active posting starts within 48 hours of onboarding\n• **Videography**: 5–10 business days from shoot to final edit\n\nRush delivery (under 72 hours) is available with a 40% surcharge.',
      actions: [
        {
          label: 'Discuss Timeline on WhatsApp',
          type: 'whatsapp',
          url: waUrl(`Hello FrameMaxx, I have a timeline question: "${input}"`),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 22. Revisions & Payment Terms
  if (/(payment|advance|revision|revisions|refund|terms)/i.test(lower)) {
    return {
      text:
        '**Payment & Revision Terms at FrameMaxx**:\n\n• **Payment**: 50% advance payment required to initiate work, remaining 50% upon final project completion.\n• **Revisions**: 2 rounds of revisions are included in every standard package.\n• **Additional Revisions**: Available at ৳1,000/round if extra changes are requested.\n• **Rush Delivery**: Available under 72 hours with a +40% surcharge.',
      actions: [
        {
          label: 'Chat on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx, I have a question about payment terms.'),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 23. About FrameMaxx / Portfolio / Past Work / Experience
  if (
    /(about|who are you|agency|portfolio|work|projects?|case stud|clients?|posts?|posters?)/i.test(
      lower
    )
  ) {
    return {
      text:
        '**About FrameMaxx**:\n\nFrameMaxx is a creative marketing agency helping modern businesses scale through video production, digital advertising, web development, social media, and brand identity.\n\nWe have completed over **30+ projects** for **12+ clients**. You can explore our completed work in the **Work** section or browse creative posters in the **Posts** section.',
      actions: [
        {
          label: 'View Portfolio',
          type: 'portfolio',
        },
        {
          label: 'Chat on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx, I would like to learn more about your past work.'),
        },
      ],
    };
  }

  // 24. Contact / Phone / Email / Location
  if (
    /(contact|phone|email|call|reach|whatsapp|location|address|where are you|office)/i.test(
      lower
    )
  ) {
    return {
      text:
        '**Contact FrameMaxx**:\n\n• **WhatsApp & Phone**: +880 1816-730348\n• **Email**: framemaxx26@gmail.com\n• **Location**: Dhaka, Bangladesh (serving clients worldwide)\n• **Contact Page**: framemaxx.com/contact\n\nWe respond promptly to all inquiries.',
      actions: [
        {
          label: 'Open WhatsApp Chat',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx!'),
        },
        {
          label: 'Go to Contact Page',
          type: 'contact',
        },
      ],
    };
  }

  // 25. Greetings (Only when not matching specific queries above)
  if (
    /^(hi|hello|hey|hiya|greetings|good (morning|afternoon|evening|day)|salam|assalamu ?alaikum|hola|howdy)\b/i.test(
      lower
    ) ||
    lower === 'hi' ||
    lower === 'hello'
  ) {
    return {
      text:
        'Hello! Welcome to FrameMaxx. We help modern brands scale with cinematic video production, performance ads, responsive websites, and distinctive brand identities.\n\nHow can our team assist you today?',
      actions: [
        {
          label: 'Chat on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx! I would like to discuss a project.'),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 26. General Help Request (fallback when user says just "help")
  if (/(need help|help me|can you help|help|support|assist|guidance|guide me)/i.test(lower)) {
    return {
      text:
        'We would be glad to help! FrameMaxx provides specialist services in:\n\n• **Web Development**: Fast, responsive, conversion-focused websites\n• **Videography**: Cinema-quality commercials, brand stories & reels\n• **Paid Ads**: Meta, Google, and YouTube ad campaigns\n• **Social Media Management**: Monthly content & growth retainer (৳5,000/mo)\n• **Branding & Logo Design**: Logos and full visual identity\n\nWhich area would you like assistance with?',
      actions: [
        {
          label: 'Chat on WhatsApp',
          type: 'whatsapp',
          url: waUrl('Hello FrameMaxx! I need assistance with a project.'),
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    };
  }

  // 27. Fallback for out-of-agency topics
  return {
    text:
      'Thank you for your message. You can continue this conversation directly with our team on WhatsApp or submit a request through our contact form.',
    actions: [
      {
        label: 'Chat on WhatsApp',
        type: 'whatsapp',
        url: waUrl(`Hello FrameMaxx, I sent a message: "${input}"`),
      },
      {
        label: 'Contact Form',
        type: 'contact',
      },
    ],
  };
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'bot',
      text: 'Hello, welcome to FrameMaxx. How can we help you today?',
      actions: [
        {
          label: 'Chat on WhatsApp',
          type: 'whatsapp',
          url: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello FrameMaxx, I would like to inquire about your services.')}`,
        },
        {
          label: 'Contact Form',
          type: 'contact',
        },
      ],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, messages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const botResponse = getBotResponse(query);
      const botReply: Message = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: botResponse.text,
        actions: botResponse.actions,
      };
      setMessages((prev) => [...prev, botReply]);
    }, 550);
  };

  const handleActionClick = (action: { type: string; url?: string }) => {
    if (action.type === 'whatsapp' && action.url) {
      window.open(action.url, '_blank', 'noopener,noreferrer');
    } else if (action.type === 'contact') {
      navigate('/contact');
      setIsOpen(false);
    } else if (action.type === 'services') {
      navigate('/services');
      setIsOpen(false);
    } else if (action.type === 'pricing') {
      navigate('/pricing');
      setIsOpen(false);
    } else if (action.type === 'portfolio') {
      navigate('/portfolio');
      setIsOpen(false);
    }
  };

  const renderFormattedText = (text: string) => {
    // Process markdown bold **text** safely
    const lines = text.split('\n');
    return lines.map((line, lineIndex) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <span key={lineIndex} style={{ display: 'block', minHeight: line === '' ? 8 : undefined }}>
          {parts.map((part, partIndex) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={partIndex} style={{ color: '#ffffff', fontWeight: 600 }}>
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          })}
        </span>
      );
    });
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 9999,
        fontFamily: 'var(--ff-body)',
      }}
    >
      {/* ── Chat Window ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            data-lenis-prevent="true"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              bottom: 68,
              right: 0,
              width: 'min(380px, calc(100vw - 32px))',
              height: '500px',
              maxHeight: 'calc(100vh - 110px)',
              background: '#111111',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 20,
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.85)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 18px',
                background: '#151515',
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <LogoMark size={22} />
                <span
                  style={{
                    fontFamily: 'var(--ff-display)',
                    fontWeight: 600,
                    fontSize: '0.94rem',
                    color: '#F0EDE8',
                    letterSpacing: '-0.01em',
                  }}
                >
                  FrameMaxx
                </span>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: 'transparent',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#999',
                  cursor: 'pointer',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#fff')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#999')}
              >
                <X size={18} strokeWidth={1.8} />
              </button>
            </div>

            {/* Message Stream */}
            <div
              className="fm-chat-messages"
              data-lenis-prevent="true"
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              style={{
                flex: '1 1 auto',
                minHeight: 0,
                padding: '16px',
                overflowY: 'auto',
                overscrollBehavior: 'contain',
                touchAction: 'pan-y',
                WebkitOverflowScrolling: 'touch',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                scrollbarWidth: 'thin',
                scrollbarColor: 'rgba(201, 168, 76, 0.35) rgba(255, 255, 255, 0.03)',
              }}
            >
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: isUser ? 'flex-end' : 'flex-start',
                      gap: 6,
                    }}
                  >
                    {/* Bubble */}
                    <div
                      style={{
                        maxWidth: '88%',
                        padding: '11px 15px',
                        borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                        background: isUser ? '#222222' : '#191919',
                        color: isUser ? '#F0EDE8' : '#dededb',
                        fontSize: '0.86rem',
                        lineHeight: 1.55,
                        border: isUser
                          ? '1px solid rgba(201, 168, 76, 0.35)'
                          : '1px solid rgba(255, 255, 255, 0.06)',
                      }}
                    >
                      {renderFormattedText(msg.text)}
                    </div>

                    {/* Action Buttons */}
                    {msg.actions && msg.actions.length > 0 && (
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 6,
                          width: '100%',
                          maxWidth: '88%',
                          marginTop: 2,
                        }}
                      >
                        {msg.actions.map((act, i) => (
                          <button
                            key={i}
                            onClick={() => handleActionClick(act)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '9px 13px',
                              borderRadius: 10,
                              background:
                                act.type === 'whatsapp'
                                  ? 'rgba(37, 211, 102, 0.1)'
                                  : 'rgba(201, 168, 76, 0.08)',
                              color:
                                act.type === 'whatsapp'
                                  ? '#25D366'
                                  : 'var(--fm-gold-lt)',
                              border:
                                act.type === 'whatsapp'
                                  ? '1px solid rgba(37, 211, 102, 0.28)'
                                  : '1px solid rgba(201, 168, 76, 0.25)',
                              fontSize: '0.82rem',
                              fontWeight: 500,
                              fontFamily: 'var(--ff-body)',
                              cursor: 'pointer',
                              transition: 'all 0.18s ease',
                            }}
                            onMouseEnter={(e) => {
                              const el = e.currentTarget as HTMLElement;
                              el.style.transform = 'translateY(-1px)';
                              el.style.borderColor =
                                act.type === 'whatsapp' ? '#25D366' : 'var(--fm-gold)';
                            }}
                            onMouseLeave={(e) => {
                              const el = e.currentTarget as HTMLElement;
                              el.style.transform = 'translateY(0)';
                              el.style.borderColor =
                                act.type === 'whatsapp'
                                  ? 'rgba(37, 211, 102, 0.28)'
                                  : 'rgba(201, 168, 76, 0.25)';
                            }}
                          >
                            <span>{act.label}</span>
                            <ArrowRight size={13} />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Typing indicator */}
              {isTyping && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 8px' }}>
                  <span
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      background: '#777',
                    }}
                  />
                  <span
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      background: '#777',
                    }}
                  />
                  <span
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      background: '#777',
                    }}
                  />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 14px',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                background: '#151515',
                flexShrink: 0,
              }}
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Write a message..."
                style={{
                  flex: 1,
                  background: '#1c1c1c',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 999,
                  padding: '8px 14px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
                onFocus={(e) => (e.target.style.borderColor = 'rgba(201, 168, 76, 0.5)')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)')}
              />
              <button
                type="submit"
                aria-label="Send"
                disabled={!input.trim()}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: input.trim() ? 'var(--fm-gold)' : 'rgba(255, 255, 255, 0.06)',
                  color: input.trim() ? '#0d0d0d' : '#555',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: input.trim() ? 'pointer' : 'default',
                  transition: 'all 0.15s ease',
                }}
              >
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Floating Launcher ── */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close chat' : 'Open FrameMaxx chat'}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          width: 54,
          height: 54,
          borderRadius: '50%',
          background: '#141414',
          border: '1px solid rgba(201, 168, 76, 0.35)',
          boxShadow: '0 6px 24px rgba(0, 0, 0, 0.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          padding: 0,
        }}
      >
        {isOpen ? (
          <X size={20} color="#F0EDE8" strokeWidth={1.8} />
        ) : (
          <LogoMark size={28} />
        )}
      </motion.button>
    </div>
  );
}
