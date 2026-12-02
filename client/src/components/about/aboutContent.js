/**
 * Content Structure for Sushita Ventures About Us Page
 * Centralized, maintainable structure for founders, vision, mission, promise, values, and approach
 */

// TODO: per-founder LinkedIn URLs — all four share Sunita's profile until the real ones arrive.
const LINKEDIN_PLACEHOLDER = 'https://www.linkedin.com/in/sunita-attri-525624210';

export const FOUNDERS_DATA = [
  {
    id: '01',
    name: 'Sunita Attri',
    designation: 'Founder & Managing Director',
    rolesString: 'Entrepreneur | Motivational Speaker | Trainer | Career Counsellor',
    bio: 'Sunita Attri is a visionary entrepreneur and the Managing Director of Sushita Ventures Private Limited, originally from Gurdaspur, Punjab. A former Government Lecturer, she left her government position in 2010 to pursue entrepreneurship and today leads the company towards becoming a globally recognised multi-service corporate group.',
    linkedin: LINKEDIN_PLACEHOLDER,
    image: '/images/founders/sunita-attri.jpg',
    imageAlt: 'Sunita Attri - Founder & Managing Director, Sushita Ventures'
  },
  {
    id: '02',
    name: 'Er. Sushil Attri',
    designation: 'Director & Co-Founder',
    rolesString: 'Engineer | Entrepreneur | Motivational Speaker | Business Strategist',
    bio: 'Er. Sushil Attri is a Director of Sushita Ventures Private Limited, contributing to the company’s leadership and its vision of building a diversified multi-service corporate group across real estate, investment, construction and professional services, with a presence across India and international markets.',
    linkedin: LINKEDIN_PLACEHOLDER,
    image: '/images/founders/sushil-attri.jpg',
    imageAlt: 'Er. Sushil Attri - Director & Co-Founder, Sushita Ventures'
  },
  {
    id: '03',
    name: 'CO-Surjit Attri, PMG',
    designation: 'Director of Business Development',
    bio: 'Surjit Attri (Sr Commandant/SSP, MHA Govt of India), is an experienced security and administration professional with over 27 years of distinguished service in the Central Reserve Police Force (CRPF), Ministry of Home Affairs, Government of India. A recipient of the President’s Police Medal for Gallantry (PMG), he brings extensive expertise in strategic planning, leadership, security management, crisis management and stakeholder relations to his role as Director of Business Development at Sushita Ventures.',
    linkedin: LINKEDIN_PLACEHOLDER,
    image: '/images/founders/surjit-atri.jpg',
    imageAlt: 'CO-Surjit Attri, PMG - Director of Business Development, Sushita Ventures'
  },
  {
    id: '04',
    name: 'Adv. Surinder Mour',
    designation: 'Director Legal',
    bio: 'Advocate Surinder Mour is a practicing advocate at the District Courts, Bathinda, Punjab, with over 16 years of professional experience. His areas of expertise include insurance claims and litigation, corporate legal matters, industrial disputes and labour law. He is committed to providing effective legal representation, professional guidance and practical legal solutions, adding valuable legal expertise to the professional network of Sushita Ventures Private Limited',
    linkedin: LINKEDIN_PLACEHOLDER,
    image: '/images/founders/surinder-mour.jpg',
    imageAlt: 'Advocate Surinder Mour - Director Legal, Sushita Ventures'
  }
];

export const VISION_DATA = {
  title: 'Building a Global Real Estate & Multi-Service Corporate Group.',
  description1: 'Our long-term vision is to establish Sushita Ventures as a trusted brand with a strong presence across India and international markets, supported by a growing network of offices, franchise partners and professional teams.',
  description2: 'We aim to create an ecosystem where clients, investors, channel partners and professionals grow together.',
  highlight: 'Ecosystem for Mutual Growth · India & Global Presence'
};

export const PROMISE_DATA = {
  title1: "We don't just connect people with properties.",
  title2: 'We connect people with opportunities.',
  company: 'Sushita Ventures Private Limited',
  motto: 'Where Trust Builds Wealth.',
  description: 'At Sushita Ventures, every partnership and property mandate is built on fiduciary trust, strategic foresight, and sustainable value creation.'
};

export const CORE_VALUES = [
  {
    id: '01',
    number: 'Value 01',
    title: 'Integrity',
    description: 'We believe trust is built through honesty, transparency, and consistency in every interaction.'
  },
  {
    id: '02',
    number: 'Value 02',
    title: 'Relationships',
    description: 'Strong relationships are the foundation of meaningful business. We value understanding people before pursuing opportunities.'
  },
  {
    id: '03',
    number: 'Value 03',
    title: 'Perspective',
    description: 'Every property has a story and potential. We look beyond its immediate appearance to understand the possibilities ahead.'
  },
  {
    id: '04',
    number: 'Value 04',
    title: 'Long-Term Value',
    description: 'We focus on decisions and relationships that create lasting value rather than short-term outcomes.'
  }
];

export const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Understand',
    description: 'We begin by listening, understanding requirements, and identifying what truly matters to the client.'
  },
  {
    step: '02',
    title: 'Explore',
    description: 'We evaluate relevant property opportunities across our areas of expertise and consider their potential.'
  },
  {
    step: '03',
    title: 'Connect',
    description: 'We bring the right people and opportunities together, focusing on clear communication and meaningful business relationships.'
  }
];

export const EXPERTISE_TILES = [
  { title: 'Hotel & Resorts', slug: 'hotel-resorts' },
  { title: 'Leasing', slug: 'leasing' },
  { title: 'Residential Property', slug: 'residential-property' },
  { title: 'Commercial Property', slug: 'commercial-property' },
  { title: 'Industrial Property', slug: 'industrial-property' },
  { title: 'Exchange Property', slug: 'exchange-property' },
  { title: 'Land & Plots', slug: 'land-plots' },
  { title: 'Sick Property', slug: 'sick-property' }
];

