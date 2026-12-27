// Counts page views with Vercel Web Analytics. No cookies. Switch it on or off in the Vercel dashboard.
import { inject } from '@vercel/analytics';
inject({ framework: 'astro', mode: 'production', basePath: import.meta.env.PUBLIC_VERCEL_OBSERVABILITY_BASEPATH }, import.meta.env.PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG);
