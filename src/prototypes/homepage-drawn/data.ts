// Content for homepage-drawn. Facts come from docs/CLIENT-BRIEF.md.
// Anything not confirmed by the client is flagged `confirm` and shown with a "to confirm" tag.

export type Product = {
  name: string
  brand: 'Leyard' | 'Planar'
  family: string
  line: string
  specs: string[]
  image: string
  madeInKsa?: boolean
}

// Real LMD products only, images from public/shared/leyardme/
export const products: Product[] = [
  {
    name: 'MGP Complete',
    brand: 'Leyard',
    family: 'Complete™ video walls',
    line: 'A full LED wall in one kit, in four standard sizes.',
    specs: ['108″, 136″, 163″, 217″', 'Full HD, 16:9'],
    image: 'product-mgp-complete.webp',
  },
  {
    name: 'DirectLight Pro',
    brand: 'Planar',
    family: 'MicroLED',
    line: 'MicroLED cabinets for walls seen from a metre or two away.',
    specs: ['0.9 to 1.8 mm pitch', 'Front and rear service'],
    image: 'Planar-DirectLight-Pro-Series.webp',
  },
  {
    name: 'TVF Series',
    brand: 'Leyard',
    family: 'Fine-pitch LED',
    line: 'Stackable fine-pitch LED for lobbies and boardrooms.',
    specs: ['0.9 to 1.8 mm pitch', 'Front access'],
    image: 'product-tvf.webp',
  },
  {
    name: 'M135',
    brand: 'Leyard',
    family: 'Complete™ video walls',
    line: 'An all-in-one 135-inch LED display, ready to hang.',
    specs: ['135″ diagonal', 'Full HD'],
    image: 'product-m135.webp',
  },
  {
    name: 'UC Complete',
    brand: 'Leyard',
    family: 'Complete™ video walls',
    line: 'Ultra-wide LED walls made for Microsoft Teams Rooms.',
    specs: ['21:9 and 32:9', 'Video conferencing'],
    image: 'product-uc-complete.webp',
  },
  {
    name: 'AT Series',
    brand: 'Leyard',
    family: 'Fine-pitch LED',
    line: 'A slim fine-pitch cabinet for tight wall depths.',
    specs: ['29.5 mm deep', 'Fine pitch'],
    image: 'product-at.webp',
  },
  {
    name: 'DirectLight Slim',
    brand: 'Planar',
    family: 'MicroLED',
    line: 'A thinner MicroLED cabinet for corporate spaces.',
    specs: ['0.9 to 1.8 mm pitch', 'MicroLED'],
    image: 'product-directlight-slim.webp',
  },
  {
    name: 'Clarity Matrix G3',
    brand: 'Planar',
    family: 'LCD video walls',
    line: 'Mission-critical LCD with ultra-narrow bezels.',
    specs: ['LCD video wall', 'Control rooms'],
    image: 'clarity-matrix-g3-414x276-1-2.webp',
  },
  {
    name: 'NEV Series',
    brand: 'Leyard',
    family: 'Standard-pitch LED',
    line: 'LED for large venues and long viewing distances.',
    specs: ['Large venues', 'Standard pitch'],
    image: 'product-nev.png',
  },
  {
    name: 'VHC Series',
    brand: 'Leyard',
    family: 'Fine-pitch LED',
    line: 'The entry point to Leyard fine-pitch LED.',
    specs: ['1.2 to 2.5 mm pitch', 'Entry level'],
    image: 'product-vhc.webp',
  },
]

export const categories = [
  'LED walls made in Saudi Arabia',
  'Complete™ video walls',
  'LED video walls',
  'LCD video walls',
  'Large-format LCD',
  'Collaboration and touch',
  'Controllers and software',
  'DCI home cinema',
]

export type Industry = {
  name: string
  needs: string
  points: string[]
  fits: string
  photo: string
  caption: string
}

