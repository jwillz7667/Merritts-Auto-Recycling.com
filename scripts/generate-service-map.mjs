// Generates src/data/service-map.json: projected SVG paths for the service-area map.
// Data: US Census county boundaries (us-atlas 3.0.1, counties-10m) and GeoNames
// place coordinates (cities.json). These are one-off inputs, not project deps:
//   npm i --prefix <dir> us-atlas@3.0.1 topojson-client@3.1.0 d3-geo@3.1.2 cities.json
//   node scripts/generate-service-map.mjs <dir>
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
const deps = process.argv[2];
if (!deps) throw new Error('Pass the directory where the map data packages are installed.');
const require = createRequire(`${deps.replace(/\/$/, '')}/package.json`);
const load = async (name) => import(pathToFileURL(require.resolve(name)).href);
const { feature } = await load('topojson-client');
const { geoConicConformal, geoPath } = await load('d3-geo');
const atlas = JSON.parse(readFileSync(require.resolve('us-atlas/counties-10m.json'), 'utf8'));
const places = require('cities.json').filter((place) => place.country === 'US' && place.admin1 === 'MN');

const pages = JSON.parse(readFileSync(new URL('../src/data/legacy-pages.json', import.meta.url), 'utf8'));
const home = pages.find((page) => page.path === '/').html;
const listed = [...home.matchAll(/href="\/placemarks\/([^"]+)">([^<]+)</g)].map((match) => ({ slug: match[1], name: match[2].replace(/, MN$/, '') }));
// Small places GeoNames omits (city/township centers).
const manual = { 'Clear Lake': [45.4447, -94.0011], Foreston: [45.7319, -93.7086], Orrock: [45.4497, -93.728] };
const countyPages = { '27053': 'hennepin-county-mn', '27141': 'sherburne-county-mn', '27171': 'wright-county-mn' };
const norm = (text) => text.toLowerCase().replace(/^st\.? /, 'saint ').replace(/[^a-z ]/g, '');
const cities = listed.filter((item) => !/County|^Minnesota$/.test(item.name)).map((item) => {
  const match = places.find((place) => norm(place.name) === norm(item.name));
  const [lat, lng] = match ? [Number(match.lat), Number(match.lng)] : manual[item.name] ?? [];
  if (lat === undefined) throw new Error(`No coordinates for ${item.name}`);
  return { ...item, lat, lng };
});

const counties = feature(atlas, atlas.objects.counties).features.filter((county) => String(county.id).startsWith('27'));
const width = 800;
const pad = 70;
// Fit to the served places (not whole counties) so the metro cluster is readable.
const placesFrame = { type: 'MultiPoint', coordinates: cities.map((city) => [city.lng, city.lat]) };
const base = geoConicConformal().parallels([45, 46]).rotate([93.7, 0]);
base.fitWidth(width - pad * 2, placesFrame);
const [[, by0], [, by1]] = geoPath(base).bounds(placesFrame);
const height = Math.round(by1 - by0 + pad * 2);
const projection = base.fitExtent([[pad, pad], [width - pad, height - pad]], placesFrame);
const path = geoPath(projection);
const round = (d) => d.replace(/(\d+\.\d{1})\d+/g, '$1');
const [[x0, y0], [x1, y1]] = [[0, 0], [width, height]];
const visible = counties.filter((county) => { const [[a, b], [c, d]] = path.bounds(county); return c > x0 && a < x1 && d > y0 && b < y1; });
const points = cities.map((city) => { const [x, y] = projection([city.lng, city.lat]); return { slug: city.slug, name: city.name, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, lat: city.lat, lng: city.lng }; });
// Service-area outline: convex hull of the served places, drawn with a wide rounded stroke as a buffer.
const hullOf = (pts) => {
  const sorted = [...pts].sort((a, b) => a.x - b.x || a.y - b.y);
  const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower = []; for (const p of sorted) { while (lower.length >= 2 && cross(lower.at(-2), lower.at(-1), p) <= 0) lower.pop(); lower.push(p); }
  const upper = []; for (const p of [...sorted].reverse()) { while (upper.length >= 2 && cross(upper.at(-2), upper.at(-1), p) <= 0) upper.pop(); upper.push(p); }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
};
const hull = hullOf(points);
const [yardX, yardY] = projection([-93.3327, 45.0761]);
const out = {
  source: 'US Census county boundaries via us-atlas 3.0.1; place coordinates via GeoNames (cities.json)',
  width, height,
  counties: visible.map((county) => {
    const fips = String(county.id);
    const [cx, cy] = path.centroid(county);
    return { fips, name: county.properties.name, d: round(path(county)), served: ['27053', '27003', '27171', '27141', '27123', '27009', '27145', '27095'].includes(fips), page: countyPages[fips] ? `/placemarks/${countyPages[fips]}` : undefined, label: [Math.round(cx), Math.round(cy)] };
  }),
  serviceArea: `M${hull.map((p) => `${p.x},${p.y}`).join('L')}Z`,
  yard: { x: Math.round(yardX * 10) / 10, y: Math.round(yardY * 10) / 10 },
  cities: points,
};
writeFileSync(new URL('../src/data/service-map.json', import.meta.url), `${JSON.stringify(out)}\n`);
console.log(`${out.counties.length} counties, ${out.cities.length} cities, ${JSON.stringify(out).length} bytes`);
