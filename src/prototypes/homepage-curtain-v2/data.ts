// Content for homepage-curtain-v2. Facts come from docs/CLIENT-BRIEF.md.
// Anything not confirmed by the client carries `confirm`.

export type Product = {
  name: string
  brand: 'Leyard' | 'Planar'
  family: string
  spec: string
  image: string
}

// Real LMD products, images from public/shared/leyardme/.
export const products: Product[] = [
  { name: 'MGP Complete', brand: 'Leyard', family: 'Complete™ all-in-one', spec: '108", 136", 163" and 217" walls, ready to hang', image: 'product-mgp-complete.webp' },
  { name: 'TVF Series', brand: 'Leyard', family: 'Fine-pitch LED', spec: 'Stackable cabinets with front access', image: 'product-tvf.webp' },
  { name: 'DirectLight Pro', brand: 'Planar', family: 'MicroLED', spec: '0.9 to 1.8 mm, front and rear service', image: 'Planar-DirectLight-Pro-Series.webp' },
  { name: 'M135', brand: 'Leyard', family: 'Complete™ all-in-one', spec: 'A 135" Full HD wall in one kit', image: 'product-m135.webp' },
  { name: 'AT Series', brand: 'Leyard', family: 'Fine-pitch LED', spec: 'Only 29.5 mm deep', image: 'product-at.webp' },
  { name: 'UC Complete', brand: 'Leyard', family: 'Complete™ all-in-one', spec: '21:9 and 32:9, made for Microsoft Teams Rooms', image: 'product-uc-complete.webp' },
  { name: 'DirectLight Slim', brand: 'Planar', family: 'MicroLED', spec: '0.9 to 1.8 mm in a slim cabinet', image: 'product-directlight-slim.webp' },
  { name: 'NEV Series', brand: 'Leyard', family: 'Standard-pitch LED', spec: 'For large venues and long viewing distances', image: 'product-nev.png' },
  { name: 'VHC Series', brand: 'Leyard', family: 'Fine-pitch LED', spec: 'The entry point to fine-pitch LED', image: 'product-vhc.webp' },
  { name: 'Clarity Matrix G3', brand: 'Planar', family: 'LCD video wall', spec: 'Mission-critical, ultra-narrow bezel', image: 'clarity-matrix-g3-414x276-1-2.webp' },
]

export const families = [
  'LED walls made in Saudi Arabia',
  'Complete™ video walls',
  'MicroLED and fine-pitch LED',
  'LCD video walls',
  'Large-format LCD',
  'Collaboration and touch',
  'Controllers and software',
  'DCI home cinema',
]

export type Industry = {
  name: string
  photo: string
  pictured: string
  need: string
  fit: string[]
}

// Each industry is shown in a real Leyard group installation (leyardhk.com case studies).
export const industries: Industry[] = [
  {
    name: 'Control rooms',
    photo: 'a-control-kaspii',
    pictured: 'Operations centre, Leyard group project',
    need: 'Walls that run around the clock without a seam in the picture, with detail an operator can read from the desk.',
    fit: ['Clarity Matrix G3', 'DirectLight Pro'],
  },
  {
    name: 'Corporate',
    photo: 'corporate-lobby-moscow',
    pictured: 'Head office lobby, Leyard group project',
    need: 'A lobby that makes the first impression, and meeting rooms where the screen simply works when the call starts.',
    fit: ['UC Complete', 'MGP Complete'],
  },
  {
    name: 'Transport',
    photo: 'dubai-airport',
    pictured: 'Dubai International Airport',
    need: 'Flight and wayfinding information that stays bright, readable and on, in halls that never close.',
    fit: ['VHC Series', 'Large-format LCD'],
  },
  {
    name: 'Museums and culture',
    photo: 'hk-peak-tram',
    pictured: 'Peak Tram, Hong Kong',
    need: 'Immersive and curved surfaces that disappear into the exhibit and hold up to close inspection.',
    fit: ['TVF Series', 'DirectLight Pro'],
  },
  {
    name: 'Retail and showrooms',
    photo: 'bmw-ispace-hk',
    pictured: 'BMW iSpace, Hong Kong',
    need: 'Slim, bright walls that show the product at full size and change with every campaign.',
    fit: ['AT Series', 'MGP Complete'],
  },
  {
    name: 'Sports and entertainment',
    photo: 'hangzhou-esports',
    pictured: 'Hangzhou E-Sports Centre',
    need: 'Arena walls, ribbons and centre-hung boards that read from every seat, at broadcast quality.',
    fit: ['NEV Series', 'LN Series'],
  },
  {
    name: 'Education',
    photo: 'qut-brisbane',
    pictured: 'Queensland University of Technology',
    need: 'Large, legible screens for lecture halls and atriums that staff can run without a technician.',
    fit: ['M135', 'MGP Complete'],
  },
  {
    name: 'Broadcast',
    photo: 'a-broadcast-ntv',
    pictured: 'Television studio, Leyard group project',
    need: 'Studio backdrops with no moiré on camera, accurate colour and fine pitch for close shots.',
    fit: ['DirectLight Pro', 'TVF Series'],
  },
]

