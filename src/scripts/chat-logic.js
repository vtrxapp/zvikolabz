// Chatbot rules, with no page code, so they can be tested.
// Principle: answer a direct question first, then return to where we were.
import { pkg, payment, site, wa } from '../data/site.js';
import { isValidContact } from './contact.js';

const starter = pkg('starter'), pro = pkg('professional'), shop = pkg('ecommerce'), care = pkg('care'), sprint = pkg('sprint'), app = pkg('app');
const human = { text: 'Message us on WhatsApp', href: wa('Hi ZvikoLabz! I have a question.') };
const careText = `${care.name} is ${care.price} ${care.period}, with no deposit. It includes the full build, hosting, updates, WhatsApp support and content changes.`;

// Order matters: the first match in a group wins.
const answers = [
  { g: 'job', re: /\b(jobs?|career|careers|vacanc\w*|hiring|sales agent|sales rep(resentative)?s?|commission|work for you)\b/, a: () => ({ text: "We're hiring Sales Representatives in Zimbabwe. It's commission-based, and you earn 15% on every sale. The details and how to apply are on the careers page.", link: { text: 'See the role', href: '/careers' } }) },
  { g: 'deposit', re: /\b(deposit|upfront|up front|instal?lments?|milestones?|pay (it )?(later|in parts|half))\b/, a: () => ({ text: `${starter.name} and ${pro.name} need a 50% deposit, with the balance on delivery. ${shop.name} is a ${shop.terms}. ${care.name} needs no deposit, on a 12-month minimum. The website prototype is free.` }) },
  { g: 'payment', re: /\b(ecocash|innbucks|omari|bank transfer|cash|paypal|visa|mastercard|credit card|debit card|payment methods?|how (do|can|would) (i|we) pay|currency|zig|usd)\b/, a: () => ({ text: `${payment} If you need to pay another way, ask us before you start.`, link: human }) },
  { g: 'price', re: /\b(prices?|pricing|cost|costs|how much|charges?|fees?|rates?|budget|expensive|cheap\w*|afford\w*|packages?|plans?|monthly|per month|quote for|quotation)\b/, a: (t) => {
    if (/\b(chat ?bots?|bots?|automat\w*|custom|crm|booking system)\b/.test(t)) return { text: 'That is priced around what your business needs, and the quote is free. Tell me about your business and we will work it out.' };
    if (/\b(apps?|android|ios|iphone)\b/.test(t)) return { text: `A mobile app starts at $1,500 for up to 10 screens, with design included. If you want to test the idea first, a ${sprint.name} is ${sprint.price} and takes 3\u20135 days.` };
    if (/\b(store|shop online|online shop|e-?commerce|sell online|products)\b/.test(t)) return { text: `An online store starts at $600, with ${shop.terms}. It includes a product catalogue, EcoCash or bank transfer payments, basic stock tracking and a WhatsApp alert for every order.` };
    if (/\b(monthly|per month|month|care)\b/.test(t)) return { text: careText };
    return { text: `${starter.name} is ${starter.price} for up to 5 pages and ${pro.name} is ${pro.price} for up to 10 pages, both once-off with a 50% deposit. Online stores start at $600. Or pay ${care.price} ${care.period}, with no deposit. You see a free prototype first.`, link: { text: 'Compare packages', href: '/prices' } };
  } },
  { g: 'proto', re: /\b(prototypes?|samples?|mock ?ups?|demo|free|try|preview|see it (first|before))\b/, a: () => ({ text: 'Yes, the website prototype is free. You tell us about your business, we design your website and share it with you, and you tell us what to change. You pay only if you want us to finish and launch it.' }) },
  { g: 'time', re: /\b(how (long|fast|soon|quick\w*)|timeline|turnaround|deadline|delivery time|when (can|will|would|could)|how many (days|weeks))\b/, a: () => ({ text: `${starter.name} and ${pro.name} websites take 5\u201310 business days. A ${sprint.name} takes 3\u20135 days. Stores, apps, chatbots and custom tools are timed once we know the details.` }) },
  { g: 'proof', re: /\b(portfolio|past (work|clients)|previous (work|clients)|examples?|clients? (i|we) can|your (work|clients)|reviews?|testimonials?|case stud\w*|references?|legit|scam|trust)\b/, a: () => ({ text: "We don't have client stories published yet, so the apps on this site are our own projects and concepts, labelled as such. The free prototype lets you judge our work on your own business before you pay.", link: { text: 'See the work', href: '/#work' } }) },
  { g: 'changes', re: /\b(revisions?|changes|don'?t like|not happy|unhappy|refunds?|edit it)\b/, a: (t) => /refund/.test(t) ? { text: 'I am not able to answer refund questions here. Please ask us on WhatsApp before you pay, so you have the answer in writing. The prototype itself is free.', link: human } : { text: 'Every package includes at least one round of changes before final delivery, and you approve a written brief first. Business + Care also includes content changes after launch.' } },
  { g: 'hosting', re: /\b(hosting|host|domain|renewal|after (the |one |a )?(first )?year)\b/, a: () => ({ text: `Hosting and updates are included in ${care.name}. ${starter.name} includes a custom domain for the first year. For hosting and yearly costs on the once-off packages, ask us to confirm them before you start.`, link: human }) },
  { g: 'support', re: /\b(support|maintenance|maintain|after (it )?launch\w*|updates?|aftercare|breaks?)\b/, a: () => ({ text: `Every project includes 30 days of support after delivery. ${care.name} adds hosting, updates and WhatsApp support for as long as the plan is active.` }) },
  { g: 'place', re: /\b(where are you|located|location|based|which country|zimbabwe|harare|bulawayo|international|abroad|overseas|office)\b/, a: () => ({ text: 'We work online with businesses in Zimbabwe and other countries, so there is no need to meet in person.' }) },
  { g: 'hours', re: /\b(opening hours|working hours|business hours|office hours|hours|open|closed|closing|what time|weekends?|saturdays?|sundays?)\b/, a: () => ({ text: 'We are open every day, weekends included, from 8am to 6pm, Harare time (CAT). You can message us at any time and we reply when we are open.', link: human }) },
  { g: 'human', re: /\b(human|real person|someone|agent|speak to|talk to|your (number|phone|email|whatsapp)|contact you|reach you|call (you|me)|book a call|meeting|appointment with you)\b/, a: (t) => /\b(call|meeting|appointment)\b/.test(t) ? { text: 'You can ask for a call on our enquiry page. Choose the time that suits you and we will confirm it on WhatsApp.', link: { text: 'Request a call', href: '/start' } } : { text: "You can reach us on WhatsApp. Tap below and it opens a chat with us.", link: human } },
  { g: 'tech', re: /\b(technical|understand (tech\w*|computers)|not good with|do i need to know|difficult)\b/, a: () => ({ text: 'You do not need any technical knowledge. We explain everything in plain language and set it all up for you.' }) },
  { g: 'tools', re: /\b(integrat\w*|connect\w*|works? with|link (it )?to)\b/, a: () => ({ text: 'WhatsApp buttons and Google Business Profile setup are part of our website packages, and online stores add EcoCash payments and WhatsApp order alerts. For anything else, tell us the tool and we will say whether it can be connected before you pay.', link: human }) },
  { g: 'service', re: /\b(chat ?bots?|bots?)\b/, a: () => ({ text: "A chatbot answers your customers' common questions at any time of day. If it can't answer something, it collects their details so you can follow up. Quotes are free." }) },
  { g: 'service', re: /\b(automat\w*|reminders?|follow-?ups?)\b/, a: () => ({ text: 'We can make repeated tasks happen on their own, such as reminders and follow-ups. It is quoted for free, based on what you do today.' }) },
  { g: 'service', re: /\b(mobile apps?|apps?|android|ios|iphone)\b/, a: () => ({ text: `Yes, we build apps for iPhone and Android, from $1,500 for up to 10 screens. We handle the app store submission too.` }) },
  { g: 'service', re: /\b(google|seo|rank|found online|find me|find us)\b/, a: () => ({ text: `Every website package includes setting up your Google Business Profile. ${pro.name} is also set up so people can find you on Google. No one can promise a particular position.` }) },
  { g: 'service', re: /\b(online stores?|online shop|e-?commerce|sell online|bookings?|booking system|crm|custom)\b/, a: (t) => /store|shop|commerce|sell/.test(t) ? { text: `Yes. Online stores start at $600 and include a catalogue, EcoCash or bank transfer payments, stock tracking and WhatsApp order alerts.` } : { text: 'Yes, we build booking and customer tools around how you work. The quote is free.' } },
  { g: 'service', re: /\b(what (do|can) you (do|offer|build)|services?|what is zvikolabz|who are you|help me with|what else)\b/, a: () => ({ text: 'We build websites, online stores, chatbots, automation and custom business tools. Websites start with a free prototype.' }) },
];

export const looksLikeQuestion = (t) => /\?/.test(t) || /^(how|what|whats|what's|when|where|who|why|which|do|does|did|can|could|is|are|will|would|should|tell me|explain|i want to know|price|prices|pricing|cost)\b/i.test(t.trim());

export function findAnswer(text) {
  const t = text.toLowerCase().replace(/\u2019/g, "'");
  const hits = [];
  for (const x of answers) if (!hits.some((h) => h.g === x.g) && x.re.test(t)) hits.push(x);
  // A price or time question that names a service wants the price or time.
  const main = hits.filter((h) => !(h.g === 'service' && hits.length > 1));
  // "Free" inside a price question is already covered by the price answer.
  const list = main.filter((h) => !(h.g === 'proto' && main.some((m) => m.g === 'price') && !/prototype|sample|mock/.test(t))).slice(0, 2);
  if (!list.length) return null;
  const out = list.map((h) => h.a(t));
  return { text: out.map((o) => o.text).join('\n\n'), link: (out.find((o) => o.link) || {}).link };
}

const TYPES = [
  ['Salon, barber or beauty', /\b(salons?|barbers?|beauty|hair\w*|nails?|spa|braid\w*)\b/i],
  ['Guesthouse or lodge', /\b(guest ?house|lodge|hotel|bnb|b&b|airbnb)\b/i],
  ['Restaurant or food', /\b(restaurants?|cafe|caf\u00e9|catering|bakery|takeaway|food)\b/i],
  ['Church or school', /\b(church|school|college|ministry|creche|preschool)\b/i],
  ['Shop or retail', /\b(shops?|boutique|retail|hardware|grocery|tuck ?shop|supermarket)\b/i],
];
export const businessType = (t) => (TYPES.find(([, re]) => re.test(t)) || [])[0] || '';

const PROBLEMS = [
  ["Customers can't easily find us", 'a simple business website', /website|site|find|online|visible|page/i],
  ["We're slow to answer enquiries", 'a chatbot that answers common questions', /slow|repl|answer|enquir|messages|chatbot/i],
  ['Too much repetitive admin work', 'automating the tasks you repeat', /admin|repeti|automat|paperwork|time/i],
  ['Keeping track of customers is messy', 'one simple place for your customer details', /track|messy|customers|records|crm|notebook/i],
  ['Not sure, just exploring', 'starting with a free website prototype', /not sure|explor|don'?t know|unsure/i],
];

const wantsToStart = (t) => /^(yes|yeah|yep|sure|ok|okay|please|start|get started|let'?s (go|start|do it))\b[\s.!]*$/i.test(t.trim())
  || /\b(i|we)('d| would|'m| am)?\s*(also |really |just )?(want|need|like|love|looking for|interested in|ready)\b/i.test(t)
  || /\b(sign me up|get (my|a|the) (free )?(prototype|quote)|build me|make me|design me|start my)\b/i.test(t);

// Returns what the bot says next: { say: [{text, link}], quick: [labels], focus }
export function createChat() {
  const s = { step: 'open', business: '', problem: '', name: '', contact: '' };
  const OPEN = ['Prices', 'How does the free prototype work?', 'How long does it take?', 'Get my free prototype'];
  const NEXT = ['Get my free prototype', 'Request a call', 'Ask something else'];

  const ask = {
    business: () => ({ text: 'What kind of business do you run?', quick: TYPES.map((x) => x[0]).concat('Something else') }),
    problem: () => ({ text: 'What would help you most right now?', quick: PROBLEMS.map((p) => p[0]) }),
    name: () => ({ text: "What's your name?", quick: [] }),
    contact: () => ({ text: "What's the best WhatsApp number or email to reach you on?", quick: [] }),
  };
  const go = (step, before = []) => { s.step = step; const q = ask[step](); return { say: [...before, { text: q.text }], quick: q.quick }; };
  const begin = (before = []) => go(!s.business ? 'business' : !s.problem ? 'problem' : !s.name ? 'name' : 'contact', before);

  function reply(raw) {
    const text = raw.trim();
    const open = s.step === 'open' || s.step === 'done';
    if (text === 'Ask something else') return { say: [{ text: 'Of course. What would you like to know?' }], quick: OPEN.slice(0, 3) };
    if (text === 'Request a call') return { say: [{ text: 'Choose the time that suits you on our enquiry page and we will confirm it on WhatsApp.', link: { text: 'Request a call', href: '/start' } }], quick: ['Get my free prototype'] };
    if (/^(stop|cancel|never ?mind|no thanks?|no)[.!]?$/i.test(text) && !open) { s.step = 'open'; return { say: [{ text: 'No problem. Ask me anything whenever you like.' }], quick: OPEN.slice(0, 3) }; }

    if (s.step === 'contact' && isValidContact(text)) {
      s.contact = text; s.step = 'done';
      const msg = `Hi ZvikoLabz! I'm ${s.name}. My business: ${s.business}. What I need help with: ${s.problem}. You can reach me on: ${s.contact}.`;
      return { say: [{ text: `Thank you, ${s.name}. Tap below to send this to our team on WhatsApp. Nothing is sent until you do.`, link: { text: 'Send to WhatsApp', href: wa(msg) } }], quick: [] };
    }

    // In the middle of a form, only a clear question interrupts it.
    const found = open || looksLikeQuestion(text) || s.step === 'contact' ? findAnswer(text) : null;
    if (open) {
      const type = businessType(text); if (type) s.business = type;
      const starts = wantsToStart(text) || text === 'Get my free prototype';
      if (starts && s.step === 'done') { Object.assign(s, { step: 'open', problem: '', contact: '' }); }
      const isAsk = looksLikeQuestion(text) || /how much|how long/i.test(text);
      if (starts && !isAsk) return begin([{ text: 'Good, let us set that up. It takes a minute.' }]);
      if (found) return { say: [found, ...(type && !starts ? [] : [])], quick: NEXT };
      if (/^(hi|hello|hey|hie|good (morning|afternoon|evening)|makadii|mhoro|salibonani)\b/i.test(text)) return { say: [{ text: 'Hello! What would you like to know?' }], quick: OPEN };
      if (/\b(thanks?|thank you|ndatenda|siyabonga)\b/i.test(text)) return { say: [{ text: "You're welcome. I'm here if you think of anything else." }], quick: NEXT.slice(0, 2) };
      if (type) return go('problem', [{ text: 'Thanks, that helps.' }]);
      return { say: [{ text: "I don't have a good answer for that, and I'd rather not guess. Our team can answer it on WhatsApp, or you can ask me about prices, timing or the free prototype.", link: human }], quick: OPEN.slice(0, 3) };
    }
    if (found) return go(s.step, [found]);
    if (looksLikeQuestion(text)) return go(s.step, [{ text: "I'm not sure about that one. Our team can answer it on WhatsApp.", link: human }]);

    if (s.step === 'business') { s.business = text; return go('problem', [{ text: 'Thanks.' }]); }
    if (s.step === 'problem') {
      const p = PROBLEMS.find((x) => x[0] === text) || PROBLEMS.find((x) => x[2].test(text));
      s.problem = text;
      return go('name', [{ text: p ? `For that, we'd suggest ${p[1]}.` : "Thanks for explaining. We'll look at it with you and suggest the simplest option." }]);
    }
    if (s.step === 'name') { s.name = text.replace(/^(my name is|i am|i'm|it's|its|this is)\s+/i, '').replace(/[.!]+$/, ''); return go('contact', [{ text: `Nice to meet you, ${s.name}.` }]); }
    return { say: [{ text: "That doesn't look like a complete phone number or email. Could you check it? Please include the full number." }], quick: [] };
  }
  return { state: s, reply, hello: () => ({ say: [{ text: "Hi! I'm the ZvikoLabz assistant. Ask me anything, or tell me about your business." }], quick: OPEN }) };
}
