import type { APIRoute } from 'astro';
import { business, publishedRoutes } from '@/data/site';

// Every restored page changed presentation on 2026-12-01 when the pre-August pages returned.
const restoredOn = '2026-12-01';
const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
export const GET: APIRoute = () => {
  const entries = publishedRoutes.map((route) => `<url><loc>${escapeXml(new URL(route, business.siteUrl).toString())}</loc><lastmod>${route === '/privacy' ? '2026-10-16' : restoredOn}</lastmod></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
