// Shared by every page: menu, theme, pointer light, founder chip, chat, enquiry form, footer lettering.
import { hours, site, wa } from '../data/site.js';
import { WA } from '../lib/marks.js';
import { createChat } from './chat-logic.js';
import { isValidContact } from './contact.js';

const $ = (i) => document.getElementById(i), root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

const menu = (on) => { $('menu').classList.toggle('on', on); $('menu').inert = !on; $('hd').classList.toggle('open', on); $('mb').setAttribute('aria-expanded', on); $('mb').firstElementChild.textContent = on ? 'Close' : 'Menu'; };
$('mb').onclick = () => menu(!$('menu').classList.contains('on'));
$('ml').onclick = (e) => e.target.closest('a') && menu(false);
$('sw').onclick = () => root.classList.toggle('dark');

// Pointer: a white dot that carries a soft light over the dark areas. Mouse only.
if (!calm && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  const dot = el('div', { className: 'ptr', ariaHidden: 'true' }, el('i')), glow = el('div', { className: 'ptr glow', ariaHidden: 'true' }, el('i')); document.body.append(glow, dot);
  let x = 0, y = 0, gx = 0, gy = 0, run = false;
  const look = () => { const t = document.elementFromPoint(x, y); if (!t) return; const text = t.closest('input:not([type=radio]),textarea'); dot.classList.toggle('hit', !!t.closest('a,button,summary,label') && !text); const dark = root.classList.contains('dark') || !!t.closest('[data-dk],#menu,header.in,header.open,header.film,.chip>i'), white = !!t.closest('.chip,#cb,#chat,.dk .btn:not(.line)'); dot.classList.toggle('lt', !dark || white); glow.classList.toggle('lt', !dark); dot.style.visibility = text ? 'hidden' : ''; };
  const tick = () => { gx += (x - gx) * 0.16; gy += (y - gy) * 0.16; glow.style.transform = `translate3d(${gx}px,${gy}px,0)`; if (Math.abs(x - gx) + Math.abs(y - gy) > 0.3) requestAnimationFrame(tick); else run = false; };
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || !(e.clientX + e.clientY)) return; x = e.clientX; y = e.clientY; if (!root.classList.contains('gp')) { gx = x; gy = y; root.classList.add('gp'); } dot.style.transform = `translate3d(${x}px,${y}px,0)`; look(); if (!run) { run = true; requestAnimationFrame(tick); } }, { passive: true });
  addEventListener('scroll', () => root.classList.contains('gp') && look(), { passive: true });
  document.addEventListener('mouseleave', () => root.classList.remove('gp'));
}

// The green dot on the founder chip shows only during working hours, 8am to 6pm in Harare (UTC+2).
const hour = (new Date().getUTCHours() + 2) % 24; document.querySelector('.chip').classList.toggle('off', hour < hours.open || hour >= hours.close);

// Chat: answers the question first. It asks for contact details only when someone wants a prototype or quote.
let chat, queue = Promise.resolve();
const log = $('log'), quick = $('qk'), down = () => { log.scrollTop = log.scrollHeight; }, wait = (n) => new Promise((r) => setTimeout(r, calm ? 0 : n));
const show = (r) => (queue = queue.then(async () => {
  quick.replaceChildren();
  for (const m of r.say) {
    await wait(260); const p = el('p', { textContent: m.text }); log.append(p);
    if (m.link) { const a = el('a', { textContent: m.link.text, href: m.link.href }); if (/^https/.test(m.link.href)) { a.target = '_blank'; a.rel = 'noopener'; } if (m.link.href.startsWith('https://wa.me/')) a.insertAdjacentHTML('afterbegin', WA); log.append(a); }
    down();
  }
  quick.replaceChildren(...r.quick.map((t) => el('button', { type: 'button', textContent: t, onclick: () => send(t) }))); quick.scrollLeft = 0; down();
}));
const send = (t) => { if (!t.trim()) return; log.append(el('p', { className: 'me', textContent: t })); down(); show(chat.reply(t)); };
const open = (on) => { $('chat').classList.toggle('on', on); $('chat').inert = !on; $('cb').setAttribute('aria-expanded', on); if (on) { if (!chat) { chat = createChat(); show(chat.hello()); } $('ci').focus({ preventScroll: true }); } else $('cb').focus({ preventScroll: true }); };
$('cb').onclick = () => open(!$('chat').classList.contains('on')); $('cx').onclick = () => open(false);
$('cf').onsubmit = (e) => { e.preventDefault(); const v = $('ci').value; $('ci').value = ''; send(v); };
addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if ($('menu').classList.contains('on')) { menu(false); $('mb').focus(); } else if ($('chat').classList.contains('on')) open(false); });

// Enquiry form: nothing leaves the page until the visitor presses WhatsApp or email.
const f = $('ask');
if (f) {
  const days = $('days');
  if (days) {
    const pick = (name, value, text) => { const r = el('input', { type: 'radio', name, value }); return el('label', {}, r, text); }, d = new Date(), out = [];
    while (out.length < 7) { d.setDate(d.getDate() + 1); out.push(d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })); }
    days.append(...out.map((t) => pick('day', t, t)));
    $('times').append(...Array.from({ length: hours.close - hours.open }, (_, i) => `${String(i + hours.open).padStart(2, '0')}:00`).map((t) => pick('time', t, t)));
  }
  const want = new URLSearchParams(location.search).get('package'); if (want) { const r = [...f.querySelectorAll('[name=package]')].find((i) => i.dataset.id === want); if (r) r.checked = true; }
  f.addEventListener('input', () => { $('err').textContent = ''; });
  f.onsubmit = (e) => {
    e.preventDefault(); const v = new FormData(f), g = (n) => (v.get(n) || '').trim(), bad = !g('name') ? ['name', 'Please add your name.'] : !isValidContact(g('contact')) ? ['contact', 'Please check the WhatsApp number or email.'] : 0;
    $('err').textContent = bad ? bad[1] : ''; if (bad) { f.elements[bad[0]].focus(); return; }
    const text = [`Hi ZvikoLabz! I'm ${g('name')}.`, g('business') && `Business: ${g('business')}`, g('need') && `I need: ${g('need')}`, g('package') && `Package: ${g('package')}`, g('note') && `Note: ${g('note')}`, (g('day') || g('time')) && `Call: ${[g('day') || 'any day', g('time') && `${g('time')} Harare time`].filter(Boolean).join(', ')}`, `Reach me on: ${g('contact')}`].filter(Boolean).join('\n');
    $('sum').textContent = text; $('sw1').href = wa(text); $('sm1').href = `mailto:${site.email}?subject=${encodeURIComponent('New project')}&body=${encodeURIComponent(text)}`; f.hidden = true; $('done').hidden = false; $('done').focus();
  };
  $('edit').onclick = () => { $('done').hidden = true; f.hidden = false; };
}
if (!calm) root.classList.add('m');
// Inside pages: the header takes the colour of the section behind it. The homepage has its own version.
if (!$('hero')) { const dk = [...document.querySelectorAll('[data-dk]')], tone = () => $('hd').classList.toggle('in', dk.some((e) => { const r = e.getBoundingClientRect(); return r.top <= 58 && r.bottom > 30; })); addEventListener('scroll', tone, { passive: true }); tone(); }
new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { const m = e.target; m.classList.add('on'); setTimeout(() => m.classList.add('fin'), 2600); o.disconnect(); } }), { threshold: 0.35 }).observe($('mark'));