export const industries: Industry[] = [
  {
    name: 'Control rooms',
    needs: 'Walls that run around the clock and stay sharp at a desk’s distance.',
    points: ['24/7 operation', 'Fine pitch for close viewing', 'Redundant power and signal'],
    fits: 'Clarity Matrix G3, DirectLight Pro',
    photo: 'control-room-russia.jpg',
    caption: 'Government coordination centre, Russia',
  },
  {
    name: 'Corporate',
    needs: 'Lobbies and boardrooms that look right on camera and in person.',
    points: ['Fine pitch, Full HD to 4K', 'Teams Rooms formats', 'Quiet, slim cabinets'],
    fits: 'UC Complete, TVF Series, MGP Complete',
    photo: 'corporate-lobby-moscow.jpg',
    caption: 'Sberbank head office lobby, Russia',
  },
  {
    name: 'Retail and showrooms',
    needs: 'Screens that sell the product, in shop windows and on the floor.',
    points: ['High brightness by windows', 'Custom shapes and sizes', 'Simple content control'],
    fits: 'TVF Series, VHC Series',
    photo: 'bmw-ispace-hk.jpg',
    caption: 'BMW iSpace, Hong Kong',
  },
  {
    name: 'Events and rental',
    needs: 'Walls that go up fast, come down fast and survive the trip.',
    points: ['Portable indoor and outdoor', 'Quick-lock cabinets', 'Built for touring'],
    fits: 'LN Series',
    photo: 'uk-tour-stage.jpg',
    caption: 'Robbie Williams’ 25 Years of Hits tour, UK',
  },
  {
    name: 'Museums and culture',
    needs: 'Immersive surfaces that disappear into the architecture.',
    points: ['Curved and wrap-around walls', 'Seamless at close range', 'Long service life'],
    fits: 'DirectLight Pro, TVF Series',
    photo: 'hk-peak-tram.jpg',
    caption: 'Immersive LED at the Peak Tram, Hong Kong',
  },
  {
    name: 'Education',
    needs: 'Lecture halls and labs where every seat can read the screen.',
    points: ['Large sizes, readable text', 'Collaboration and touch', 'Easy to run'],
    fits: 'MGP Complete, M135',
    photo: 'qut-brisbane.jpg',
    caption: 'Queensland University of Technology, Australia',
  },
  {
    name: 'Transport',
    needs: 'Clear information and advertising for people on the move.',
    points: ['Bright, legible at distance', 'Always on', 'Built for public spaces'],
    fits: 'NEV Series, VHC Series',
    photo: 'australia-metro.jpg',
    caption: 'Metro station, Australia',
  },
  {
    name: 'Sports and entertainment',
    needs: 'Arena-scale screens for crowds, broadcast and esports.',
    points: ['Very large formats', 'High refresh for cameras', 'Venue-wide control'],
    fits: 'NEV Series, LN Series',
    photo: 'hangzhou-esports.jpg',
    caption: 'Hangzhou E-Sports Centre, China',
  },
]

export type Project = {
  title: string
  place: string
  year?: string
  detail?: string
  photo: string
  ratio: string
  position?: string
}

// Regional projects from leyardhk.com
export const projects: Project[] = [
  { title: 'Museum lobby', place: 'Riyadh, KSA', year: '2025', detail: 'LN2.9 · 155 sqm', photo: 'riyadh-museum-lobby.jpg', ratio: '4 / 5' },
  { title: 'University campus', place: 'Riyadh, KSA', year: '2025', photo: 'riyadh-university.jpg', ratio: '1 / 1' },
  { title: 'LA06S outdoor advertising', place: 'Bahrain', detail: 'P6.67 · 210 sqm', photo: 'bahrain-outdoor.jpg', ratio: '16 / 10', position: '78% 40%' },
  { title: 'High-end conference room', place: 'Riyadh, KSA', year: '2025', photo: 'riyadh-conference-room.jpg', ratio: '16 / 10' },
  { title: 'Xpeng showroom', place: 'Dubai, UAE', photo: 'dubai-xpeng-showroom.jpg', ratio: '4 / 3' },
  { title: 'Sitco', place: 'Saudi Arabia', year: '2018', photo: 'sitco-saudi.jpg', ratio: '5 / 4' },
  { title: 'Abu Dhabi National Oil Company', place: 'Abu Dhabi, UAE', year: '2017', photo: 'adnoc-conference.jpg', ratio: '3 / 2' },
  { title: 'Dubai International Airport', place: 'Dubai, UAE', photo: 'dubai-airport.jpg', ratio: '4 / 3' },
]

export type NewsItem = {
  date: string
  year: string
  kind: 'News' | 'Event'
  title: string
  place?: string
  photo: string
  text: string
}

export const news: NewsItem[] = [
  {
    date: '1 Feb 2024',
    year: '2024',
    kind: 'News',
    title: 'Leyard and Saudi Engineer Holding Group form a joint venture',
    place: 'Riyadh',
    photo: 'jv-ceremony.jpg',
    text: 'A Saudi-majority company to produce LED displays and lighting in the Kingdom.',
  },
  {
    date: '2024',
    year: '2024',
    kind: 'Event',
    title: 'SLS Expo',
    place: 'Riyadh',
    photo: 'sls-expo-2024.jpg',
    text: 'Leyard Middle East on the show floor at the Saudi light and sound expo.',
  },
  {
    date: '2024',
    year: '2024',
    kind: 'Event',
    title: 'Integrate Middle East',
    place: 'Dubai',
    photo: 'integrate-me-2024.jpg',
    text: 'The LN2.6 rental series on the Leyard stand.',
  },
  {
    date: 'Feb 2025',
    year: '2025',
    kind: 'Event',
    title: 'LEAP 2025',
    place: 'Riyadh',
    photo: 'leap-2025.jpg',
    text: 'Leyard P2.6 rental LED at one of the region’s largest technology events.',
  },
]

export const logos = [
  { name: 'Saudi Aramco', file: 'aramco.png', h: 38 },
  { name: 'FIFA', file: 'fifa.svg', h: 24 },
  { name: 'Microsoft', file: 'microsoft.svg', h: 28 },
  { name: 'Siemens', file: 'siemens.svg', h: 20 },
  { name: 'BMW', file: 'bmw.svg', h: 48 },
  { name: 'NASA', file: 'nasa.svg', h: 24 },
  { name: 'United Nations', file: 'unitednations.svg', h: 48 },
  { name: 'CNN', file: 'cnn.svg', h: 28 },
  { name: 'NBC', file: 'nbc.svg', h: 36 },
  { name: 'Sphere', file: 'sphere.svg', h: 30 },
  { name: 'Gucci', file: 'gucci.svg', h: 46 },
]
