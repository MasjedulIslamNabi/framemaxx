import posterBrandRefresh from '../../assets/posters/poster-brand-refresh.jpg';
import posterWebMythFact from '../../assets/posters/poster-web-myth-fact.jpg';
import posterFirstImpression from '../../assets/posters/poster-first-impression.jpg';
import posterCompetitorBetter from '../../assets/posters/poster-competitor-better.jpg';
import posterDefineDifference from '../../assets/posters/poster-define-difference.jpg';
import posterProfessionalWebsite from '../../assets/posters/poster-professional-website.jpg';
import posterOurServices from '../../assets/posters/poster-our-services.jpg';

export interface PosterItem {
  id: string;
  title: string;
  image: string;
  category?: string;
  description?: string;
}

export const postersData: PosterItem[] = [
  {
    id: 'brand-refresh',
    title: 'Your Brand Needs a Refresh',
    image: posterBrandRefresh,
    category: 'Brand Strategy',
    description: 'A striking visual campaign illustrating when and why a growing business needs a brand refresh.',
  },
  {
    id: 'web-myth-or-fact',
    title: 'Web Development: Myth or Fact',
    image: posterWebMythFact,
    category: 'Web Development',
    description: 'Myth vs. Fact breakdown highlighting how strategic websites convert visitors into long-term customers.',
  },
  {
    id: 'first-impression',
    title: 'Does Your Brand Make the Right First Impression?',
    image: posterFirstImpression,
    category: 'Advertising',
    description: 'Cinematic street billboard creative focusing on brand perception and memorable customer touchpoints.',
  },
  {
    id: 'competitor-isnt-better',
    title: "Your Competitor Isn't Always Better",
    image: posterCompetitorBetter,
    category: 'Creative Marketing',
    description: 'Strategic agency poster inspiring brands to stand out and dominate through innovative marketing.',
  },
  {
    id: 'define-your-difference',
    title: 'Define Your Difference',
    image: posterDefineDifference,
    category: 'Brand Identity',
    description: 'Unique, distinct, memorable — turning your core competitive difference into an unmistakable identity.',
  },
  {
    id: 'professional-website',
    title: 'Get Your Professional Website Today',
    image: posterProfessionalWebsite,
    category: 'Web Design',
    description: 'Sleek mockup showcase emphasizing credibility, conversion, 24/7 availability, and digital legitimacy.',
  },
  {
    id: 'our-services',
    title: 'Our Core Services',
    image: posterOurServices,
    category: 'Agency Services',
    description: 'Illustrated showcase of FrameMaxx services: Web Development, Videography, Social Media, and Branding.',
  },
];
