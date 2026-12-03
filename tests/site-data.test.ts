import { describe, expect, it } from 'vitest';
import { blogPosts, legacyPages, placemarks } from '@/data/legacy';
import { areaServedSchema, business, globalFaqs, homeSeo, publishedRoutes } from '@/data/site';

describe('immutable business information', () => {
  it('preserves call and text numbers', () => {
    expect(business.phone).toBe('763-533-2775');
    expect(business.phoneUri).toBe('tel:+1-763-533-2775');
    expect(business.textPhone).toBe('763-438-2116');
    expect(business.textUri).toBe('sms:+1-763-438-2116');
  });
  it('preserves owner-approved daily hours', () => {
    expect(business.hoursDisplay).toBe('Open every day, 8:00 AM–8:00 PM');
    expect(business.openingHours).toMatchObject({ opens: '08:00', closes: '20:00' });
    expect(business.openingHours.days).toHaveLength(7);
  });
  it('keeps one real business base', () => {
    expect(business.address).toMatchObject({ street: '3106 68th Ave N', city: 'Brooklyn Center', region: 'MN', postalCode: '55429' });
    expect(business.founder).toBe('Brad Emholtz');
    expect(business.foundingDate).toBe('1988');
    expect(business.siteUrl).toBe('https://merritts-auto-recycling.com');
  });
});

describe('restored pre-August pages', () => {
  it('restores all 70 original pages plus the St. Paul page added December 2026', () => {
    expect(legacyPages).toHaveLength(71);
    expect(placemarks).toHaveLength(54);
    expect(placemarks.some((page) => page.slug === 'st-paul-mn')).toBe(true);
    expect(blogPosts).toHaveLength(10);
    expect(new Set(publishedRoutes).size).toBe(publishedRoutes.length);
    expect(areaServedSchema).toHaveLength(54);
    expect(homeSeo.title).toBe(legacyPages.find((page) => page.path === '/')!.title);
  });
  it('keeps distinct titles and descriptions and real content on every page', () => {
    expect(new Set(legacyPages.map((page) => page.title)).size).toBe(71);
    expect(new Set(legacyPages.map((page) => page.description)).size).toBe(71);
    for (const page of legacyPages) {
      expect(page.description.length, page.path).toBeGreaterThan(70);
      expect(page.html.replace(/<[^>]+>/g, ' ').split(/\s+/).length, page.path).toBeGreaterThan(60);
    }
    for (const page of placemarks) expect(page.html, page.path).toMatch(/Frequently Asked Questions/);
  });
  it('removes claims the owner chose to drop and keeps current hours', () => {
    const content = JSON.stringify({ legacyPages, globalFaqs, homeSeo });
    expect(content).not.toMatch(/top[- ]dollar|rated #1|5-star|aggregateRating|ratingValue|best price|paid cash on the spot/i);
    expect(content).not.toMatch(/9:00\s*AM\s*-\s*6:00\s*PM/i);
    expect(content).not.toMatch(/Skip to main content/);
  });
});
