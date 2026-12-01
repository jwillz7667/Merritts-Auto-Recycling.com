// Business details plus the restored pre-August page inventory.
import { legacyPages, placemarks } from './legacy';
export * from './business-content';
export const publishedRoutes = [...legacyPages.map((page) => page.path), '/privacy'] as const;
export const areaServedSchema = placemarks.map((page) => ({ '@type': /County|^Minnesota$/.test(page.name.replace(/, MN$/, '')) ? 'AdministrativeArea' : 'City', name: page.name === 'Minnesota' ? 'Minnesota' : page.name.replace(/, MN$/, ', Minnesota') }));
