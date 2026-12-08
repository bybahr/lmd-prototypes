// Content for hk-showcase. Facts come from leyardhk.com and leyardme.sa
// (see docs/CLIENT-BRIEF.md). Anything not confirmed is marked as a placeholder.

const P = '/hk-showcase/photos/'
const S = '/shared/leyardme/'

export type Slide = {
  group: 'Kingdom' | 'Regional' | 'Global landmark'
  place: string
  sector: string
  title: string
  body: string
  spec: string
  img: string
  short: string
  cta?: { label: string; href: string }
  pos?: string
}

export const heroSlides: Slide[] = [
  {
    group: 'Kingdom',
    place: 'Riyadh, Saudi Arabia',
    sector: 'Home of Leyard Middle East',
    title: 'Riyadh',
    body: 'Leyard Middle East makes LED video walls in Saudi Arabia for customers across the region, with local sales and service teams behind every project.',
    spec: 'Made in Saudi · Vision 2030',
    img: S + 'saudi-new.jpg',
    short: 'Riyadh',
    cta: { label: 'Our Saudi factory', href: '#made-in-saudi' },
    pos: '50% 38%',
  },
  {
    group: 'Regional',
    place: 'Riyadh, Saudi Arabia',
    sector: 'Museum',
    title: 'Riyadh Museum Lobby',
    body: 'A continuous LED canvas wraps the lobby between its columns, turning the arrival hall into the first exhibit.',
    spec: 'LN2.9 · 155 sqm',
    img: P + 'a-museum-riyadh.jpg',
    short: 'Riyadh museum',
  },
  {
    group: 'Regional',
    place: 'Riyadh, Saudi Arabia',
    sector: 'Rental & staging',
    title: 'LEAP 2025',
    body: 'Rental LED framed one of the busiest stands at LEAP, built in days and taken down just as fast.',
    spec: 'P2.6 rental LED',
    img: P + 'leap-2025.jpg',
    short: 'LEAP 2025',
  },
  {
    group: 'Regional',
    place: 'Riyadh, Saudi Arabia',
    sector: 'Education',
    title: 'A university in Riyadh',
    body: 'An LED wall for lectures, ceremonies and visiting delegations, installed in 2025.',
    spec: 'Meeting room · 2025',
    img: P + 'riyadh-university.jpg',
    short: 'Riyadh university',
  },
  {
    group: 'Regional',
    place: 'Bahrain',
    sector: 'DOOH',
    title: 'Roadside LED in Bahrain',
    body: 'Double-sided outdoor advertising screens built for full sun, heat and dust along a main road.',
    spec: 'LA06S · 210 sqm · P6.67',
    img: P + 'bahrain-outdoor.jpg',
    short: 'Bahrain DOOH',
  },
  {
    group: 'Global landmark',
    place: 'Estadio Azteca, Mexico City',
    sector: 'Sports venues',
    title: 'FIFA World Cup 2026 final',
    body: 'Leyard powered the stadium display system for the final, in front of 88,000 fans.',
    spec: '2,200+ sqm LED system',
    img: P + 'a-sports-worldcup-2.jpg',
    short: 'World Cup 2026',
  },
  {
    group: 'Global landmark',
    place: 'Beijing, China',
    sector: 'Sports & ceremonies',
    title: 'Beijing 2022 Winter Olympics',
    body: 'The stadium floor became an LED stage, alongside a 1,200 sqm ice waterfall and a 700 sqm ice cube.',
    spec: '7,000 sqm floor screen',
    img: P + 'beijing-2022.jpg',
    short: 'Beijing 2022',
  },
]

export type Project = {
  place: string
  sector: string
  year?: string
  title: string
  body: string
  spec?: string
  img: string
}

export const regionalProjects: Project[] = [
  {
    place: 'Riyadh, Saudi Arabia',
    sector: 'Conference',
    year: '2025',
    title: 'High-end conference room',
    body: 'A full-wall LED display sized to the room, so every seat at the table reads the same detail.',
    img: P + 'riyadh-conference-room.jpg',
  },
  {
    place: 'Saudi Arabia',
    sector: 'Corporate',
    year: '2018',
    title: 'Sitco',
    body: 'A boardroom built around one LED wall, with screens set into the table for each delegate.',
    img: P + 'sitco-saudi.jpg',
  },
  {
    place: 'Dubai, UAE',
    sector: 'Retail & showroom',
    title: 'Xpeng showroom',
    body: 'A curved LED backdrop for the flying-car showroom, lit to sit behind the product, not over it.',
    img: P + 'dubai-xpeng-showroom.jpg',
  },
  {
    place: 'Dubai, UAE',
    sector: 'Transportation',
    title: 'Dubai International Airport',
    body: 'Flight information LED in Arabic and English, readable at a distance under terminal light.',
    img: P + 'dubai-airport.jpg',
  },
  {
    place: 'Middle East',
    sector: 'Energy',
    year: '2017',
    title: 'ADNOC conference',
    body: 'Stage LED for the Abu Dhabi National Oil Company conference.',
    img: P + 'adnoc-conference.jpg',
  },
]

