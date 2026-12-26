# ZvikoLabz website

Static site built with Astro. No database. One small server file, `api/agent.js`, answers AI buying assistants. It stores and sends nothing.

| To change | Edit |
| --- | --- |
| Prices, packages, contact details, opening hours | `src/data/site.js` (also feeds the chat, search data, llms.txt and the agent service) |
| Homepage words, app list, questions | `src/data/home.js` |
| Prices page, free prototype page, guides | `src/data/pages.js` |
| Careers | `src/data/careers.js` |
| Chat answers | `src/scripts/chat-logic.js` |
| Colours, type and layout | `src/styles/base.css` (all pages), `src/styles/home.css` (homepage) |
| Rotating phones | `src/scripts/showcase.js`, pictures in `public/apps` |
| Homepage opening (papers that become an app) | `src/components/Desk.astro`, `src/scripts/desk.js` |

```bash
npm install
npm run dev      # local preview
npm test         # chat, prices and agent service checks
npm run build    # output in dist/
```

Sharing image (`public/link-preview.jpg`) built from map data © OpenStreetMap contributors and Overture Maps.
