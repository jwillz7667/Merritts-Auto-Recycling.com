// Pre-August 2026 pages restored at their original URLs (source: commit 94010ccf).
// Text comes from the old HTML; scripts/ cleanup removed self-made ratings, "Rated #1" and "top dollar".
import pages from './legacy-pages.json' with { type: 'json' };

export type LegacyPage = { path: string; title: string; description: string; datePublished: string; dateModified: string; html: string };
export const legacyPages = pages as LegacyPage[];
const byPath = new Map(legacyPages.map((page) => [page.path, page]));
export const legacyPage = (path: string): LegacyPage => {
  const page = byPath.get(path);
  if (!page) throw new Error(`Missing restored page ${path}`);
  return page;
};

// City names as the old homepage service-area list wrote them ("Maple Grove, MN").
const home = legacyPage('/');
const cityNames = new Map([...home.html.matchAll(/<a href="\/placemarks\/([^"]+)">([^<]+)<\/a>/g)].map((match) => [match[1]!, match[2]!]));
export const placemarks = legacyPages
  .filter((page) => page.path.startsWith('/placemarks/'))
  .map((page) => {
    const slug = page.path.slice('/placemarks/'.length);
    const name = cityNames.get(slug) ?? (slug === 'minnesota' ? 'Minnesota' : slug.replace(/-mn$/, '').split('-').map((word) => word[0]!.toUpperCase() + word.slice(1)).join(' ') + ', MN');
    return { ...page, slug, name };
  });
export const blogPosts = legacyPages
  .filter((page) => page.path.startsWith('/blog/'))
  .map((page) => ({ ...page, slug: page.path.slice('/blog/'.length), heading: page.title.split(' | ')[0]! }));
export const headingFromTitle = (page: LegacyPage) => page.title.split(' | ')[0]!.trim();
