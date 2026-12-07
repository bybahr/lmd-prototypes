// Content for homepage v2. Facts come from docs/CLIENT-BRIEF.md and the sources it lists.
// Anything not confirmed by the client is marked with `confirm` and shown with a "to confirm" tag.

export const sh = (f: string) => `/shared/leyardme/${f}`
export const ph = (f: string) => `/homepage-assembly-v2/photos/${f}`
export const logo = (f: string) => `/homepage-assembly-v2/logos/${f}`

/* ---------- 1. Get to know Leyard Middle East ---------- */

export type AboutItem = {
  title: string
  text: string
  photo?: { src: string; alt: string; caption: string; ratio: string; standIn?: boolean }
}

export const aboutLeft: AboutItem[] = [
  {
    title: 'Produced in Saudi Arabia',
    text: 'With our own production facility in the Kingdom, we make LED video walls here for customers across the region.',
    photo: {
      src: ph('leyard-manufacturing-base.jpg'),
      alt: 'A Leyard manufacturing base seen from the street',
      caption: 'Stand-in: a Leyard group manufacturing base. Photos of the Saudi facility to come.',
      ratio: '1 / 1',
      standIn: true,
    },
  },
  {
    title: 'Delivered within weeks',
    text: 'By producing in the Kingdom, we keep pricing steady and deliver within weeks.',
    photo: {
      src: sh('saudi-new.jpg'),
      alt: 'The Riyadh skyline with Kingdom Centre',
      caption: 'Riyadh, home of our office and teams.',
      ratio: '3 / 2',
    },
  },
  {
    title: 'EverCare™ Lifetime Warranty',
    text: 'Leyard Saudi Arabia EverCare™ covers select series for the life of the wall. Service plans cover the rest of the range.',
  },
]

export const aboutRight: AboutItem[] = [
  {
    title: 'A Saudi joint venture',
    text: 'Engineer Holding Group holds 51% and Leyard Hong Kong 49%. The venture produces LED displays in the Kingdom, in support of Made in Saudi and Vision 2030.',
    photo: {
      src: ph('saudi-jv-signing.jpg'),
      alt: 'Leyard and Engineer Holding Group representatives at the joint venture signing',
      caption: 'Signing of the joint venture with Engineer Holding Group, 2024.',
      ratio: '3 / 2',
    },
  },
  {
    title: 'Local sales and service',
    text: 'Every project is backed by our sales and service teams in Saudi Arabia, from the first drawing to handover and the years after.',
    photo: {
      src: ph('integrate-me-2024-meeting.jpg'),
      alt: 'Leyard team members meeting visitors at a trade show stand',
      caption: 'Our team at Integrate Middle East 2024, Dubai.',
      ratio: '5 / 4',
    },
  },
  {
    title: 'Part of the Leyard group',
    text: 'Leyard has built LED displays since 1995, for stages like the Beijing 2008 and 2022 Olympic Games. Planar in the US and eyevis in Germany belong to the same group.',
    photo: {
      src: ph('beijing-2022.jpg'),
      alt: 'LED floor and stage at the Beijing 2022 Winter Olympics opening ceremony',
      caption: 'Beijing 2022 Winter Olympics, a Leyard group project.',
      ratio: '16 / 10',
    },
  },
]

/* ---------- 2. Facts and certifications ---------- */

export const facts: { value: string; label: string; confirm?: boolean }[] = [
  { value: '1995', label: 'Leyard founded' },
  { value: '51%', label: 'Saudi-owned joint venture' },
  { value: '30+', label: 'Years of display experience' },
  { value: '0.9–3.9', label: 'mm pixel pitch, Full HD to 4K' },
]

export const certificates: { name: string; note: string }[] = [
  { name: 'Saudi Made', note: 'Registration to confirm' },
  { name: 'ISO 9001', note: 'Certificate to confirm' },
  { name: 'ISO 14001', note: 'Certificate to confirm' },
]

/* ---------- 3. Products ---------- */

export type Product = {
  name: string
  brand: 'Leyard' | 'Planar'
  spec: string
  image: string
  cat: string
}

export const productCats = [
  { id: 'led', name: 'LED video walls' },
  { id: 'complete', name: 'Complete™ walls' },
  { id: 'lcd', name: 'LCD and displays' },
  { id: 'control', name: 'Control and cinema' },
] as const

