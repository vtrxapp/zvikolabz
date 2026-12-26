// Vercel function for buyer agents: POST /api/agent (MCP over HTTP, JSON-RPC 2.0).
// Two actions: read prices, and prepare a request. It stores nothing and sends nothing.
import { packages, payment, wa, site } from '../src/data/site.js';
import { isValidContact } from '../src/scripts/contact.js';

const NEED = ['website', 'online store', 'web app', 'mobile app', 'design', 'chatbot or automation', 'not sure'];
export const tools = [
  { name: 'get_packages', description: 'All ZvikoLabz packages with prices in USD, deposits and what is included.', inputSchema: { type: 'object', properties: {}, additionalProperties: false } },
  { name: 'request_prototype_or_quote', description: 'Checks the details for a free website prototype, quote or call and returns a ready message. The buyer must open the link and send it themselves.', inputSchema: { type: 'object', additionalProperties: false, required: ['name', 'business', 'need', 'contact'], properties: { name: { type: 'string', maxLength: 80 }, business: { type: 'string', maxLength: 120, description: 'What kind of business it is' }, need: { type: 'string', enum: NEED }, contact: { type: 'string', maxLength: 120, description: 'WhatsApp number or email' }, package: { type: 'string', enum: packages.map((p) => p.id) }, call: { type: 'string', maxLength: 80, description: 'A preferred time for a short call. ZvikoLabz confirms it.' }, note: { type: 'string', maxLength: 600 } } } },
];

// 20 requests a minute for each address. Kept in memory, so it applies per running copy of the function.
const seen = new Map();
const limited = (ip, now = Date.now()) => { const a = (seen.get(ip) || []).filter((t) => now - t < 60000); a.push(now); if (seen.size > 5000) seen.clear(); seen.set(ip, a); return a.length > 20; };

const text = (o, isError) => ({ content: [{ type: 'text', text: typeof o === 'string' ? o : JSON.stringify(o, null, 2) }], ...(isError ? { isError } : {}) });
export function call(name, a = {}) {
  if (name === 'get_packages') return text({ currency: 'USD', packages: packages.map(({ id, name, line, price, period, terms, bestFor, features }) => ({ id, name, line, price, period, terms, bestFor, includes: features })), customWork: 'Chatbots, automation and custom software are quoted for free.', prototype: 'Every website starts with a free prototype before any payment.', payment });
  if (name !== 'request_prototype_or_quote') return null;
  const P = tools[1].inputSchema, bad = [];
  for (const k of P.required) if (typeof a[k] !== 'string' || !a[k].trim()) bad.push(`${k} is required`);
  for (const [k, v] of Object.entries(a)) { const d = P.properties[k]; if (!d) bad.push(`${k} is not a known field`); else if (typeof v !== 'string' || v.length > (d.maxLength || 60)) bad.push(`${k} is not valid`); else if (d.enum && !d.enum.includes(v)) bad.push(`${k} must be one of: ${d.enum.join(', ')}`); }
  if (typeof a.contact === 'string' && a.contact.trim() && !isValidContact(a.contact)) bad.push('contact must be a full phone number or an email address');
  if (bad.length) return text(`Please correct: ${[...new Set(bad)].join('; ')}.`, true);
  const p = packages.find((x) => x.id === a.package);
  const message = [`Hi ZvikoLabz! I'm ${a.name.trim()}.`, `Business: ${a.business}`, `I need: ${a.need}`, p && `Package: ${p.name}, ${p.price}`, a.call && `Call: ${a.call}`, a.note && `Note: ${a.note}`, `Reach me on: ${a.contact}`].filter(Boolean).join('\n');
  return text({ status: 'ready_to_send', sent: false, message, sendOnWhatsApp: wa(message), enquiryPage: `${site.url}/start`, next: 'Nothing has been sent. The buyer opens the WhatsApp link and presses send. ZvikoLabz replies to confirm.' });
}
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*'); res.setHeader('Access-Control-Allow-Headers', 'content-type, mcp-protocol-version, mcp-session-id'); res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST, OPTIONS'); return res.status(405).json({ error: 'Use POST with a JSON-RPC 2.0 message.' }); }
  if (limited(String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || 'unknown').split(',')[0])) { res.setHeader('Retry-After', '60'); return res.status(429).json({ error: 'Too many requests. Try again in a minute.' }); }
  const m = req.body, fail = (code, message, status = 200) => res.status(status).json({ jsonrpc: '2.0', id: m?.id ?? null, error: { code, message } });
  if (!m || typeof m !== 'object' || Array.isArray(m) || m.jsonrpc !== '2.0' || typeof m.method !== 'string') return fail(-32600, 'Invalid request', 400);
  if (m.id === undefined) return res.status(202).end();
  const ok = (result) => res.status(200).json({ jsonrpc: '2.0', id: m.id, result });
  if (m.method === 'initialize') return ok({ protocolVersion: ['2025-06-18', '2025-03-26'].includes(m.params?.protocolVersion) ? m.params.protocolVersion : '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'zvikolabz', version: '1.0.0' } });
  if (m.method === 'ping') return ok({});
  if (m.method === 'tools/list') return ok({ tools });
  if (m.method === 'tools/call') { const r = call(m.params?.name, m.params?.arguments); return r ? ok(r) : fail(-32602, 'Unknown tool'); }
  return fail(-32601, 'Method not found');
}
