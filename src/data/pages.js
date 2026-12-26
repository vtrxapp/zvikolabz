import { packages, payment } from './site.js';

// Pages that answer specific searches. Each one needs its own useful content.
export const guides = [
  {
    slug: 'website-design-zimbabwe', nav: 'Website design in Zimbabwe',
    title: 'Affordable website design in Zimbabwe, from $200',
    desc: 'Business websites for Zimbabwe from $200 once-off or $60 to $85 a month. See a free prototype before you pay a deposit. Pay by EcoCash, bank transfer or cash.',
    h1: 'Website design in Zimbabwe, from $200',
    intro: 'We design websites for small businesses in Zimbabwe. You see a free prototype of your own website first, and you pay a deposit only if you want us to finish it.',
    sections: [
      { h: 'Who we build for', p: 'Shops, salons, restaurants, guesthouses, churches, schools and service businesses. If your customers already message you on WhatsApp, a website gives them one place to see what you offer, what it costs and how to reach you.' },
      { h: 'What you get', p: 'Every website package includes a setup of your Google Business Profile, so people searching nearby can find you.', list: ['A site that works properly on a phone', 'A WhatsApp button on the Starter package, so customers reach you in one tap', 'At least one round of changes before delivery', '30 days of support after launch'] },
      { h: 'How paying works', p: 'Prices are in USD. You can pay by EcoCash, bank transfer or cash. Starter and Professional need a 50% deposit and the balance on delivery. Business + Care needs no deposit, with a 12-month minimum.' },
      { h: 'How long it takes', p: 'Starter and Professional websites take 5 to 10 business days. Having your logo, photos and prices ready helps things move.' },
    ],
    packages: ['starter', 'professional', 'care'],
    faqs: [
      { q: 'Do we have to meet in person?', a: 'No. We can do everything on WhatsApp, and you can ask for a call if you prefer to talk it through.' },
      { q: 'What do you need from me to start?', a: 'Your business name, what you sell or do, and how customers should contact you. If you have a logo and photos, send those too.' },
    ],
  },
  {
    slug: 'online-store-zimbabwe', nav: 'Online stores with EcoCash',
    title: 'Online stores in Zimbabwe with EcoCash payments',
    desc: 'Online stores from $600 with a product catalogue, EcoCash or bank transfer payments, stock tracking and a WhatsApp alert for every order. Pay in 3 milestones.',
    h1: 'Online stores that take EcoCash',
    intro: 'Show your products, take payment by EcoCash or bank transfer, and get a WhatsApp alert for every order. Stores start at $600 and you pay in three stages.',
    sections: [
      { h: 'What your customers can do', p: 'Browse your catalogue on a phone, choose what they want and pay by EcoCash or bank transfer. You get a message on WhatsApp straight away, so you can confirm and arrange delivery.' },
      { h: 'What you can manage', p: 'The store includes basic stock tracking, so you know what is left. We also set up your Google Business Profile.' },
      { h: 'Paying for the store', p: 'You start with a 40% deposit and the project is split into three milestones. The final price depends on how many products you have and how customers need to order. You get the full figure before work starts.' },
      { h: 'Do you need a full store yet?', p: 'If you sell a few items and already take orders on WhatsApp, a Starter website with your products and a WhatsApp button may be enough. It costs $200. We will tell you if that is the better choice.' },
      { h: 'What to prepare', p: 'These make the build quicker.', list: ['A clear photo of each product', 'Names, prices and sizes', 'How much stock you have', 'Where you deliver and what it costs'] },
    ],
    packages: ['ecommerce', 'starter'],
    faqs: [
      { q: 'How long does an online store take?', a: 'It depends on the number of products and features. We give you a clear timeline once we know the full details.' },
      { q: 'Do I get a free prototype for a store too?', a: 'Yes. Every website starts with a free prototype, and that includes online stores.' },
    ],
  },
  {
    slug: 'salon-websites', nav: 'Websites for salons',
    title: 'Websites for salons and barbers, with a free prototype',
    desc: 'Websites for salons, barbers and beauty businesses from $200. Show your styles and prices, and let clients message you on WhatsApp. Free prototype before any deposit.',
    h1: 'Websites for salons, barbers and beauty businesses',
    intro: 'Clients want to see your work, check the price and book. We design a free prototype of your salon website, so you can see it before you pay any deposit.',
    sections: [
      { h: 'What a salon website needs', p: 'Most visitors are on a phone and in a hurry. Put these first.', list: ['Photos of real styles you have done', 'A price list that is easy to read', 'Opening hours and how to find you', 'A WhatsApp button for bookings'] },
      { h: 'Booking', p: 'The simplest way is a WhatsApp button, which comes with the Starter package. If you want clients to pick a time themselves, we can build online booking. We quote that separately, because every salon runs its day differently.' },
      { h: 'Fewer repeated questions', p: 'A chatbot can answer "how much are braids?" and "are you open on Sunday?" while your hands are full. Chatbots are quoted to fit your business.' },
      { h: 'Which package fits', p: 'Starter at $200 covers most salons, with up to 5 pages. If you would rather pay monthly and have us make changes for you, Business + Care has no deposit and a 12-month minimum.' },
    ],
    packages: ['starter', 'care'],
    faqs: [
      { q: 'Is the prototype free, even if I say no?', a: 'Yes. There is no cost and no obligation. You pay only if you want us to finish and launch it.' },
      { q: 'I only have photos on my phone. Is that fine?', a: 'Yes. Clear phone photos taken in good light work well. Send us your best ones.' },
    ],
  },
  {
    slug: 'guesthouse-websites', nav: 'Websites for guesthouses',
    title: 'Guesthouse and lodge websites at a fixed price',
    desc: 'Guesthouse and lodge websites from $200, with a WhatsApp button and Google Business Profile setup included. See a free prototype before you pay.',
    h1: 'Websites for guesthouses and lodges',
    intro: 'Help guests see your rooms, find you on the map and message you directly. The Starter package is a fixed $200 and includes a WhatsApp button and your Google Business Profile.',
    sections: [
      { h: 'What guests look for', p: 'People compare several places before they message anyone. Answer these quickly.', list: ['Clear photos of every room', 'Prices, and what is included', 'Exactly where you are', 'How to check dates'] },
      { h: 'Google Business Profile', p: 'This is the panel people see on Google and Google Maps, with your photos, phone number and directions. We set it up for you with every website package.' },
      { h: 'Enquiries and bookings', p: 'A WhatsApp button lets guests ask about dates in one tap. If you want guests to request a booking on the site, we can build that and quote it for you.' },
      { h: 'Which package fits', p: 'Starter covers up to 5 pages, which suits most guesthouses. Professional at $350 gives you a custom design, up to 10 pages and a business email address.' },
    ],
    packages: ['starter', 'professional', 'care'],
    faqs: [
      { q: 'Is $200 the full price?', a: 'Yes, for the Starter package: up to 5 pages, a custom domain for the first year, a WhatsApp button, one round of changes and your Google Business Profile. You pay 50% to start and 50% on delivery.' },
      { q: 'Can you add my rooms and prices for me?', a: 'Yes. Send us the details and photos and we will put them in. You check everything before it goes live.' },
    ],
  },
];

