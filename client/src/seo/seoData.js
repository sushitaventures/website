/**
 * Single source of truth for SEO / AEO metadata.
 * Used by the React app (useSeo hook, runtime) AND scripts/seo-build.mjs (build time),
 * so plain JS only — no JSX, no browser APIs, no import.meta.
 */
import { SERVICE_DETAILS_MAP } from '../components/services/serviceDetailsData.js';

export const SITE = {
  name: 'Sushita Ventures',
  legalName: 'Sushita Ventures Private Limited',
  tagline: 'Where Trust Builds Wealth.',
  defaultUrl: 'https://sushitaventures.com',
  email: 'contact@sushitaventures.com',
  // Fill these in: they feed the Organization JSON-LD (telephone, sameAs)
  telephone: '+91-9988529555',
  sameAs: [
    'https://www.instagram.com/sushitaventures/',
    'https://www.facebook.com/SushitaVentures/',
    'https://www.youtube.com/@SushitaVentures'
  ],
  logo: '/images/branding/logo.png',
  ogImage: '/images/home/hero-1.jpg',
  locale: 'en_IN',
  address: {
    streetAddress: '55-56, 3rd Floor, Sushma Infinium',
    addressLocality: 'Zirakpur, SAS Nagar',
    addressRegion: 'Punjab',
    postalCode: '140603',
    addressCountry: 'IN'
  },
  areaServed: ['Zirakpur', 'Chandigarh', 'Punjab', 'India'],
  founders: ['Sunita Attri', 'Er. Sushil Attri']
};

// Canonical service list (the data map also contains legacy alias keys)
export const SERVICES = [...new Map(Object.values(SERVICE_DETAILS_MAP).map((s) => [s.slug, s])).values()];

/** Visible-only link under FAQ answers that point to the form (not part of JSON-LD). */
const ENQUIRY_CTA = { to: '/contact/#enquiry-form', label: 'Open the enquiry form' };

export const HOME_FAQS = [
  {
    q: 'What does Sushita Ventures do?',
    a: 'Sushita Ventures (Sushita Ventures Private Limited) is a real estate consultancy that helps clients find, evaluate, lease, buy, sell and exchange property across hospitality, leasing, residential, commercial, industrial, land and distressed (sick) property segments.'
  },
  {
    q: 'Which real estate services does Sushita Ventures offer?',
    a: `Sushita Ventures offers ${SERVICES.length} services: ${SERVICES.map((s) => s.title).join(', ')}.`
  },
  {
    q: 'Where is Sushita Ventures located?',
    a: 'The Sushita Ventures office is at 55-56, 3rd Floor, Sushma Infinium, Zirakpur, SAS Nagar, Punjab 140603, India.'
  },
  {
    q: 'How do I contact Sushita Ventures about a property requirement?',
    a: 'Submit the enquiry form on the Contact page with your name, phone number, email, city and the type of property you are looking for, or email contact@sushitaventures.com. The team will get back to you shortly.',
    cta: ENQUIRY_CTA
  },
  {
    q: 'Who founded Sushita Ventures?',
    a: 'Sushita Ventures Private Limited is led by Founder & Managing Director Sunita Attri and Director & Co-Founder Er. Sushil Attri.'
  }
];

/** Question/answer pairs for a service page — derived only from that service's published content. */
export const serviceFaqs = (s) => [
  { q: `What is Sushita Ventures' ${s.title} service?`, a: `${s.tagline} ${s.overview}` },
  { q: `Which property types does the ${s.title} service cover?`, a: `It covers ${s.targetAssets.map((a) => a.name ?? a).join(', ')}.` },
  {
    q: `How does the ${s.title} process work?`,
    a: s.advisoryProcess.map((p) => `${p.step}. ${p.title}: ${p.desc}`).join(' ')
  },
  {
    q: `How can I enquire about ${s.title}?`,
    a: `Use the enquiry form on the Sushita Ventures Contact page and choose the property type you are interested in, or email ${SITE.email}.`,
    cta: ENQUIRY_CTA
  }
];

const abs = (siteUrl, path) => new URL(path, siteUrl).href;

/** Public pages live at trailing-slash URLs ("/about/"); files ("/logo.png") and anchors ("/#x") are left alone. */
export const withSlash = (path) => (path.endsWith('/') || /[.#?]/.test(path.split('/').pop()) ? path : `${path}/`);
/** Absolute URL of a page — use for canonicals, og:url, sitemap and JSON-LD page links. */
export const pageUrl = (siteUrl, path) => abs(siteUrl, withSlash(path));

/** Organization / LocalBusiness entity, referenced by every page via @id. */
export const organizationLd = (siteUrl) => ({
  '@type': ['RealEstateAgent', 'Organization'],
  '@id': `${siteUrl}/#organization`,
  name: SITE.name,
  legalName: SITE.legalName,
  alternateName: [SITE.legalName, 'Sushita Ventures Pvt. Ltd.', 'Sushita Ventures Pvt Ltd'],
  slogan: SITE.tagline,
  url: `${siteUrl}/`,
  logo: abs(siteUrl, SITE.logo),
  image: abs(siteUrl, SITE.ogImage),
  email: SITE.email,
  ...(SITE.telephone && { telephone: SITE.telephone }),
  ...(SITE.sameAs.length && { sameAs: SITE.sameAs }),
  address: { '@type': 'PostalAddress', ...SITE.address },
  areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
  founder: SITE.founders.map((name) => ({ '@type': 'Person', name })),
  knowsAbout: SERVICES.map((s) => s.title),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Real estate services',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, url: pageUrl(siteUrl, `/services/${s.slug}`) }
    }))
  }
});

const faqLd = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
});

const breadcrumbLd = (siteUrl, trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: pageUrl(siteUrl, path) }))
});