export const globalProjects: Project[] = [
  {
    place: 'Hong Kong',
    sector: 'Museum',
    title: 'The Peak Tram',
    body: 'An immersive LED tunnel that turns the queue for the tram into part of the ride.',
    img: P + 'hk-peak-tram.jpg',
  },
  {
    place: 'Hangzhou, China',
    sector: 'Sports venues',
    title: 'Hangzhou E-Sports Centre',
    body: 'A centre-hung videoboard above the arena floor, readable from every seat.',
    spec: '202 sqm',
    img: P + 'hangzhou-esports.jpg',
  },
  {
    place: 'United Kingdom',
    sector: 'Rental & staging',
    title: "Robbie Williams' 25 Years of Hits tour",
    body: 'Touring LED that packs into trucks every night and rebuilds the stage in the next city.',
    img: P + 'uk-tour-stage.jpg',
  },
  {
    place: 'Hong Kong',
    sector: 'Retail',
    title: 'BMW iSpace',
    body: 'An immersive LED room for launching cars to customers before they reach the street.',
    img: P + 'bmw-ispace-hk.jpg',
  },
]

export type Industry = {
  name: string
  line: string
  body: string
  products: string[]
  img: string
  caption: string
}

export const industries: Industry[] = [
  {
    name: 'Government & control rooms',
    line: 'Operations that never switch off.',
    body: 'LCD and LED video walls with controllers built for 24/7 monitoring: traffic, utilities, security and command centres.',
    products: ['Planar Clarity Matrix G3', 'Leyard TVF', 'Video wall controllers'],
    img: P + 'a-control-australia.jpg',
    caption: 'Command and control centre, Australia',
  },
  {
    name: 'Corporate & conference',
    line: 'Rooms where decisions are made.',
    body: 'All-in-one LED walls that arrive ready to hang, from boardrooms to Microsoft Teams Rooms and auditoriums.',
    products: ['Leyard MGP Complete', 'Leyard UC Complete', 'Leyard M135'],
    img: P + 'riyadh-conference-room.jpg',
    caption: 'Conference room, Riyadh',
  },
  {
    name: 'Retail & showrooms',
    line: 'Product first, screen second.',
    body: 'Fine-pitch LED and shop-window displays that make a product look its best, close up and from the street.',
    products: ['Planar DirectLight Pro', 'Leyard AT', 'Large format LCD'],
    img: P + 'a-retail-bmw.jpg',
    caption: 'Car showroom LED wall',
  },
  {
    name: 'Museums & culture',
    line: 'Spaces that tell a story.',
    body: 'Immersive walls, curves and floors for museums, visitor centres and the cultural projects across the Kingdom.',
    products: ['Leyard LN', 'Planar DirectLight Slim', 'Leyard NEV'],
    img: P + 'riyadh-museum-lobby.jpg',
    caption: 'Museum lobby, Riyadh',
  },
  {
    name: 'Sports & events',
    line: 'Built in days, seen by thousands.',
    body: 'Stadium boards, arena rings and rental LED for exhibitions like LEAP, concerts and national events.',
    products: ['Leyard LN rental', 'Leyard NEV', 'Outdoor LED'],
    img: P + 'sls-expo-2024.jpg',
    caption: 'SLS Expo 2024, Riyadh',
  },
  {
    name: 'Transportation',
    line: 'Information people trust.',
    body: 'Readable, reliable displays for airports, metro stations and roads, in Arabic and English.',
    products: ['Outdoor LED', 'Large format LCD', 'Leyard VHC'],
    img: P + 'a-transport-metro.jpg',
    caption: 'Metro station, Australia',
  },
]

export type Product = {
  cat: string
  name: string
  line: string
  img: string
  tag?: string
}

export const productCats = [
  'All',
  'MicroLED',
  'Fine pitch LED',
  'All-in-one',
  'LCD video walls',
  'Rental & large venue',
] as const

export const products: Product[] = [
  {
    cat: 'All-in-one',
    name: 'Leyard MGP Complete',
    line: '108", 136", 163" and 217" LED walls that ship as one kit.',
    img: S + 'product-mgp-complete.webp',
  },
  {
    cat: 'MicroLED',
    name: 'Planar DirectLight Pro',
    line: 'MicroLED for the closest viewing distances.',
    img: S + 'Planar-DirectLight-Pro-Series.webp',
  },
  {
    cat: 'MicroLED',
    name: 'Planar DirectLight Slim',
    line: '0.9 to 1.8 mm pitch in a slim cabinet.',
    img: S + 'product-directlight-slim.webp',
  },
  {
    cat: 'Fine pitch LED',
    name: 'Leyard TVF',
    line: 'Fine-pitch LED for control rooms and studios.',
    img: S + 'product-tvf.webp',
  },
  {
    cat: 'All-in-one',
    name: 'Leyard M135',
    line: 'A 135" Full HD LED display in one piece.',
    img: S + 'product-m135.webp',
  },
  {
    cat: 'Fine pitch LED',
    name: 'Leyard AT',
    line: 'Fine pitch, only 29.5 mm deep.',
    img: S + 'product-at.webp',
  },
  {
    cat: 'All-in-one',
    name: 'Leyard UC Complete',
    line: '21:9 and 32:9 walls for Microsoft Teams Rooms.',
    img: S + 'product-uc-complete.webp',
  },
  {
    cat: 'LCD video walls',
    name: 'Planar Clarity Matrix G3',
    line: 'Mission-critical, ultra-narrow bezel LCD.',
    img: S + 'clarity-matrix-g3-414x276-1-2.webp',
  },
  {
    cat: 'Rental & large venue',
    name: 'Leyard NEV',
    line: 'Standard pitch LED for large venues.',
    img: S + 'product-nev.png',
  },
  {
    cat: 'Fine pitch LED',
    name: 'Leyard VHC',
    line: 'Entry-level fine pitch for everyday rooms.',
    img: S + 'product-vhc.webp',
  },
]

