// Owner-supplied illustrative images (December 2026). Files live in public/images/site/
// as AVIF/WebP at 640, 960 and full width, plus JPEG at 960 and full width.
export type SiteImage = { width: number; height: number; alt: string };
const wide = (alt: string): SiteImage => ({ width: 1600, height: 900, alt });
const card = (alt: string): SiteImage => ({ width: 1200, height: 900, alt });
export const siteImages = {
  'home-payday': wide('A navy rollback tow truck backing up a snowy driveway toward an old sedan with a flat tire'),
  'home-junkyard': card('Rows of older cars and trucks lined up on gravel at an auto recycling yard at sunset'),
  'step-1-call': card('A hand holding a phone to photograph a dented old car in a driveway'),
  'step-2-quote': card('Vehicle details being written on a clipboard resting on the hood of an older car'),
  'step-3-pickup': card('A blue sedan being winched onto a navy rollback tow truck on a residential street'),
  'step-4-cash': card('Cash being handed over beside a set of car keys on the hood of an old car'),
  'city-1': wide('An old rusty pickup truck parked beside a garage in a Minnesota suburb'),
  'city-2': wide('An older minivan covered in fresh snow in an apartment parking lot'),
  'city-3': wide('A dented compact car parked on gravel near a red barn at sunset'),
  'city-4': wide('A navy rollback tow truck carrying an old sedan on a suburban street in autumn'),
  'faq-banner': wide('Car keys and paperwork resting on the hood of an old car in a driveway'),
  'quote-banner': wide('A phone and car keys lying on the hood of an older car at dusk'),
  'og-share': { width: 1200, height: 630, alt: 'A navy rollback tow truck carrying an old red sedan down a tree-lined Minnesota street' },
  'blog-environmental-impact': card('Stacked aluminum wheels, car batteries and baled scrap metal at a recycling yard'),
  'blog-free-removal-minneapolis': card('An older sedan being loaded onto a navy rollback tow truck in a Minneapolis alley'),
  'blog-car-worth': card('The dashboard of an old car with a key in the ignition'),
  'blog-tradein-vs-private-sale': card('An older car parked near a dealership lot with a tow truck in the background'),
  'blog-title-requirements': card('A vehicle title document, a pen and car keys on a kitchen table'),
  'blog-license-plates': card('A screwdriver removing a blank license plate from the back of an old car'),
  'blog-running-vs-non-running': card('An old sedan with its hood open and jumper cables on the engine'),
  'blog-scrap-value-by-weight': card('A compact car sitting on an industrial vehicle scale at a scrap yard'),
  'blog-most-junked-cars': card('A row of older sedans and pickups lined up at a recycling yard'),
  'blog-after-pickup': card('An old car on a lift with fluids being drained at a dismantling facility'),
} as const satisfies Record<string, SiteImage>;
export type SiteImageName = keyof typeof siteImages;
const base = (name: string) => `/images/site/${name}`;
export const imageSources = (name: SiteImageName) => {
  const { width } = siteImages[name];
  return {
    src: `${base(name)}.jpg`,
    avifSrcset: `${base(name)}-640.avif 640w, ${base(name)}-960.avif 960w, ${base(name)}.avif ${width}w`,
    webpSrcset: `${base(name)}-640.webp 640w, ${base(name)}-960.webp 960w, ${base(name)}.webp ${width}w`,
  };
};
// Blog article → image, and city pages rotate through four banners.
export const blogImages: Record<string, SiteImageName> = {
  'auto-recycling-environmental-impact-twin-cities': 'blog-environmental-impact',
  'free-junk-car-removal-minneapolis-mn': 'blog-free-removal-minneapolis',
  'how-much-is-my-junk-car-worth-minnesota-2026': 'blog-car-worth',
  'junk-vs-tradein-vs-private-sale': 'blog-tradein-vs-private-sale',
  'minnesota-junk-car-title-requirements': 'blog-title-requirements',
  'mn-license-plates-before-junking': 'blog-license-plates',
  'running-vs-non-running-junk-car-prices': 'blog-running-vs-non-running',
  'scrap-value-by-weight-minnesota-guide': 'blog-scrap-value-by-weight',
  'top-10-most-junked-cars-minnesota': 'blog-most-junked-cars',
  'what-happens-to-car-after-pickup': 'blog-after-pickup',
};
export const cityImages: SiteImageName[] = ['city-1', 'city-2', 'city-3', 'city-4'];
// Picture markup for images inside restored page HTML (the "How it works" steps).
export const pictureHtml = (name: SiteImageName, sizes: string) => {
  const { width, height, alt } = siteImages[name];
  const sources = imageSources(name);
  return `<picture><source type="image/avif" srcset="${sources.avifSrcset}" sizes="${sizes}"><source type="image/webp" srcset="${sources.webpSrcset}" sizes="${sizes}"><img src="${base(name)}-960.jpg" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></picture>`;
};
