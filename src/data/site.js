// The single source for prices, contact details and shared answers.
// The pages, chatbot, search data, llms.txt and the agent service all read from here.

export const site = {
  name: 'ZvikoLabz',
  url: 'https://www.zvikolabz.dev',
  waNumber: '263779044050',
  email: 'zvikolabz@outlook.com',
  social: { facebook: 'https://www.facebook.com/share/1FoVDCkELx/', instagram: 'https://www.instagram.com/zvikolabz/' },
};

export const wa = (text) => `https://wa.me/${site.waNumber}?text=${encodeURIComponent(text)}`;

export const packages = [
  {
    id: 'starter', group: 'web', name: 'Starter', line: 'Get online',
    price: '$200', min: 200, period: 'once-off', terms: '50% deposit', bestFor: 'A first website for a small business', pages: 'Up to 5 pages',
    cta: 'Choose Starter', ask: "Hi ZvikoLabz! I'm interested in the Starter package (Get online $200).",
    features: ['Up to 5 pages', 'Looks great on every phone', 'A custom domain for the first year', 'WhatsApp contact button', '1 round of changes', 'Google Business Profile set up for you'],
  },
  {
    id: 'professional', group: 'web', name: 'Professional', line: 'Custom build',
    price: '$350', min: 350, period: 'once-off', terms: '50% deposit', bestFor: 'A larger site with a custom design', pages: 'Up to 10 pages',
    cta: 'Choose Professional', ask: "Hi ZvikoLabz! I'm interested in the Professional package (Custom build $350).",
    features: ['Custom design, up to 10 pages', 'Set up so people can find you on Google', 'A business email address', '1 round of changes', 'Your link looks good when shared on WhatsApp or Facebook', 'Google Business Profile set up for you'],
  },
  {
    id: 'ecommerce', group: 'web', name: 'E-commerce', line: 'Sell online',
    price: '$600+', min: 600, from: true, period: 'once-off', terms: '40% deposit, 3 milestones', bestFor: 'Selling products online',
    cta: 'Ask about e-commerce', ask: "Hi ZvikoLabz! I'm interested in the E-commerce package (Sell online $600+).",
    features: ['A catalogue of your products', 'Customers can pay by EcoCash or bank transfer', 'Basic stock tracking', 'You get a WhatsApp alert for every order', 'Google Business Profile set up for you'],
  },
  {
    id: 'care', group: 'web', name: 'Business + Care', line: 'Pay monthly',
    price: '$60\u201385', min: 60, max: 85, monthly: true, period: 'per month, 12-month minimum', terms: '$0 deposit', bestFor: 'No upfront cost, with hosting and updates included',
    cta: 'Start a plan', ask: "Hi ZvikoLabz! I'm interested in the Business + Care plan ($60-85/mo).",
    features: ['Full website build, zero upfront cost', 'Hosting and updates included', 'Ongoing WhatsApp support', 'Content changes made the same week', 'We watch your site and send a short update every month', 'Google Business Profile set up for you'],
  },
  {
    id: 'sprint', group: 'app', name: 'Design Sprint', line: 'App design prototype',
    price: '$325', min: 325, period: 'once-off', terms: '50% deposit', bestFor: 'Testing an app idea first',
    cta: 'Start a design sprint', ask: "Hi ZvikoLabz! I'm interested in the Design Sprint package (App design prototype $325).",
    features: ['Up to 6 screens', 'A simple plan for how the app should look and work', 'A clickable preview you can test on your phone', 'Ready in 3\u20135 days', 'Feedback round with 2\u20133 real users'],
  },
  {
    id: 'app', group: 'app', name: 'Mobile App', line: 'iOS and Android',
    price: '$1,500+', min: 1500, from: true, period: 'priced per project', terms: '30%, 30%, 40% milestones', bestFor: 'A full app for iPhone and Android',
    cta: 'Ask about mobile', ask: "Hi ZvikoLabz! I'm interested in the Mobile App package (iOS & Android $1,500+).",
    features: ['Up to 10 screens', 'Design included', 'Built for iPhone and Android', 'We handle the app store submission', 'Extra screens from $60 each', '30 days of free bug fixes after launch'],
  },
];
export const pkg = (id) => packages.find((p) => p.id === id);

export const payment = 'We accept EcoCash, bank transfer and cash. We invoice and are paid in USD.';

// Calls are requested for any day of the week inside these hours. Harare is UTC+2 all year.
export const hours = { open: 8, close: 18, text: '8am to 6pm, Harare time (CAT)' };
