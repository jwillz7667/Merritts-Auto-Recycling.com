import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { publishedRoutes } from '@/data/site';
type Redirect = { source: string; destination: string; permanent: boolean; has?: unknown[] };
const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8')) as { cleanUrls: boolean; redirects: Redirect[]; buildCommand: string };
const manifest = JSON.parse(readFileSync(new URL('../src/data/legacy-routes.json', import.meta.url), 'utf8')) as { areas: Record<string, string>; blogs: Record<string, string> };
const redirects = new Map(config.redirects.map((item) => [item.source, item.destination]));
const routes = new Set<string>(publishedRoutes);

describe('restored pre-August URLs', () => {
  it('serves every historical city and article at its original address', () => {
    expect(config.cleanUrls).toBe(true);
    expect(Object.keys(manifest.areas)).toHaveLength(53);
    expect(Object.keys(manifest.blogs)).toHaveLength(10);
    for (const legacy of Object.keys(manifest.areas)) {
      expect(routes.has(`/placemarks/${legacy}`), legacy).toBe(true);
      expect(redirects.has(`/placemarks/${legacy}`), legacy).toBe(false);
    }
    for (const legacy of Object.keys(manifest.blogs)) {
      expect(routes.has(`/blog/${legacy}`), legacy).toBe(true);
      expect(redirects.has(`/blog/${legacy}`), legacy).toBe(false);
    }
    for (const path of ['/', '/about-brad', '/testimonials', '/quote-calculator', '/contact', '/faq', '/blog']) expect(routes.has(path), path).toBe(true);
  });
  it('sends every rebuild URL back to its matching original page', () => {
    for (const [legacy, rebuilt] of Object.entries(manifest.areas)) expect(redirects.get(rebuilt), rebuilt).toBe(`/placemarks/${legacy}`);
    for (const [legacy, rebuilt] of Object.entries(manifest.blogs)) expect(redirects.get(rebuilt), rebuilt).toBe(`/blog/${legacy}`);
    expect(redirects.get('/about')).toBe('/about-brad');
    expect(redirects.get('/reviews')).toBe('/testimonials');
    expect(redirects.get('/get-a-quote')).toBe('/quote-calculator');
    expect(redirects.get('/guides')).toBe('/blog');
    expect(redirects.get('/service-areas/:slug*')).toBe('/');
  });
  it('uses unique permanent sources and existing final destinations without chains', () => {
    expect(redirects.size).toBe(config.redirects.length);
    for (const redirect of config.redirects) {
      expect(redirect.permanent).toBe(true);
      expect(redirect.source).not.toBe(redirect.destination);
      if (!redirect.destination.startsWith('/') || redirect.destination.startsWith('/api/')) continue;
      const target = redirect.destination.split('#')[0]!;
      const retainedImage = target.startsWith('/images/') && existsSync(new URL(`../public${target}`, import.meta.url));
      expect(routes.has(target) || retainedImage, redirect.source).toBe(true);
      expect(redirects.has(target), redirect.source).toBe(false);
    }
  });
  it('keeps the complete production validation gate', () => {
    for (const command of ['security:scan', 'lint', 'test', 'build']) expect(config.buildCommand).toContain(`npm run ${command}`);
  });
});