export const products: Product[] = [
  { cat: 'led', name: 'DirectLight Pro', brand: 'Planar', spec: 'MicroLED · 0.9 to 1.8 mm', image: sh('Planar-DirectLight-Pro-Series.webp') },
  { cat: 'led', name: 'DirectLight Slim', brand: 'Planar', spec: 'MicroLED, slim profile · 0.9 to 1.8 mm', image: sh('product-directlight-slim.webp') },
  { cat: 'led', name: 'TVF Series', brand: 'Leyard', spec: 'Fine pitch · stackable, front access', image: sh('product-tvf.webp') },
  { cat: 'led', name: 'AT Series', brand: 'Leyard', spec: 'Fine pitch · 29.5 mm deep', image: sh('product-at.webp') },
  { cat: 'led', name: 'NEV Series', brand: 'Leyard', spec: 'Standard pitch · large venues', image: sh('product-nev.png') },
  { cat: 'led', name: 'VHC Series', brand: 'Leyard', spec: 'Fine pitch · entry level', image: sh('product-vhc.webp') },
  { cat: 'complete', name: 'MGP Complete', brand: 'Leyard', spec: 'All-in-one · 108", 136", 163", 217"', image: sh('product-mgp-complete.webp') },
  { cat: 'complete', name: 'M135', brand: 'Leyard', spec: 'All-in-one 135" · Full HD', image: sh('product-m135.webp') },
  { cat: 'complete', name: 'UC Complete', brand: 'Leyard', spec: '21:9 and 32:9 · Microsoft Teams Rooms', image: sh('product-uc-complete.webp') },
  { cat: 'lcd', name: 'Clarity Matrix G3', brand: 'Planar', spec: 'LCD video wall · ultra-narrow bezel', image: sh('clarity-matrix-g3-414x276-1-2.webp') },
  { cat: 'lcd', name: 'Large-format LCD', brand: 'Planar', spec: '21by9, UltraRes, Simplicity', image: sh('Large-Format-LCD-Displays.webp') },
  { cat: 'lcd', name: 'Collaboration and touch', brand: 'Planar', spec: 'Interactive displays', image: sh('Collaboration-Touch-Displays.webp') },
  { cat: 'control', name: 'Video wall controllers', brand: 'Leyard', spec: 'Processing and wall management software', image: sh('Video-Wall-Controllers-Wall-Management-Software.webp') },
  { cat: 'control', name: 'Infinity Cinema Wall', brand: 'Leyard', spec: 'DCI-grade LED home cinema', image: sh('Infinity-Cinema-Wall.webp') },
]

/* ---------- 5. Industries ---------- */

export type Industry = {
  name: string
  need: string
  fit: string[]
  photo: string
  alt: string
  caption: string
}

export const industries: Industry[] = [
  {
    name: 'Government and control rooms',
    need: 'Walls that run around the clock and stay sharp at a desk’s distance, from a supplier who is still in the Kingdom after handover.',
    fit: ['Clarity Matrix G3', 'DirectLight Pro'],
    photo: ph('control-kaspii.jpg'),
    alt: 'A curved LED wall above rows of operator desks in a control room',
    caption: 'Control room, a Leyard group project.',
  },
  {
    name: 'Corporate',
    need: 'A lobby that makes the first impression, and meeting rooms that start a Teams call without anyone looking for a remote.',
    fit: ['UC Complete', 'TVF Series', 'MGP Complete'],
    photo: ph('corporate-lobby-moscow.jpg'),
    alt: 'A wide LED wall above the reception of a corporate headquarters',
    caption: 'Headquarters lobby, a Leyard group project.',
  },
  {
    name: 'Education',
    need: 'Big, readable screens for lecture halls and research spaces, simple enough for any member of staff to run.',
    fit: ['M135', 'MGP Complete'],
    photo: ph('qut-brisbane.jpg'),
    alt: 'A spherical LED display in a university atrium',
    caption: 'Queensland University of Technology, a Leyard group project.',
  },
  {
    name: 'Museums and culture',
    need: 'Immersive walls that hold up at arm’s length and run content all day, every day, without visible seams.',
    fit: ['DirectLight Slim', 'TVF Series'],
    photo: ph('hk-peak-tram.jpg'),
    alt: 'An immersive LED tunnel showing a forest scene',
    caption: 'Peak Tram, Hong Kong, a Leyard group project.',
  },
  {
    name: 'Retail and showrooms',
    need: 'True colour on products people study closely, from a single feature wall to a whole showroom.',
    fit: ['DirectLight Pro', 'AT Series'],
    photo: ph('retail-bmw.jpg'),
    alt: 'A car presented in front of a large LED wall in a showroom',
    caption: 'BMW showroom, a Leyard group project.',
  },
  {
    name: 'Transport',
    need: 'Departure boards and wayfinding that stay readable in daylight, every hour of the year.',
    fit: ['Clarity Matrix G3', 'NEV Series'],
    photo: ph('dubai-airport.jpg'),
    alt: 'A flight information display wall in an airport terminal',
    caption: 'Dubai International Airport, a Leyard group project.',
  },
  {
    name: 'Sports and entertainment',
    need: 'Bright, fast walls for arenas and venues that read from the back row and hold up night after night.',
    fit: ['NEV Series'],
    photo: ph('hangzhou-esports.jpg'),
    alt: 'An esports arena with LED walls around the stage',
    caption: 'Hangzhou E-Sports Centre, a Leyard group project.',
  },
  {
    name: 'Broadcast',
    need: 'Fine pitch that holds up on camera, for news studios and virtual sets.',
    fit: ['DirectLight Pro', 'TVF Series'],
    photo: ph('broadcast-ntv.jpg'),
    alt: 'A television news studio with an LED wall behind the presenters',
    caption: 'News studio, a Leyard group project.',
  },
]

/* ---------- 6. Projects (all from leyardhk.com) ---------- */

