# Callspeedia website

A fast static website built with [Astro](https://astro.build). Every page is prerendered to plain HTML in `dist/`, so it runs on any web host with no server code.

```
npm install       # first time only
npm run dev       # live preview with hot reload at http://localhost:4321
npm run build     # build the site into /dist
npm run preview   # preview the built /dist folder
```

## Where things live
| What | File |
| --- | --- |
| Business details (phone, email, address, hours, domain, social links, theme) | `src/data/site.ts` |
| Services (13 pages) | `src/data/services.ts` |
| Blog posts (`body` is HTML) | `src/data/blog.ts` |
| Portfolio and testimonials | `src/data/portfolio.ts` |
| Area pages (18 Colchester areas) and photo credits | `src/data/areas.ts` |
| Page layout, SEO head and JSON-LD | `src/layouts/Base.astro` |
| Header, footer and reusable sections | `src/components/*.astro` |
| Pages and routes | `src/pages/` (`[slug].astro` files build one page per service, post and area) |
| Sitemap, robots.txt, llms.txt | `src/pages/sitemap.xml.ts`, `robots.txt.ts`, `llms.txt.ts` |
| Shared helpers and constants (photo maps, URLs, themes, sitemap priorities) | `src/lib/utils.ts` |
| Schema builders (business, breadcrumbs, FAQs) | `src/lib/schema.ts` |
| Icons | `src/lib/icons.ts` |
| Design | `src/styles/global.css` |
| Behaviour (menu, animations, WebGL ripple, forms, filters) | `src/scripts/main.js` |
| Images, icons, social share image (`og-image.png`) | `public/assets/img/` (plus `public/favicon.ico` and `public/site.webmanifest`) |
| Logo and icon source files | `brand/` |

## Notes
- Portfolio: 28 real, live sites taken from the imuzammil.com portfolio. Their screenshots are in `public/assets/img/projects/`. Projects marked `featured: true` appear on the homepage.
- Testimonials are **still samples**. Replace them with genuine reviews in `src/data/portfolio.ts` before launch.
- Homepage hero photo: `public/assets/img/hero.jpg` (plus `hero-1200.jpg`). It shows Colchester Castle, from Wikimedia Commons (Jonathan Dann, CC BY-SA 4.0). Its credit is on the Photo Credits page.
- Other photos: `public/assets/img/photos/`. Each has a full size `.webp` and a smaller `-md.webp`. The Unsplash photos are generic stock images, so the alt text describes the picture and does not claim it shows your team. To use your own photo, replace both sizes under the same name. Which photo goes where is set in `src/lib/utils.ts` (`CAT_PHOTO`, `POST_PHOTO`) and the `photo` prop on each `PageHero`.
- Area pages: `src/data/areas.ts` holds the 18 areas (copy, postcode, landmarks, FAQs, nearby areas). It builds `/areas/` plus one page per area, e.g. `/areas/lexden/`. The same list drives the area chips, the footer links and the schema's `areaServed`. To add an area, copy an entry, write genuine local copy and add `area-<slug>.webp` and `area-<slug>-md.webp` to `public/assets/img/photos/`.
- Area photos come from Wikimedia Commons under Creative Commons licences, which require a credit. The credits (in `credits` in `areas.ts`) are listed on `/photo-credits/`, linked from the footer. Keep that page and its footer link while these photos are in use.
- Writing style: the copy avoids dashes and hyphens mid sentence, the word "whether" and filler words. Keep new text in the same style.
- No duplicate content: each page has its own copy. Shared sections (process steps, testimonials, the "Proudly local" block, the facts card) appear on the homepage only. Area pages take their service text from `src/data/area-services.ts`, and each service page shows its own example project (`SERVICE_PROJECT` in `src/lib/utils.ts`). When you add an area or service, write new text for it instead of copying another one.
- AI search (AEO/GEO): every build writes `llms.txt` (a plain text summary for AI assistants) and a `robots.txt` that lets the main AI crawlers in.
- `legacy/` holds the old zero dependency generator (`build.js`). Nothing uses it any more, so you can delete it.

## Colour theme
The site uses your brand palette (Electric Blue) by default. There are three alternative accents: `orange`, `lime` and `violet`.
- Compare them at `/colour-options/`. This page isn't linked from the site and isn't indexed.
- Preview any theme across the whole site by adding `?theme=orange` (or another theme name) to any URL. A bar at the bottom of the page lets you switch themes or exit.
- To make one permanent, set `theme` in `src/data/site.ts` and rebuild.
- The accent colours are defined at the top of `global.css` (`[data-theme='…']`).

## Before going live
1. Set `url` in `src/data/site.ts` to your real domain, then rebuild. This updates canonical URLs, the sitemap and the schema markup. `astro.config.mjs` reads the same value.
2. Replace the sample testimonials with genuine reviews, and check that every portfolio link is still live.
3. Check the opening hours and add your social media links.
4. Run `npm run build` and upload the **contents of `/dist`** to your web host's root folder. Netlify, Vercel and Cloudflare Pages can also build it straight from a Git repository (build command `npm run build`, output folder `dist`).
5. Send a test enquiry through the contact form. FormSubmit will email `callspeedia@gmail.com` a one time activation link. Click it so you receive future enquiries.
6. Submit `https://yourdomain/sitemap.xml` in Google Search Console, and link your Google Business Profile to the site.