export type Project = {
  name: string
  place: string
  year?: string
  detail: string
  photo: string
}

// All from leyardhk.com case studies. Fuller detail and permissions to come from the client.
export const projects: Project[] = [
  { name: 'Museum lobby', place: 'Riyadh', year: '2025', detail: 'Leyard LN2.9, 155 sqm', photo: 'riyadh-museum-lobby' },
  { name: 'Outdoor advertising', place: 'Bahrain', detail: 'Leyard LA06S, P6.67, 210 sqm', photo: 'bahrain-outdoor' },
  { name: 'University campus', place: 'Riyadh', year: '2025', detail: 'Product and size to confirm', photo: 'riyadh-university' },
  { name: 'Executive conference room', place: 'Riyadh', year: '2025', detail: 'Product and size to confirm', photo: 'riyadh-conference-room' },
  { name: 'Xpeng showroom', place: 'Dubai', detail: 'Product and size to confirm', photo: 'dubai-xpeng-showroom' },
  { name: 'Sitco', place: 'Saudi Arabia', year: '2018', detail: 'Product and size to confirm', photo: 'sitco-saudi' },
  { name: 'ADNOC conference', place: 'Abu Dhabi', year: '2017', detail: 'Product and size to confirm', photo: 'adnoc-conference' },
]

export type NewsItem = {
  kind: 'News' | 'Event'
  date: string
  dateNote?: string
  title: string
  text: string
  photo: string
  place?: string
}

export const news: NewsItem[] = [
  {
    kind: 'Event',
    date: '2025',
    dateNote: 'Exact dates to confirm',
    title: 'LEAP 2025',
    place: 'Riyadh',
    text: 'P2.6 rental LED on the show floor at LEAP, the technology event in Riyadh.',
    photo: 'leap-2025',
  },
  {
    kind: 'News',
    date: '2025',
    title: 'Thirty years of Leyard',
    text: 'The group marks its 30th anniversary with a manufacturing footprint that now includes Saudi Arabia.',
    photo: 'saudi-jv-signing',
  },
  {
    kind: 'Event',
    date: '2024',
    dateNote: 'Exact dates to confirm',
    title: 'Integrate Middle East',
    place: 'Dubai',
    text: 'The Leyard stand at Integrate Middle East, with fine-pitch and rental LED on show.',
    photo: 'integrate-me-2024',
  },
  {
    kind: 'Event',
    date: '2024',
    dateNote: 'Exact dates to confirm',
    title: 'SLS Expo',
    place: 'Riyadh',
    text: 'Meeting integrators and venue teams at SLS Expo in Riyadh.',
    photo: 'sls-expo-2024',
  },
  {
    kind: 'News',
    date: '1 Feb 2024',
    title: 'A Saudi joint venture',
    text: 'Leyard Group and Saudi Engineer Holding Group establish a joint venture for LED display production in the Kingdom.',
    photo: 'jv-ceremony',
  },
]

export const logos = [
  { file: 'aramco.png', name: 'Saudi Aramco', h: 30 },
  { file: 'fifa.svg', name: 'FIFA', h: 62 },
  { file: 'siemens.svg', name: 'Siemens', h: 86 },
  { file: 'microsoft.svg', name: 'Microsoft', h: 22 },
  { file: 'bmw.svg', name: 'BMW', h: 36 },
  { file: 'nasa.svg', name: 'NASA', h: 72 },
  { file: 'sphere.svg', name: 'Sphere', h: 26 },
  { file: 'cnn.svg', name: 'CNN', h: 52 },
  { file: 'gucci.svg', name: 'Gucci', h: 34 },
  { file: 'nbc.svg', name: 'NBC', h: 28 },
  { file: 'unitednations.svg', name: 'United Nations', h: 36 },
]

// Product name -> image, for the planner and industry links.
export const productImage: Record<string, string> = {
  ...Object.fromEntries(products.map((p) => [p.name, p.image])),
  'Large-format LCD': 'Large-Format-LCD-Displays.webp',
}
