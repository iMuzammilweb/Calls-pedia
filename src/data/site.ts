// Core business details. Edit here and every page, the sitemap, schema and llms.txt update on the next build.
const site = {
  name: 'Callspeedia',
  // Colour theme: 'blue' (default brand palette), 'orange', 'lime' or 'violet'.
  // Preview them all at /colour-options/ before choosing, then rebuild.
  theme: 'blue',
  // IMPORTANT: set this to your live domain before deploying.
  // It is used for canonical URLs, the sitemap, Open Graph tags and schema markup.
  url: 'https://www.callspeedia.co.uk',
  tagline: 'Web Design, SEO & Digital Marketing Agency in Colchester',
  description:
    'Callspeedia is a web design and digital marketing agency in Colchester, Essex. We build websites and online shops and provide SEO, Google Business Profile optimisation, social media and paid ads for local businesses.',
  phone: '+44 7496 225365',
  phoneE164: '+447496225365',
  whatsapp: '447496225365',
  email: 'callspeedia@gmail.com',
  // Contact forms post to FormSubmit (free, no backend needed).
  // The first submission sends an activation email to the address below, click it once to start receiving enquiries.
  formAction: 'https://formsubmit.co/callspeedia@gmail.com',
  address: {
    street: '2nd Floor, 20 North Street',
    locality: 'Romford',
    region: 'Essex',
    postcode: 'RM1 1BH',
    country: 'United Kingdom',
    countryCode: 'GB',
  },
  // Opening hours are placeholders, adjust to suit.
  hours: [
    { days: 'Monday to Friday', time: '9:00am to 6:00pm' },
    { days: 'Saturday', time: '10:00am to 2:00pm' },
    { days: 'Sunday', time: 'Closed' },
  ],
  hoursSchema: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
    { days: ['Saturday'], opens: '10:00', closes: '14:00' },
  ],
  // Service areas and their pages live in src/data/areas.ts.
  // Map coordinates for the office address (RM1 1BH, Romford), used in schema markup.
  geo: { latitude: 51.579137, longitude: 0.179862 },
  // Centre of the area we serve (Colchester). Used for the service area circle in schema and the geo meta tags.
  serviceGeo: { latitude: 51.8892, longitude: 0.9042 },
  // Add your profile URLs to show icons in the footer and include them in schema (sameAs).
  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },
};

export default site;
