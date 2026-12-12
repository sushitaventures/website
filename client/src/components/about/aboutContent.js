/**
 * Content Structure for Sushita Ventures About Us Page
 * Centralized, maintainable structure for founders, vision, mission, promise, values, and approach
 */

// bio: array of paragraphs. The card shows the first; "Read more" opens the rest in a popup.
// linkedin: optional — the link is hidden when missing.
export const FOUNDERS_DATA = [
  {
    id: '01',
    name: 'Sunita Attri',
    designation: 'Founder & Managing Director',
    rolesString: 'Entrepreneur | Motivational Speaker | Trainer | Career Counsellor',
    bio: [
      'Sunita Attri is a visionary entrepreneur and business leader from Gurdaspur, Punjab, with diverse professional experience across education, consultancy, training, career counselling and real estate. A former Government Lecturer, she made the bold decision in 2010 to pursue her entrepreneurial ambitions full-time, building her experience in professional consultancy, motivational speaking and financial counselling',

      'Her entrepreneurial journey expanded into real estate with the establishment of SS Landcraft, followed by the founding of Sushita Ventures Private Limited. Today, as its Founder and Managing Director, she is focused on building a diversified corporate organisation encompassing real estate consultancy, investment solutions, construction, property management and allied professional services.',

      'Driven by a vision of national and international expansion, she aims to develop Sushita Ventures into a trusted, globally recognised corporate brand through innovation, strategic partnerships and a strong franchise network. Her leadership philosophy centres on empowering people, creating opportunities and building sustainable businesses that deliver long-term value.',

      '**Think Big. Work Smart. Stay Determined. Build Bigger.**'
    ],
    linkedin: 'https://www.linkedin.com/in/sunita-attri-525624210',
    image: '/images/founders/sunita-attri.jpg',
    imageAlt: 'Sunita Attri - Founder & Managing Director, Sushita Ventures'
  },
  {
    id: '02',
    name: 'Er. Sushil Attri',
    designation: 'Director & Co-Founder',
    rolesString: 'Engineer | Entrepreneur | Motivational Speaker | Business Strategist',
    bio: [
      'Er. Sushil Attri is an accomplished entrepreneur, business professional and motivational speaker originally from Gurdaspur, Punjab. With an educational background in Engineering and ETT, his professional journey spans engineering, private and government employment, entrepreneurship, motivational speaking, business development and real estate. He began his career as a Site Engineer at Beant College of Engineering and Technology, gaining practical industry experience before exploring opportunities beyond conventional employment.',

      'Driven by an entrepreneurial mindset, he started parallel business ventures while working and gradually developed expertise in networking, relationship building, public speaking and business development. His passion for inspiring people led him to conduct motivational seminars, encouraging individuals to recognise their potential, pursue entrepreneurship and work towards financial growth. In 2016, he relocated to Chandigarh and expanded his professional network across the Tricity region, particularly Mohali, creating new opportunities for business development and growth.',

      'His entrepreneurial journey further progressed into the real estate industry, where he gained approximately six to seven years of experience through independent consultancy and property-related business activities. With growing market exposure and a vision to establish his own organisation, he became instrumental in building Sushita Ventures Pvt. Ltd., established approximately two years ago. Today, as a Director of the company, he contributes to its strategic direction, business development and expansion across real estate consultancy, investment solutions, construction and allied professional services.',

      'One of the defining symbols of his personal journey is his transformation from owning a second-hand scooter to achieving his dream of owning a BMW sports model. For him, this milestone represents years of determination, disciplined effort, calculated decisions and the belief that consistent progress can turn ambitious dreams into reality.',

      'Looking ahead, his vision is to establish Sushita Ventures as a nationally and internationally recognised multi-service corporate group through a strong franchise network, multiple business locations, strategic partnerships and expansion into new industries. His leadership philosophy centres on collective growth, financial empowerment, team development and creating opportunities for others. He believes that true entrepreneurial success is measured not only by personal achievements but also by the number of people an organisation empowers to grow and succeed.',

      '**His Mission: Building a Business That Builds People.** Driven by an entrepreneurial mindset, he started parallel business ventures while working and gradually developed expertise in networking, relationship building, public speaking and business development.'
    ],
    linkedin: 'https://www.linkedin.com/in/sushil-attri-57a808174',
    image: '/images/founders/sushil-attri.jpg',
    imageAlt: 'Er. Sushil Attri - Director & Co-Founder, Sushita Ventures'
  },
  {
    id: '03',
    name: 'CO-Surjit Attri, PMG',
    designation: 'Director of Business Development',
    bio: ['Surjit Attri (Sr Commandant/SSP, MHA Govt of India), is a retired and experienced security and administration professional with over 27 years of distinguished service in the Central Reserve Police Force, Ministry of Home Affairs, Government of India. A recipient of the President’s Police Medal for Gallantry (PMG) and a Jawaharlal Nehru University (JNU) alumnus, he brings extensive expertise in strategic planning, leadership, security management, crisis management and stakeholder relations to his role as Director of Business Development at Sushita Ventures.'],
    image: '/images/founders/surjit-atri.jpg',
    imageAlt: 'CO-Surjit Attri, PMG - Director of Business Development, Sushita Ventures'
  },
  {
    id: '04',
    name: 'Adv. Surinder Mour',
    designation: 'Director Legal',
    bio: ['Advocate Surinder Mour is a practicing advocate in various district courts of Punjab, Haryana and other states of our nation, along with the Punjab & Haryana High Court, Chandigarh, with over 16 years of professional experience in corporate legal matters, industrial disputes and labour law, revenue law, and insurance sector claims and litigation. He is committed to providing effective legal advice and action, professional guidance and practical legal solutions, adding valuable legal expertise to the professional network of Sushita Ventures Private Limited.'],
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

