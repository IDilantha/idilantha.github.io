import type { APIRoute } from 'astro';
import { apps, nav } from '../data/site';
export const GET: APIRoute = ({ site }) => {
  const pages = ['', ...nav.map((n) => n.href), ...apps.filter((a) => a.page).map((a) => `${a.slug}.html`)];
  const urls = pages.map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