/**
 * Metadata for a public route. Returns null for unknown routes.
 * @returns {{path,title,description,image,noindex?,jsonLd:object,faqs?,h1,summary:string[]}|null}
 */
export const getRouteSeo = (path, siteUrl = SITE.defaultUrl) => {
  const org = organizationLd(siteUrl);
  const website = {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: SITE.name,
    publisher: { '@id': org['@id'] },
    inLanguage: 'en-IN'
  };
  const page = (extra) => ({
    '@type': 'WebPage',
    '@id': `${pageUrl(siteUrl, path)}#webpage`,
    url: pageUrl(siteUrl, path),
    isPartOf: { '@id': website['@id'] },
    about: { '@id': org['@id'] },
    inLanguage: 'en-IN',
    ...extra
  });
  const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': [org, website, ...nodes] });

  if (path === '/') {
    return {
      path,
      title: 'Sushita Ventures | Real Estate Consultancy in Zirakpur, Punjab',
      description:
        'Sushita Ventures Private Limited is a real estate consultancy in Zirakpur, Punjab for hotels & resorts, leasing, residential, commercial property, industrial property, property exchange, land & plots and sick property.',
      h1: 'Where Trust Builds Wealth',
      lcpImage: '/images/home/hero-1.webp',
      // must mirror the hero <source srcSet/sizes> so the preload is reused, not doubled
      lcpSrcset: '/images/home/hero-1-640.webp 640w, /images/home/hero-1.webp 1376w',
      summary: [
        'Sushita Ventures is a real estate consultancy that recognises potential, understands aspirations and identifies opportunities that create lasting value.',
        'Across hospitality, leasing, residential, commercial property,   industrial property, we approach every opportunity with a broader perspective.'
      ],
      faqs: HOME_FAQS,
      jsonLd: graph(page({ name: SITE.name }), faqLd(HOME_FAQS))
    };
  }

  if (path === '/about') {
    return {
      path,
      title: 'About Sushita Ventures Private Limited | Founders, Vision & Values',
      description:
        'About Sushita Ventures Private Limited, a real estate consultancy in Zirakpur, Punjab — founders Sunita Attri and Er. Sushil Attri, our leadership team, vision and values.',
      h1: 'More Than Property. A Vision Built on Possibility.',
      lcpImage: '/images/about/about-story-hero.jpg',
      summary: [
        'Sushita Ventures Private Limited was built around the belief that real estate is about more than locations, structures, and transactions.',
        'Led by Founder & Managing Director Sunita Attri and Director & Co-Founder Er. Sushil Attri, the company is building a trusted real estate and multi-service corporate group with a presence across India and international markets.',
        'Our values: Integrity, Relationships, Perspective and Long-Term Value.'
      ],
      jsonLd: graph(
        page({ '@type': 'AboutPage', name: `About ${SITE.legalName}` }),
        breadcrumbLd(siteUrl, [['Home', '/'], ['About', '/about']])
      )
    };
  }

  if (path === '/contact') {
    return {
      path,
      title: 'Contact Sushita Ventures | Real Estate Enquiries, Zirakpur',
      description:
        'Contact Sushita Ventures for property enquiries — visit 55-56, 3rd Floor, Sushma Infinium, Zirakpur, SAS Nagar, Punjab 140603, email contact@sushitaventures.com, or send the enquiry form.',
      h1: "Let's Connect",
      summary: [
        'Every great property decision begins with the right conversation. Tell us what you are looking for and the Sushita Ventures team will connect with you.',
        'Office: 55-56, 3rd Floor, Sushma Infinium, Zirakpur, SAS Nagar, Punjab 140603, India. Email: contact@sushitaventures.com.'
      ],
      jsonLd: graph(
        page({ '@type': 'ContactPage', name: 'Contact Sushita Ventures' }),
        breadcrumbLd(siteUrl, [['Home', '/'], ['Contact', '/contact']])
      )
    };
  }

  if (path === '/privacy-policy' || path === '/terms-and-conditions') {
    const isPrivacy = path === '/privacy-policy';
    const name = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
    return {
      path,
      title: `${name} | Sushita Ventures`,
      description: isPrivacy
        ? 'How Sushita Ventures handles personal information submitted through the website Contact Us form and WhatsApp chat option.'
        : 'Terms & Conditions governing access to and use of the Sushita Ventures website, www.sushitaventures.com.',
      h1: name,
      summary: [],
      jsonLd: graph(page({ name }), breadcrumbLd(siteUrl, [['Home', '/'], [name, path]]))
    };
  }

  const m = path.match(/^\/services\/([a-z0-9-]+)$/);
  const service = m && SERVICE_DETAILS_MAP[m[1]];
  if (service && service.slug === m[1]) {
    const faqs = serviceFaqs(service);
    return {
      path,
      title: `${service.title} | Sushita Ventures Real Estate`,
      description: service.tagline,
      image: service.heroImage,
      lcpImage: service.heroImage,
      h1: service.title,
      summary: [service.tagline, service.overview],
      faqs,
      service,
      jsonLd: graph(
        page({ name: service.title }),
        {
          '@type': 'Service',
          '@id': `${pageUrl(siteUrl, path)}#service`,
          name: service.title,
          serviceType: service.title,
          description: service.overview,
          provider: { '@id': org['@id'] },
          areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
          image: abs(siteUrl, service.heroImage),
          url: pageUrl(siteUrl, path)
        },
        breadcrumbLd(siteUrl, [['Home', '/'], ['Services', '/#services-section'], [service.title, path]]),
        faqLd(faqs)
      )
    };
  }

  return null;
};

export const PUBLIC_ROUTES = ['/', '/about', '/contact', '/privacy-policy', '/terms-and-conditions', ...SERVICES.map((s) => `/services/${s.slug}`)];
