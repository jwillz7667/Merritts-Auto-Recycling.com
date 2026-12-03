import type { APIRoute } from 'astro';
import { business, publishedRoutes } from '@/data/site';

// Every restored page changed presentation on 2026-12-01 when the pre-August pages returned.
const restoredOn = '2026-12-01';
// Pages added or edited after the restoration.
const updatedOn: Record<string, string> = { '/': '2026-12-03', '/placemarks/st-paul-mn': '2026-12-03', '/placemarks/minneapolis-mn': '2026-12-03', '/placemarks/new-brighton-mn': '2026-12-03' };
const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
export const GET: APIRoute = () => {
  const entries = publishedRoutes.map((route) => `<url><loc>${escapeXml(new URL(route, business.siteUrl).toString())}</loc><lastmod>${route === '/privacy' ? '2026-10-16' : (updatedOn[route] ?? restoredOn)}</lastmod></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
