// A plain summary for AI assistants.
import { packages, payment, site, hours, wa } from '../data/site.js';
import { pages, prices } from '../data/pages.js';
const body = `# ZvikoLabz

> Web and software studio. Websites, online stores, mobile apps, chatbots, automation and custom software for small businesses in any country. Every website starts with a free prototype before any payment.

## Prices (USD)
${packages.map((p) => `- ${p.name} (${p.line}): ${p.price}, ${p.period}. ${p.terms}. Best for: ${p.bestFor}. Includes: ${p.features.join('; ')}.`).join('\n')}
- Chatbots, automation and custom software: free quote.

${payment}

## How to start
- Enquiry page with call times: ${site.url}/start
- Open every day, ${hours.text}, UTC+2
- WhatsApp: ${wa('Hi ZvikoLabz!')}
- For agents: POST ${site.url}/api/agent (MCP over HTTP, tools: get_packages, request_prototype_or_quote)

## Pages
${pages.map((p) => `- [${p === prices ? 'All packages and what changes the price' : p.title}](${site.url}/${p.slug})`).join('\n')}
- [Careers](${site.url}/careers)
`;
export const GET = () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
