import { site } from '../data/site.js';
import { pages } from '../data/pages.js';
const paths = ['/', '/start', ...pages.map((p) => '/' + p.slug), '/careers'];
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${site.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
