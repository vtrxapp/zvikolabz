// Search data shared by the pages.
import { packages, site } from '../data/site.js';

export const offers = (ids) => packages.filter((p) => !ids || ids.includes(p.id)).map((p) => ({
  '@type': 'Offer', name: `${p.name}: ${p.line}`, priceCurrency: 'USD', price: p.min,
  description: `${p.price}, ${p.period}. ${p.terms}. ${p.features.join('. ')}.`, url: site.url + '/prices',
}));
export const faq = (items) => ({ '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
export const crumbs = (name, path) => ({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site.url + '/' }, { '@type': 'ListItem', position: 2, name, item: site.url + path }] });
