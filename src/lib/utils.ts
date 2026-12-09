// Shared helpers and constants used by layouts, components, pages and endpoints.
import site from '../data/site';
import { categories, services } from '../data/services';
import posts from '../data/blog';
import { projects } from '../data/portfolio';
import { areas, credits } from '../data/areas';

export { site, categories, services, posts, projects, areas, credits };

export type Service = (typeof services)[number];
export type Category = (typeof categories)[number];
export type Post = (typeof posts)[number];
export type Project = (typeof projects)[number];
export type Area = (typeof areas)[number];
export type Faq = { q: string; a: string };
export type Crumb = { name: string; url?: string };
export type Step = { t: string; d: string };

// Colour themes (see /colour-options/). The CSS for each lives in src/styles/global.css.
export const THEMES = [
  { id: 'blue', name: 'Electric Blue', note: 'Your supplied brand palette, confident, modern and trustworthy.', primary: '#2878FF', hover: '#438AFF', dark: '#1557D6', btnText: '#FFFFFF' },
  { id: 'orange', name: 'Signal Orange', note: 'Warm and energetic, closest to the reference design’s orange/red accents.', primary: '#FF6A1A', hover: '#FF8540', dark: '#D94E00', btnText: '#101114' },
  { id: 'lime', name: 'Volt Lime', note: 'A bold studio look that really pops against the dark backgrounds.', primary: '#C6F135', hover: '#D4F75E', dark: '#9BC40F', btnText: '#101114' },
  { id: 'violet', name: 'Royal Violet', note: 'Premium and creative, popular with design led agencies.', primary: '#7B61FF', hover: '#9580FF', dark: '#5B3FE0', btnText: '#FFFFFF' },
];
export const THEME = THEMES.some((t) => t.id === site.theme) ? site.theme : 'blue';

export const abs = (p: string) => site.url.replace(/\/$/, '') + p;
export const json = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c');
export const bySlug: Record<string, Service> = Object.fromEntries(services.map((s) => [s.slug, s]));
export const sUrl = (s: { slug: string }) => `/services/${s.slug}/`;
export const catOf = (id: string) => categories.find((c) => c.id === id)!;
export const aUrl = (a: { slug: string }) => `/areas/${a.slug}/`;
export const areaBySlug: Record<string, Area> = Object.fromEntries(areas.map((a) => [a.slug, a]));
export const areaNames = areas.map((a) => a.name);

export const tel = `tel:${site.phoneE164}`;
export const mailto = `mailto:${site.email}`;
export const addr = site.address;
export const addrLine = `${addr.street}, ${addr.locality}, ${addr.postcode}`;
const DEFAULT_WA = "Hi Callspeedia, I'd like to talk about a project for my business.";
export const wa = (msg: string = DEFAULT_WA) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
export const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// Wikimedia Commons licences (photo credits must stay on the page).
export const LICENSE_URL: Record<string, string> = {
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
};
export type Credit = { title: string; author: string; license: string; source: string };
export const creditFor = (key: string): Credit | undefined => (credits as Record<string, Credit>)[key];

// Photography (Unsplash licence) lives in public/assets/img/photos as <name>.webp (1800w) + <name>-md.webp (960w).
export const CAT_PHOTO: Record<string, [string, string]> = {
  web: ['svc-web', 'Web designer working on a website layout on a large monitor'],
  ecom: ['svc-ecom', 'Shopping bags representing online shop and ecommerce sales'],
  seo: ['svc-seo', 'SEO analytics dashboard showing website traffic growth'],
  marketing: ['svc-marketing', 'Managing social media marketing on a phone and laptop'],
};

export const CAT_LONG: Record<string, string> = {
  web: 'From brochure sites to bespoke builds, we design and develop fast, mobile first websites that make Colchester businesses look established, rank on Google and turn visitors into calls, bookings and enquiries.',
  ecom: 'From your own website to eBay and Etsy, we build and optimise online stores that are easy to manage, simple to buy from and connected across every channel you sell on.',
  seo: 'We help Colchester businesses climb Google and Google Maps with local SEO, technical fixes, on page optimisation and a fully optimised Google Business Profile.',
  marketing: 'Joined up campaigns across Google Ads, Facebook, Instagram and social media, planned around your goals, tracked properly and reported in plain English.',
};
// Shorter, different category copy for the homepage rows (the services page uses CAT_LONG), so the two pages do not repeat each other.
export const CAT_HOME: Record<string, string> = {
  web: 'Your website is often the first thing a Colchester customer sees. We design it to look established, load fast on a phone and turn visits into calls, bookings and enquiries.',
  ecom: 'Sell from your own online shop, Shopify, WooCommerce, eBay or Etsy. We set up the store, payments and delivery options, and keep stock in step across every channel.',
  seo: 'Show up when people in Colchester search Google and Google Maps for what you do. We fix the technical side, write pages that rank and keep your Google Business Profile active.',
  marketing: 'Paid ads and social media that reach the right people around Colchester. Every campaign has a clear budget, proper tracking and a monthly report in plain English.',
};
export const CAT_SHORT: Record<string, string> = { web: 'web design', ecom: 'ecommerce', seo: 'SEO', marketing: 'marketing' };

