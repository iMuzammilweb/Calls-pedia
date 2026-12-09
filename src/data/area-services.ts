// What each service means for businesses in a specific area, shown in the "Our services in <area>" section
// of each area page. Keyed by area slug, then service slug (the three services listed in areas.ts).
// Every line is written for that area, so area pages do not repeat the generic service descriptions.
// Copy rules: no dashes or hyphens mid sentence, no "whether", no filler words, real local detail.

export const areaServiceNotes: Record<string, Record<string, string>> = {
  'colchester-city-centre': {
    'website-design-development': 'A shop on Eld Lane or a bar in the Dutch Quarter competes with every chain on the High Street. We design websites that show your stock, menu or prices clearly and load fast on a phone in Culver Square.',
    'local-seo': 'City centre searches are the most crowded in Colchester. We build location pages, local links and reviews so you show for searches like “café near Colchester Castle” and not only for your business name.',
    'google-business-profile': 'Visitors around Castle Park and Firstsite pick a place from the Google map pack. We set your opening hours, photos, menu or product links and Google posts so your listing beats the shop next door.',
  },
  lexden: {
    'website-design-development': 'Clinics and advisers on Lexden Road need a website that looks as established as their practice. We build calm, clear sites with a page for each treatment or service, team profiles and an online enquiry form.',
    'local-seo': 'People in Lexden look for a dentist, physio or tutor within a mile or two of home. We target Lexden, CO3 and nearby Prettygate searches so you appear on the map for those short trips.',
    'technical-on-page-seo': 'Many Lexden practices run on an older website that loads slowly and confuses Google. We fix speed, broken links, duplicate pages and missing schema, then rewrite page titles so each service can rank.',
  },
  stanway: {
    'ecommerce-website-design': 'Retailers near Tollgate and Lakelands can sell to the same customers online. We build shops with click and collect, local delivery zones and stock that matches your till, so online orders fit how your counter already works.',
    'shopify-woocommerce-development': 'Stanway trade counters often outgrow a basic Shopify theme or a slow WooCommerce install. We migrate your products, set trade pricing and account logins, and connect the shop to Xero or your stock system.',
    'local-seo': 'Stanway sits between the A12 and the Western Bypass, so customers come from Copford, Marks Tey and Lexden too. We set up service area pages and citations so garages and home services rank across that whole patch.',
  },
  highwoods: {
    'website-design-development': 'Most Highwoods businesses run from home, so the website does the job of a shop front. We build simple, affordable sites with prices, availability and reviews, plus a contact form that lands straight in your inbox.',
    'google-business-profile': 'A profile with a hidden address lets childminders, dog walkers and cleaners show on the map around Highwoods Country Park without showing their home. We set your service area, categories and review link.',
    'social-media-marketing': 'Highwoods parents and dog owners swap recommendations in local Facebook groups. We plan simple monthly posts, before and after photos and offers that get your name passed around the estate.',
  },
  'mile-end': {
    'website-design-development': 'Clinics and coaches near Colchester General Hospital and the Community Stadium need online booking that works on a phone. We build sites with clear treatment lists or class timetables and connect booking tools like Cliniko.',
    'technical-on-page-seo': 'New homes at the Northern Gateway bring new local searches every month. We make sure your site loads quickly, uses clean URLs and LocalBusiness schema, and has a page for each service so Google can match those searches.',
    'google-facebook-ads': 'Google Ads put a Mile End gym or physio above the map for CO4 searches straight away. We set a radius around Mile End Road, a daily budget you control and call tracking so you see what works.',
  },
  greenstead: {
    'website-design-development': 'Takeaways, barbers and repair shops in Greenstead need a site that shows prices and opening times in seconds. We build quick, low cost websites with a menu or price list you can edit yourself, plus a WhatsApp button.',
    'google-business-profile': 'Students at the University of Essex search Google Maps for food, haircuts and phone repairs. We fill in every profile field, add real photos and set up a review link you can print on a card by the till.',
    'social-media-marketing': 'Greenstead customers follow local shops on Instagram and TikTok. We create short videos and posts around term dates, deals and new stock so your shop stays in front of students and families.',
  },
  prettygate: {
    'website-design-development': 'Prettygate is full of one person businesses run from home. We build tidy websites that list your services, area and prices, so customers from The Commons to Gosbecks Road can book without a long phone call.',
    'google-business-profile': 'Home based hairdressers, tutors and mechanics can hide their address and still rank across CO3. We set your service area, add your services with prices and help you collect your first twenty reviews.',
    'website-maintenance-support': 'Many Prettygate sole traders have a website nobody has touched in years. Our maintenance plan keeps WordPress, plugins and backups up to date each month and makes your small changes for you.',
  },
  'shrub-end': {
    'website-design-development': 'Trades around Shrub End Road win work on trust. We build websites with a gallery of real jobs, your Gas Safe or NICEIC details where they apply, and a quote form that asks for the right details first time.',
    'local-seo': 'People search for an electrician or roofer from Shrub End and Stanway alike. We build a page for each service and the areas you cover, then manage your citations so your name and number match everywhere.',
    'google-facebook-ads': 'Emergency jobs come through paid search. We run call focused Google Ads for Shrub End plumbers, roofers and garages, with ads paused outside your working hours and every call tracked.',
  },
  'old-heath': {
    'website-design-development': 'Takeaways and shops on Old Heath Road need a site that shows the menu, prices and opening times on a phone. We build quick sites that link to your ordering app or take orders directly, so you keep more of each sale.',
    'google-business-profile': 'A complete profile with photos, a menu and opening hours helps you show for “takeaway near me” from Old Heath and the Hythe. We add regular posts and answer questions so the listing stays fresh.',
    'local-seo': 'Builders and cleaners around Fingringhoe Road cover all of CO2. We create a page for each service, add nearby areas like Rowhedge and the Hythe, and build local citations so you rank beyond your own street.',
  },
  'the-hythe': {
    'website-design-development': 'Start ups and studios at University Quays need a site that looks credible to investors and clients. We design clean, modern websites with a portfolio, case studies and a contact flow that suits business buyers.',
    'technical-on-page-seo': 'Software firms and makers at the Hythe often run sites on Webflow, Squarespace or custom code. We audit speed, indexing and structured data, and fix the issues that stop new product pages from ranking.',
    'social-media-marketing': 'Hythe Quay food businesses and student lettings live on Instagram. We plan posts around term dates and riverside events, show you how to take good photos on your phone, and track which posts bring in messages.',
  },
  myland: {
    'website-design-development': 'Chesterwell and Braiswick families look for nurseries, clubs and trainers close to home. We build welcoming websites with timetables, fees and online sign up forms so parents can enrol without a phone call.',
    'google-business-profile': 'New streets in Chesterwell often show the wrong location on Google Maps. We set your pin, service area and categories correctly so Myland customers find you, then help you gather reviews from them.',
    'social-media-marketing': 'Myland has busy community Facebook groups and school parent networks. We post regular class updates, offers and photos so your fitness class, nursery or home service is the one neighbours recommend.',
  },
  wivenhoe: {
    'website-design-development': 'Wivenhoe pubs, cafés and holiday lets need a site that sells the riverside setting. We use your own photos of the quay, add menus or availability, and connect direct booking so fewer guests come through platforms.',
    'etsy-shop-setup': 'Wivenhoe has a strong maker scene. We set up Etsy shops with keyword research, better photos and titles, and shipping profiles, so your prints, ceramics or jewellery reach buyers well beyond the Colne.',
    'google-business-profile': 'Day visitors arriving by train or along the river path check Google Maps first. We make sure your Wivenhoe pub, café or gallery shows opening hours, photos and walking directions from the station.',
  },
  'west-mersea': {
    'website-design-development': 'Mersea Island businesses are busy in summer and quiet in winter. We build websites with seasonal opening hours, a link to tide times for The Strood and table or berth booking, so visitors plan before they cross.',
    'local-seo': 'Visitors search for oysters or a holiday let in West Mersea weeks before a trip. We target those searches with their own pages, reviews and consistent listings on Google, Tripadvisor and visitor guides.',
    'google-facebook-ads': 'Short Google and Facebook campaigns in spring and summer fill rooms and tables on Mersea. We aim them at people in Colchester, Chelmsford and London planning a trip to the coast, then pause them in the off season.',
  },
  tiptree: {
    'ecommerce-website-design': 'Tiptree food producers and farm shops can sell boxes, hampers and preserves online. We build shops with delivery dates, local collection slots and gift options, with allergen and ingredient details on every product page.',
    'shopify-woocommerce-development': 'We set up Shopify or WooCommerce for Tiptree growers and producers, with subscription boxes, wholesale price lists and stock that updates when you sell at markets or from the farm gate.',
    'local-seo': 'Church Road shops and Tiptree trades compete with businesses in Maldon, Witham and Colchester. We build local pages and citations around Tiptree, Tolleshunt Knights and Messing so nearby customers find you first.',
  },
  'marks-tey': {
    'website-design-development': 'Marks Tey haulage firms and trade suppliers sell to other businesses. We build clear websites with service areas, fleet or stock details and credit account forms, so buyers can check you out before they call.',
    'technical-on-page-seo': 'Business to business firms near the A12 and A120 junction often have large, old sites full of thin pages. We fix crawl errors, merge duplicate pages and add schema so Google understands every service and depot you run.',
    'google-facebook-ads': 'Google Ads help Marks Tey garages and tyre centres reach drivers on the A12 who need help today. We run call campaigns with location assets and a tight radius, so you pay only for nearby clicks.',
  },
  dedham: {
    'website-design-development': 'Dedham Vale draws visitors from London, Essex and Suffolk. We build websites for tearooms, galleries and B&Bs that show off the setting, list opening times and walking routes, and take bookings online.',
    'ecommerce-website-design': 'Galleries and gift shops in Dedham can keep selling after the summer visitors leave. We build online shops for prints, crafts and local produce, with gift wrap options and delivery across the UK.',
    'local-seo': 'Visitors search for a tearoom in Dedham or a wedding venue in Dedham Vale before they travel. We build a page for each of those searches, keep your Google and Tripadvisor listings consistent, and grow your reviews.',
  },
  rowhedge: {
    'website-design-development': 'Rowhedge has waterfront pubs and plenty of home based professionals. We build websites that tell your story, show your work or menu, and let customers book or enquire from a phone in a couple of taps.',
    'google-business-profile': 'Rowhedge is small, so most customers come from Colchester, Wivenhoe and Abberton. We set your service area to cover them, add photos of the waterfront and your work, and reply to reviews for you.',
    'website-maintenance-support': 'Our monthly care plan keeps Rowhedge business websites secure and up to date. We handle WordPress updates, backups, uptime checks and small text or photo changes, so your attention stays on customers.',
  },
  copford: {
    'website-design-development': 'Farms, livery yards and rural trades around Copford Green need a site that works on a weak country signal. We build light, fast pages with directions, opening times and seasonal produce or price lists.',
    'local-seo': 'Copford sits on London Road between Stanway and Marks Tey. We target searches along that stretch and in the villages around it, so tree surgeons, builders and farm shops rank beyond the village itself.',
    'google-business-profile': 'Rural addresses often appear in the wrong place on Google Maps. We correct your pin, add a clear photo of the entrance and your opening hours, and keep your farm shop or yard listing current through the seasons.',
  },
};
