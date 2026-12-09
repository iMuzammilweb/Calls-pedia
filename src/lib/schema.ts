// JSON-LD builders. Base.astro adds the business, website and webpage nodes to every page.
import { site, services, areas, abs, aUrl, sUrl, addr, type Crumb, type Faq } from './utils';

export const businessSchema = {
  '@type': 'ProfessionalService',
  '@id': abs('/#business'),
  name: site.name,
  url: abs('/'),
  logo: abs('/assets/img/icon-512.png'),
  image: abs('/assets/img/og-image.png'),
  description: site.description,
  telephone: site.phoneE164,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: addr.street,
    addressLocality: addr.locality,
    addressRegion: addr.region,
    postalCode: addr.postcode,
    addressCountry: addr.countryCode,
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.latitude, longitude: site.geo.longitude },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${addr.street}, ${addr.locality} ${addr.postcode}`)}`,
  areaServed: [
    { '@type': 'City', name: 'Colchester', sameAs: 'https://en.wikipedia.org/wiki/Colchester' },
    ...areas.filter((a) => !/^Colchester/.test(a.name)).map((a) => ({ '@type': 'Place', name: `${a.name}, Colchester`, url: abs(aUrl(a)) })),
    { '@type': 'GeoCircle', geoMidpoint: { '@type': 'GeoCoordinates', latitude: site.serviceGeo.latitude, longitude: site.serviceGeo.longitude }, geoRadius: '16000' },
  ],
  contactPoint: { '@type': 'ContactPoint', telephone: site.phoneE164, email: site.email, contactType: 'customer service', areaServed: 'GB', availableLanguage: ['en-GB'] },
  slogan: site.tagline,
  knowsAbout: ['Web design', 'WordPress development', 'Ecommerce website design', 'Shopify', 'WooCommerce', 'Local SEO', 'Technical SEO', 'Google Business Profile optimisation', 'Social media marketing', 'Google Ads', 'Facebook Ads', 'Website maintenance'],
  openingHoursSpecification: site.hoursSchema.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  sameAs: Object.values(site.social).filter(Boolean),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Digital marketing & web design services',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: abs(sUrl(s)) } })),
  },
};

export const websiteSchema = { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: site.name, inLanguage: 'en-GB', publisher: { '@id': abs('/#business') } };

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', url: '/' }, ...crumbs].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, ...(c.url ? { item: abs(c.url) } : {}) })),
});

export const faqSchema = (faqs: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
