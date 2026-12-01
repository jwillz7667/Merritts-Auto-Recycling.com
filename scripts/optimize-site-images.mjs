// Compresses owner-supplied images into public/images/site/ as AVIF, WebP and JPEG
// at 640, 960 and full width. Usage: node scripts/optimize-site-images.mjs <input-dir>
import { mkdirSync, readdirSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp';
const input = process.argv[2];
if (!input) throw new Error('Pass the folder that holds the original JPEGs.');
const out = new URL('../public/images/site/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });
for (const file of readdirSync(input).filter((name) => /\.jpe?g$/i.test(name)).sort()) {
  const { name } = parse(file);
  const source = sharp(join(input, file)).rotate();
  const { width } = await source.metadata();
  for (const size of [640, 960, width]) {
    const suffix = size === width ? '' : `-${size}`;
    const resized = source.clone().resize({ width: size, withoutEnlargement: true });
    await resized.clone().avif({ quality: 50, effort: 5 }).toFile(join(out, `${name}${suffix}.avif`));
    await resized.clone().webp({ quality: 72 }).toFile(join(out, `${name}${suffix}.webp`));
    if (size === width || size === 960) await resized.clone().jpeg({ quality: 76, mozjpeg: true, progressive: true }).toFile(join(out, `${name}${suffix}.jpg`));
  }
  console.log(name, width);
}