export type Project = { name: string; place: string; year?: string; detail: string; photo: string; alt: string }

export const projects: Record<string, Project> = {
  museum: { name: 'Museum lobby', place: 'Riyadh', year: '2025', detail: 'LN2.9 · 155 m²', photo: ph('riyadh-museum-lobby.jpg'), alt: 'A long LED wall across a museum lobby in Riyadh' },
  university: { name: 'University campus', place: 'Riyadh', year: '2025', detail: 'Product and size to confirm', photo: ph('riyadh-university.jpg'), alt: 'An LED wall in a university hall in Riyadh, with flags beside it' },
  conference: { name: 'Executive conference room', place: 'Riyadh', year: '2025', detail: 'Product and size to confirm', photo: ph('riyadh-conference-room.jpg'), alt: 'A conference room in Riyadh with an LED wall showing a waterfall' },
  leap: { name: 'LEAP 2025', place: 'Riyadh', year: '2025', detail: 'P2.6 rental LED', photo: ph('leap-2025.jpg'), alt: 'Visitors walking through an LED-lined stand at LEAP 2025' },
  bahrain: { name: 'Outdoor advertising', place: 'Bahrain', detail: 'LA06S · P6.67 · 210 m²', photo: ph('bahrain-outdoor.jpg'), alt: 'An outdoor LED billboard beside a road in Bahrain' },
  xpeng: { name: 'Xpeng showroom', place: 'Dubai', detail: 'Product and size to confirm', photo: ph('dubai-xpeng-showroom.jpg'), alt: 'A car showroom in Dubai with LED walls' },
  sitco: { name: 'Sitco', place: 'Saudi Arabia', year: '2018', detail: 'Product and size to confirm', photo: ph('sitco-saudi.jpg'), alt: 'Guests in a Sitco meeting room with an LED wall' },
  adnoc: { name: 'ADNOC conference', place: 'Abu Dhabi', year: '2017', detail: 'Product and size to confirm', photo: ph('adnoc-conference.jpg'), alt: 'A boardroom table facing an LED wall at ADNOC' },
}

/* ---------- 8. Trusted by ---------- */

// Logos from simple-icons (CC0 marks) and Wikimedia Commons, copied from the homepage-assembly branch.
// Aramco, FIFA, Microsoft, CNN, NASA, Gucci and Sphere are names in the reference Figma; BMW, NBC and the
// UN are Leyard group case studies. All to confirm with the client before use.
export const logos: { name: string; src: string; h: number }[] = [
  { name: 'Saudi Aramco', src: logo('aramco.png'), h: 44 },
  { name: 'FIFA', src: logo('fifa.svg'), h: 40 },
  { name: 'BMW', src: logo('bmw.svg'), h: 50 },
  { name: 'Microsoft', src: logo('microsoft.svg'), h: 30 },
  { name: 'NBC', src: logo('nbc.svg'), h: 40 },
  { name: 'CNN', src: logo('cnn.svg'), h: 36 },
  { name: 'United Nations', src: logo('unitednations.svg'), h: 50 },
  { name: 'NASA', src: logo('nasa.svg'), h: 44 },
  { name: 'Gucci', src: logo('gucci.svg'), h: 50 },
  { name: 'Sphere', src: logo('sphere.svg'), h: 32 },
]

/* ---------- 9. News and events ---------- */

export type NewsItem = {
  date: string // shown
  t: number // position on the timeline, in years (2024.0 = start of 2024)
  kind: 'News' | 'Event'
  title: string
  place?: string
  photo?: string
  alt?: string
  dateConfirm?: boolean
}

export const news: NewsItem[] = [
  {
    date: '1 Feb 2024',
    t: 2024.08,
    kind: 'News',
    title: 'Leyard and Engineer Holding Group set up a Saudi joint venture',
    place: 'Riyadh',
    photo: ph('jv-ceremony.jpg'),
    alt: 'Leyard and Engineer Holding Group at the joint venture ceremony',
  },
  {
    date: '2024',
    t: 2024.55,
    kind: 'Event',
    title: 'SLS Expo 2024: our walls on show in Riyadh',
    place: 'Riyadh',
    photo: ph('sls-expo-2024.jpg'),
    alt: 'Visitors at the Leyard stand at SLS Expo 2024',
    dateConfirm: true,
  },
  {
    date: '2024',
    t: 2024.8,
    kind: 'Event',
    title: 'Integrate Middle East 2024',
    place: 'Dubai',
    photo: ph('integrate-me-2024.jpg'),
    alt: 'The Leyard stand at Integrate Middle East 2024',
    dateConfirm: true,
  },
  {
    date: 'Feb 2025',
    t: 2025.11,
    kind: 'Event',
    title: 'LEAP 2025: P2.6 rental LED across the show floor',
    place: 'Riyadh',
    photo: ph('leap-2025.jpg'),
    alt: 'LED walls at LEAP 2025 in Riyadh',
  },
  {
    date: '2025',
    t: 2025.6,
    kind: 'News',
    title: 'Leyard marks 30 years of making displays',
    place: 'Leyard group',
  },
]