export const prices = { slug: 'prices', nav: 'Prices', title: 'How much does a website cost for a shop, salon or guesthouse?', desc: 'ZvikoLabz prices: websites from $200, online stores from $600, monthly plans from $60 with no deposit, app prototypes $325 and mobile apps from $1,500. Free website prototype first.', h1: 'What a website or app costs', intro: 'A website for a small shop, salon or guesthouse is $200 once-off. A larger custom site is $350, an online store starts at $600, and a mobile app starts at $1,500. You can also pay $60 to $85 a month with no deposit.', full: true, sections: [...packages.map((p) => ({ h: `${p.name}, ${p.price}`, p: `${p.bestFor}. ${p.terms.replace(/^\$0 deposit$/, 'No deposit')}, ${p.period}.`, list: p.features })), { h: 'What changes the price', p: 'Three things matter most: how many pages you need, whether customers pay on the site, and who looks after it once it is live.', list: ['Up to 5 pages: Starter', 'Up to 10 pages with a custom design: Professional', 'Products, stock and payments: E-commerce', 'Hosting, updates and support handled for you: Business + Care'] },
      { h: 'Once-off or monthly?', p: 'Once-off costs less if you can pay a deposit and only change the site now and then. Monthly suits you if you want to start with nothing upfront and have hosting, updates and changes taken care of. The monthly plan has a 12-month minimum.' },
      { h: 'Questions to ask any web designer', p: 'Ask these before you pay anyone, including us.', list: ['Is the price for the finished site, or a starting price?', 'How much is the deposit, and when is the rest due?', 'What will the domain and hosting cost after the first year?', 'How many rounds of changes are included?', 'Who do I call when something breaks?'] }], faqs: [{ q: 'Can I see the website before I pay?', a: 'Yes. We design a free prototype for websites first. You pay a deposit only if you want us to finish and launch it.' },
      { q: 'Can I pay in EcoCash?', a: 'Yes. We accept EcoCash, bank transfer and cash. We invoice in USD.' }, { q: 'What about chatbots, automation and custom software?', a: 'They are priced around what your business needs. Tell us about it and we send a free quote.' }] };

export const prototype = { slug: 'free-website-prototype', nav: 'Free prototype', title: 'Small business websites with a free prototype first', desc: 'ZvikoLabz designs a free prototype of your small business website before you pay a deposit. If you like it, websites start at $200 once-off.', h1: 'See your website before you pay', intro: 'We design a prototype of your website for free. You look at it, tell us what to change, and pay only if you want us to finish and launch it.', sections: [
  { h: 'How it works', p: 'It takes one message to begin.', list: ['You tell us about your business on WhatsApp, in the chat or on the enquiry page', 'We design your website and share it with you', 'You tell us what to change', 'If you want it finished, you choose a package and pay the deposit'] },
  { h: 'Who it is for', p: 'Small businesses in any country: shops, salons, guesthouses, restaurants, churches, schools and service companies. It covers websites and online stores. For a mobile app, the Design Sprint is $325.' },
  { h: 'What happens if you say no', p: 'Nothing. There is no cost and no obligation.' },
  { h: 'What it costs after that', p: `Starter is $200 and Professional is $350, both with a 50% deposit. Online stores start at $600 with a 40% deposit and three milestones. Business + Care is $60 to $85 a month with no deposit and a 12-month minimum. ${payment}` }], packages: ['starter', 'professional', 'ecommerce', 'care'], faqs: [{ q: 'What do you need from me?', a: 'Your business name, what you sell or do, and how customers should contact you. If you have a logo and photos, send those too.' }, { q: 'How long does the finished website take?', a: 'Starter and Professional websites take 5 to 10 business days.' }] };

export const pages = [prices, prototype, ...guides];
