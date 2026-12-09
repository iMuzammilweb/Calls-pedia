import type { APIRoute } from 'astro';
import { abs } from '../lib/utils';

// Search engines and AI answer engines (ChatGPT, Claude, Perplexity, Gemini) are all welcome.
const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'];
const rules = 'Allow: /\nDisallow: /thank-you/\nDisallow: /colour-options/';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\n${rules}\n\n${aiBots.map((b) => `User-agent: ${b}\n${rules}`).join('\n\n')}\n\nSitemap: ${abs('/sitemap.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