export type NewsItem = {
  date: string
  title: string
  body: string
  img: string
  tag: string
}

export const news: NewsItem[] = [
  {
    date: '8 July 2026',
    tag: 'Landmark',
    title: 'Leyard powers the World Cup final at Estadio Azteca',
    body: 'A 2,200+ sqm display system for the final, in front of 88,000 fans.',
    img: P + 'a-sports-worldcup-2.jpg',
  },
  {
    date: '2025',
    tag: 'Riyadh',
    title: 'P2.6 rental LED at LEAP 2025',
    body: 'Leyard rental LED on the show floor in Riyadh.',
    img: P + 'a-rental-leap.jpg',
  },
  {
    date: '22 May 2024',
    tag: 'Dubai',
    title: 'Leyard at Integrate Middle East 2024',
    body: 'New LED and LCD lines on show at the Dubai World Trade Centre.',
    img: P + 'integrate-me-2024.jpg',
  },
  {
    date: '1 February 2024',
    tag: 'Company',
    title: 'Leyard and Engineer Holding Group form a Saudi joint venture',
    body: 'Leyard Middle East will produce LED displays and LED lighting in the Kingdom.',
    img: P + 'jv-ceremony.jpg',
  },
]

export type MenuCol = { title: string; items: string[] }
export type NavItem = {
  label: string
  intro: string
  cols: MenuCol[]
  feature?: { img: string; title: string; sub: string }
}

export const nav: NavItem[] = [
  {
    label: 'Products',
    intro: 'LED, LCD and control, made in the Kingdom or shipped from the Leyard and Planar ranges.',
    cols: [
      { title: 'LED', items: ['LED walls made in Saudi', 'MicroLED', 'Fine pitch LED', 'Standard pitch LED', 'Rental LED', 'Outdoor & DOOH'] },
      { title: 'LCD & displays', items: ['LCD video walls', 'Large format LCD', 'Collaboration & touch'] },
      { title: 'Systems', items: ['Complete video walls', 'Controllers & software', 'DCI home cinema'] },
    ],
    feature: { img: S + 'product-mgp-complete.webp', title: 'Leyard MGP Complete', sub: 'An LED wall in one box' },
  },
  {
    label: 'Projects',
    intro: 'Installations across Saudi Arabia and the Gulf, and Leyard landmarks around the world.',
    cols: [
      { title: 'By region', items: ['Saudi Arabia', 'UAE', 'Bahrain', 'Global landmarks'] },
      { title: 'By space', items: ['Conference', 'Control rooms', 'Broadcast', 'Commercial', 'Transportation', 'Museum', 'DOOH', 'Sports venues', 'Rental & staging'] },
    ],
    feature: { img: P + 'riyadh-museum-lobby.jpg', title: 'Riyadh Museum Lobby', sub: 'LN2.9 · 155 sqm' },
  },
  {
    label: 'Solutions',
    intro: 'What we recommend for each kind of space, and why.',
    cols: [
      { title: 'Industries', items: ['Government & control rooms', 'Corporate & workplace', 'Retail', 'Museums', 'Education'] },
      { title: ' ', items: ['Sports & entertainment', 'Events', 'Broadcast', 'Transportation', 'Digital signage', 'DCI home cinema'] },
    ],
    feature: { img: P + 'a-control-australia.jpg', title: 'Control rooms', sub: 'Walls built for 24/7' },
  },
  {
    label: 'Support',
    intro: 'Local service from Riyadh, backed by the Leyard group.',
    cols: [
      { title: 'Service', items: ['Warranty policy', 'EverCare lifetime warranty', 'Request service', 'FAQ'] },
      { title: 'Downloads', items: ['Brochures', 'Specifications', 'Videos'] },
    ],
  },
  {
    label: 'About',
    intro: 'Leyard Middle East, the Saudi arm of a display maker founded in 1995.',
    cols: [
      { title: 'Company', items: ['About Leyard Middle East', 'Made in Saudi', 'Leyard group', 'Leyard Green', 'Contact us'] },
    ],
    feature: { img: P + 'saudi-jv-signing.jpg', title: 'Made in the Kingdom', sub: 'The Saudi joint venture' },
  },
  {
    label: 'Press',
    intro: 'News, events and announcements.',
    cols: [{ title: 'Press', items: ['News', 'Events', 'Media kit'] }],
  },
]