export const POST_PHOTO: Record<string, [string, string]> = {
  'local-seo-checklist-colchester-essex': ['post-local-seo', 'Planning a local SEO strategy with notes and a phone on a desk'],
  'how-much-does-a-website-cost-uk': ['post-website-cost', 'Small business owner working on a computer'],
  'shopify-vs-woocommerce-uk': ['post-shopify-woo', 'Customer paying by card in an online shop'],
  'google-business-profile-tips': ['post-gbp', 'Smartphone home screen with the Google Maps app'],
};
export const postPhotoName = (p: { slug: string }) => (POST_PHOTO[p.slug] || ['about'])[0];

/** Which portfolio filters a project belongs to, from its listed services. */
export const projectCats = (p: { services: string[] }) => {
  const c = ['web'];
  if (p.services.some((x) => /commerce|shopify|etsy|ebay/i.test(x))) c.push('ecom');
  if (p.services.some((x) => /seo/i.test(x))) c.push('seo');
  return c;
};

export const mainProcess: Step[] = [
  { t: 'Free consultation', d: 'We learn about your business, goals and customers, and spot the quick wins.' },
  { t: 'Strategy & proposal', d: 'You get a clear plan and a fixed quote. No jargon, no hidden costs.' },
  { t: 'Design & build', d: 'We design, build and test everything, keeping you updated at every step.' },
  { t: 'Launch & grow', d: 'We go live, track results and keep improving to grow your revenue.' },
];

/** One real portfolio project shown on each service page (a different one per service). */
export const SERVICE_PROJECT: Record<string, string> = {
  'website-design-development': 'grand-city-tour',
  'wordpress-development': 'tax-return-filers',
  'website-maintenance-support': 'wanvora-wealth',
  'ecommerce-website-design': 'eleva-healthcare',
  'shopify-woocommerce-development': 'greenchip-it',
  'ebay-store-setup': 'dr-anam',
  'etsy-shop-setup': 'daily-hairstyle',
  'local-seo': 'aces-vinyl-decking',
  'technical-on-page-seo': 'long-reach-tree',
  'google-business-profile': 'cape-boat-works',
  'digital-marketing': 'menus-mania',
  'social-media-marketing': 'ridepixel',
  'google-facebook-ads': 'jubilee-heights',
};
export const projectFor = (serviceSlug: string) => projects.find((p) => p.slug === SERVICE_PROJECT[serviceSlug]) || projects[0];

export const areaTitle = (a: Area) => `Web Design ${a.name}${/Colchester/.test(a.name) ? '' : ', Colchester'} | Callspeedia`;

/** Every indexable URL with its sitemap priority, in sitemap order. */
export const sitemapEntries = (): { loc: string; priority: string }[] => [
  { loc: '/', priority: '1.0' },
  { loc: '/services/', priority: '0.9' },
  ...services.map((s) => ({ loc: sUrl(s), priority: '0.9' })),
  { loc: '/about/', priority: '0.8' },
  { loc: '/portfolio/', priority: '0.8' },
  { loc: '/blog/', priority: '0.7' },
  ...posts.map((p) => ({ loc: `/blog/${p.slug}/`, priority: '0.6' })),
  { loc: '/contact/', priority: '0.9' },
  { loc: '/areas/', priority: '0.8' },
  ...areas.map((a) => ({ loc: aUrl(a), priority: '0.8' })),
  { loc: '/privacy-policy/', priority: '0.3' },
];

/** Wraps each word in a span, for the scroll-fill statement (main.js `[data-fill]`). */
export const words = (text: string) =>
  text
    .split(/\s+/)
    .map((w) => `<span class="w">${w}</span>`)
    .join(' ');
