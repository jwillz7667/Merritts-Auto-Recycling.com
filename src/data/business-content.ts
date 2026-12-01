
export const business = {
  name: "Merritt's Auto Recycling",
  legalName: "Merritt's Auto Recycling",
  founder: 'Brad Emholtz',
  foundingDate: '1988',
  siteUrl: 'https://merritts-auto-recycling.com',
  phone: '763-533-2775',
  phoneUri: 'tel:+1-763-533-2775',
  textPhone: '763-438-2116',
  textUri: 'sms:+1-763-438-2116',
  email: 'merrittsautorecycling@gmail.com',
  address: { street: '3106 68th Ave N', city: 'Brooklyn Center', region: 'MN', postalCode: '55429', country: 'US' },
  hoursDisplay: 'Open every day, 8:00 AM–8:00 PM',
  hoursShort: 'Daily 8 AM–8 PM',
  openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '08:00', closes: '20:00' },
  googleBusinessProfile: 'https://share.google/V9RTL8Y2wxrYL6PS8',
  googleMaps: 'https://www.google.com/maps?cid=6884769659263131387',
  facebook: 'https://www.facebook.com/profile.php?id=61565403974405',
} as const;

export const homeSeo = {
  title: "Cash for Junk Cars in the Twin Cities, MN — Same-Day Junk Car Pickup | Merritt’s Auto Recycling",
  heading: 'Brooklyn Center junkyard paying cash for junk cars',
  description: "Cash for junk cars, trucks, vans, and SUVs across the Twin Cities metro. We tow your junk car away for free, paid in cash on the spot. Family-owned since 1988. Instant quote: 763-533-2775.",
};

export const primaryNavigation = [
  { label: 'Get a quote', href: '/quote-calculator' },
  { label: 'Service area', href: '/#service-area' },
  { label: 'Blog', href: '/blog' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'About Brad', href: '/about-brad' },
] as const;

export type Faq = { question: string; answer: string };
export const globalFaqs: Faq[] = [
  { question: 'What should I send for a cash offer?', answer: 'Send the year, make, model, condition, pickup city, and whether you have the title and keys. Current photos help show damage, missing parts, and the approach to the vehicle. Call or text if you are unsure about a detail.' },
  { question: 'How much will you pay for my junk car?', answer: 'The offer depends on the vehicle, its completeness and condition, and current demand. Call or text the details and we give you a cash offer. When you accept, we pay cash on the spot at pickup and tow the car away free.' },
  { question: 'Do you consider cars that do not run?', answer: 'Yes. Tell us what is wrong, whether all wheels are present, and whether the vehicle rolls and steers. We review non-running and damaged vehicles individually and discuss a suitable pickup plan.' },
  { question: 'Do you tow cars you are not buying?', answer: 'Yes. When you sell us your car, the tow-away is free. If you only need a vehicle towed and are not selling it, towing-only jobs are charged. Call for the price before we schedule it.' },
  { question: 'Can I sell a car without a title or keys?', answer: 'Yes, in many cases. We buy cars with or without a title, and missing keys are fine. Tell us what paperwork you have when you call. Minnesota law sets the documents required for each situation, and we walk you through them. Minnesota Driver and Vehicle Services has official title guidance.' },
  { question: 'Is pickup free, and how soon can it happen?', answer: 'Yes. When you sell us your car, the tow-away is free and we pay cash on the spot. Same-day pickup is often available; call early in the day for the best chance. Towing-only jobs, when you are not selling the vehicle, are charged.' },
  { question: 'Which Twin Cities areas do you serve?', answer: 'Merritt’s is based in Brooklyn Center and serves Minneapolis, St. Paul, and surrounding Twin Cities communities. Our service-area directory covers the north, south, east, and west metro. Send the exact pickup location so we can confirm availability, access, and terms for your vehicle.' },
  { question: 'When can I call?', answer: `Merritt’s is available by phone ${business.hoursDisplay.toLowerCase()}. You can also text the vehicle details to ${business.textPhone}.` },
];
