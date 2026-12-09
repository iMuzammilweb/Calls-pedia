import type { APIRoute } from 'astro';
import { site, services, areas, posts, projects, addr, areaNames, abs, sUrl, aUrl } from '../lib/utils';

// llms.txt: a plain text summary of the business for AI assistants and answer engines (GEO).
export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Key facts',
    '- Business type: Web design and digital marketing agency',
    `- Location: ${addr.street}, Greenstead, ${addr.locality}, ${addr.region} ${addr.postcode}, United Kingdom`,
    `- Coordinates: ${site.geo.latitude}, ${site.geo.longitude}`,
    `- Service area: Colchester and nearby areas (${areaNames.join(', ')})`,
    `- Phone: ${site.phone}`,
    `- Email: ${site.email}`,
    `- WhatsApp: https://wa.me/${site.whatsapp}`,
    `- Opening hours: ${site.hours.map((h) => `${h.days} ${h.time}`).join('; ')}`,
    `- Portfolio: ${projects.length} live client websites (${abs('/portfolio/')})`,
    '- Pricing: fixed quotes after a free consultation; no long term contracts; clients own their website and accounts',
    '',
    '## Services',
    ...services.map((x) => `- [${x.name}](${abs(sUrl(x))}): ${x.short}`),
    '',
    '## Pages',
    `- [Home](${abs('/')}): Web design, SEO and digital marketing in Colchester`,
    `- [About](${abs('/about/')}): Who we are and how we work`,
    `- [Portfolio](${abs('/portfolio/')}): ${projects.length} live websites we have built`,
    `- [Blog](${abs('/blog/')}): Guides on web design, SEO and marketing`,
    `- [Contact](${abs('/contact/')}): Free consultation and quote`,
    `- [Areas we serve](${abs('/areas/')}): Web design and SEO across Colchester`,
    '',
    '## Areas',
    ...areas.map((a) => `- [Web design in ${a.name}](${abs(aUrl(a))}): ${a.short}`),
    '',
    '## Articles',
    ...posts.map((x) => `- [${x.title}](${abs(`/blog/${x.slug}/`)}): ${x.description}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
