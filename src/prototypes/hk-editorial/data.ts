// Content for hk-editorial. Follows leyardhk.com's homepage model, filled with
// Leyard Middle East products and Leyard's regional projects.
// Sources: docs/CLIENT-BRIEF.md, docs/research/*, leyardhk.com (read 2026-12-08).

export const P = '/hk-editorial/photos/'
export const S = '/shared/leyardme/'

export type NavGroup = { heading: string; links: string[] }
export type NavItem = {
  label: string
  blurb: string
  groups: NavGroup[]
  feature: { img: string; title: string; caption: string }
}

export const nav: NavItem[] = [
  {
    label: 'Products',
    blurb: 'LED and LCD video walls, all-in-one displays and the software to run them.',
    groups: [
      { heading: 'MicroLED', links: ['Planar DirectLight Pro', 'Planar DirectLight Slim', 'Planar Komodo'] },
      { heading: 'Fine pitch LED', links: ['Leyard TVF', 'Leyard AT', 'Leyard VHC', 'Leyard M135'] },
      { heading: 'All-in-one', links: ['Leyard MGP Complete', 'Leyard UC Complete', 'Complete video walls'] },
      { heading: 'More', links: ['Leyard NEV', 'Leyard LN rental', 'Planar Clarity Matrix G3', 'Controllers & software', 'Infinity Cinema Wall'] },
    ],
    feature: { img: S + 'product-mgp-complete.webp', title: 'Leyard MGP Complete', caption: '108″ to 217″ all-in-one walls' },
  },
  {
    label: 'Case Studies',
    blurb: 'Walls we have lit in the Kingdom, the Gulf and around the world.',
    groups: [
      { heading: 'By space', links: ['Conference', 'Control rooms', 'Broadcast', 'Commercial', 'Transportation'] },
      { heading: '', links: ['Museum', 'DOOH', 'Sports venues', 'Rental & staging'] },
      { heading: 'By region', links: ['Saudi Arabia', 'Gulf', 'Worldwide'] },
    ],
    feature: { img: P + 'riyadh-museum-lobby.jpg', title: 'Riyadh Museum Lobby', caption: 'LN2.9, 155 sqm' },
  },
  {
    label: 'Solutions',
    blurb: 'How our displays are specified for each kind of space.',
    groups: [
      { heading: 'Public', links: ['Museum', 'School', 'Transportation', 'Sports & entertainment'] },
      { heading: 'Business', links: ['Workplace', 'Control rooms', 'Broadcast', 'Retail'] },
      { heading: 'Other', links: ['Events', 'Digital signage', 'DCI home cinema'] },
    ],
    feature: { img: P + 'riyadh-conference-room.jpg', title: 'Workplace', caption: 'High-end conference room, Riyadh' },
  },
  {
    label: 'Support',
    blurb: 'Local sales and service teams in Saudi Arabia, plus downloads for every series.',
    groups: [
      { heading: 'Service', links: ['Warranty policy', 'EverCare lifetime warranty', 'FAQ'] },
      { heading: 'Download', links: ['Brochures', 'Specifications', 'Videos'] },
    ],
    feature: { img: P + 'integrate-me-2024-meeting.jpg', title: 'Talk to the Riyadh team', caption: 'sales@leyardme.sa' },
  },
  {
    label: 'About Us',
    blurb: 'Leyard Middle East is a joint venture of Saudi Engineer Holding Group and Leyard.',
    groups: [{ heading: 'Company', links: ['About Leyard Middle East', 'Joint venture', 'Leyard Green', 'Careers', 'Contact us'] }],
    feature: { img: P + 'jv-ceremony.jpg', title: 'The joint venture', caption: 'Signed 2024' },
  },
  {
    label: 'Press',
    blurb: 'News, exhibitions and project stories.',
    groups: [{ heading: 'Press', links: ['News', 'Exhibitions', 'Media kit'] }],
    feature: { img: P + 'sls-expo-2024.jpg', title: 'SLS Expo 2024', caption: 'Riyadh' },
  },
]

export type Slide = {
  img: string
  title: string
  place: string
  year: string
  spec: string
  line: string
  pos?: string
  kicker?: string
  specLabel?: string
  cta?: { label: string; href: string }
}

// Hero: regional landmark projects (as listed on leyardhk.com).
export const slides: Slide[] = [
  {
    img: S + 'saudi-new.jpg',
    title: 'Riyadh',
    place: 'Riyadh, Saudi Arabia',
    year: '',
    spec: 'Um Al Hamam Al Gharbi, Riyadh 12329',
    specLabel: 'Office',
    kicker: 'Our home base',
    line: 'Our local sales and service teams are based in Riyadh, close to the projects they support.',
    pos: '50% 62%',
    cta: { label: 'Contact the Riyadh team →', href: '#contact' },
  },
  {
    img: P + 'riyadh-museum-lobby.jpg',
    title: 'Riyadh Museum Lobby',
    place: 'Riyadh, Saudi Arabia',
    year: '2025',
    spec: 'LN2.9 · 155 sqm',
    line: 'A lobby-length LED wall that greets every visitor with the museum’s collection in motion.',
    pos: '50% 50%',
  },
  {
    img: P + 'leap-2025.jpg',
    title: 'LEAP 2025',
    place: 'Riyadh, Saudi Arabia',
    year: '2025',
    spec: 'P2.6 rental LED',
    line: 'Rental LED built into the exhibition architecture at one of the region’s largest tech events.',
    pos: '50% 40%',
  },
  {
    img: P + 'bahrain-outdoor.jpg',
    title: 'Roadside LED, Bahrain',
    place: 'Bahrain',
    year: '',
    spec: 'LA06S · P6.67 · 210 sqm',
    line: 'Outdoor advertising LED made for full Gulf sun, readable from the highway.',
    pos: '70% 50%',
  },
  {
    img: P + 'adnoc-conference.jpg',
    title: 'Abu Dhabi National Oil Company',
    place: 'Abu Dhabi, UAE',
    year: '2017',
    spec: 'Conference LED wall',
    line: 'A boardroom-scale LED wall for ADNOC’s main conference space.',
    pos: '40% 50%',
  },
]

export type Stat = { value: string; label: string; note?: string }

// Group figures as stated on leyardhk.com. Some conflict across that site; all marked to confirm.
export const stats: Stat[] = [
  { value: '1995', label: 'Leyard founded' },
  { value: '2012', label: 'Listed on the Shenzhen Stock Exchange (300296)' },
  { value: '5000+', label: 'Employees worldwide', note: 'to confirm' },
  { value: '2000+', label: 'Patents', note: 'to confirm' },
  { value: '4000+', label: 'Business partners', note: 'to confirm' },
]

export type Product = { name: string; family: string; spec: string; img: string; cat: string }

export const productCats = ['All', 'MicroLED', 'Fine pitch', 'All-in-one', 'Large venue', 'LCD', 'Software', 'Cinema'] as const

export const products: Product[] = [
  { name: 'MGP Complete', family: 'Leyard', spec: '108″, 136″, 163″ and 217″ all-in-one walls', img: S + 'product-mgp-complete.webp', cat: 'All-in-one' },
  { name: 'DirectLight Pro', family: 'Planar', spec: 'MicroLED · 0.9 to 1.8 mm', img: S + 'Planar-DirectLight-Pro-Series.webp', cat: 'MicroLED' },
  { name: 'DirectLight Slim', family: 'Planar', spec: 'MicroLED · 0.9 to 1.8 mm', img: S + 'product-directlight-slim.webp', cat: 'MicroLED' },
  { name: 'TVF Series', family: 'Leyard', spec: 'Fine pitch · 0.9 to 1.8 mm · front access', img: S + 'product-tvf.webp', cat: 'Fine pitch' },
  { name: 'M135', family: 'Leyard', spec: 'All-in-one 135″ Full HD', img: S + 'product-m135.webp', cat: 'All-in-one' },
  { name: 'AT Series', family: 'Leyard', spec: 'Fine pitch · 29.5 mm deep', img: S + 'product-at.webp', cat: 'Fine pitch' },
  { name: 'UC Complete', family: 'Leyard', spec: '21:9 and 32:9 for Microsoft Teams Rooms', img: S + 'product-uc-complete.webp', cat: 'All-in-one' },
  { name: 'VHC Series', family: 'Leyard', spec: 'Entry fine pitch · 1.2 to 2.5 mm', img: S + 'product-vhc.webp', cat: 'Fine pitch' },
  { name: 'NEV Series', family: 'Leyard', spec: 'Standard pitch for large venues', img: S + 'product-nev.png', cat: 'Large venue' },
  { name: 'Clarity Matrix G3', family: 'Planar', spec: 'Ultra-narrow bezel LCD video wall', img: S + 'clarity-matrix-g3-414x276-1-2.webp', cat: 'LCD' },
  { name: 'Complete video walls', family: 'Leyard', spec: 'Pre-configured kits, one order', img: S + 'complete-wall-solution.webp', cat: 'All-in-one' },
  { name: 'Large format LCD', family: 'Planar', spec: '21by9, UltraRes, Simplicity', img: S + 'Large-Format-LCD-Displays.webp', cat: 'LCD' },
  { name: 'Collaboration & touch', family: 'Planar', spec: 'Interactive displays for meeting rooms', img: S + 'Collaboration-Touch-Displays.webp', cat: 'LCD' },
  { name: 'Controllers & software', family: 'Leyard', spec: 'Video wall processing and wall management', img: S + 'Video-Wall-Controllers-Wall-Management-Software.webp', cat: 'Software' },
  { name: 'Infinity Cinema Wall', family: 'Leyard', spec: 'DCI home cinema', img: S + 'Infinity-Cinema-Wall.webp', cat: 'Cinema' },
]

export type Case = { title: string; place: string; year?: string; cat: string; img: string; region: 'me' | 'world' }

export const caseCats = ['All', 'Conference', 'Control rooms', 'Commercial', 'Transportation', 'Museum', 'DOOH', 'Sports venues', 'Rental & staging'] as const

export const cases: Case[] = [
  { title: 'Sitco', place: 'Saudi Arabia', year: '2018', cat: 'Conference', img: P + 'sitco-saudi.jpg', region: 'me' },
  { title: 'Xiaopeng Showroom', place: 'Dubai, UAE', cat: 'Commercial', img: P + 'dubai-xpeng-showroom.jpg', region: 'me' },
  { title: 'Dubai International Airport', place: 'Dubai, UAE', cat: 'Transportation', img: P + 'dubai-airport.jpg', region: 'me' },
  { title: 'Hangzhou E-Sports Centre', place: 'Hangzhou, China', cat: 'Sports venues', img: P + 'hangzhou-esports.jpg', region: 'world' },
  { title: 'Kaspii Bank Control Room', place: 'Russia', year: '2022', cat: 'Control rooms', img: P + 'control-room-russia.jpg', region: 'world' },
  { title: 'Hong Kong Peak Tram', place: 'Hong Kong', cat: 'Transportation', img: P + 'hk-peak-tram.jpg', region: 'world' },
  { title: 'BMW iSpace', place: 'Hong Kong', cat: 'Commercial', img: P + 'bmw-ispace-hk.jpg', region: 'world' },
  { title: '2022 Beijing Winter Olympics', place: 'Beijing, China', year: '2022', cat: 'Sports venues', img: S + 'Beijing-2022-Winter-Olympics.webp', region: 'world' },
  { title: 'Riyadh Museum Lobby', place: 'Riyadh, Saudi Arabia', year: '2025', cat: 'Museum', img: P + 'riyadh-museum-lobby.jpg', region: 'me' },
  { title: 'LA06S Advertising LED', place: 'Bahrain', cat: 'DOOH', img: P + 'bahrain-outdoor.jpg', region: 'me' },
  { title: 'Sberbank Main Office', place: 'Russia', year: '2023', cat: 'Commercial', img: P + 'corporate-lobby-moscow.jpg', region: 'world' },
  { title: 'Metro Station', place: 'Australia', cat: 'Transportation', img: P + 'australia-metro.jpg', region: 'world' },
  { title: 'P2.6 Rental LED at LEAP 2025', place: 'Riyadh, Saudi Arabia', year: '2025', cat: 'Rental & staging', img: P + 'leap-2025.jpg', region: 'me' },
  { title: '25 Years of Hits Tour', place: 'United Kingdom', cat: 'Rental & staging', img: P + 'uk-tour-stage.jpg', region: 'world' },
  { title: 'Abu Dhabi National Oil Company', place: 'Abu Dhabi, UAE', year: '2017', cat: 'Conference', img: P + 'adnoc-conference.jpg', region: 'me' },
  { title: 'Queensland University of Technology', place: 'Brisbane, Australia', cat: 'Conference', img: P + 'qut-brisbane.jpg', region: 'world' },
]

export type News = { date: string; title: string; img: string; dek?: string }

// Headlines and dates as published on leyardhk.com.
export const news: News[] = [
  {
    date: '2024.02.01',
    title: 'Leyard Group and Saudi Engineer Holding Group establish joint venture to advance LED production in the Middle East',
    img: P + 'jv-ceremony.jpg',
    dek: 'The agreement signed in February 2024 that set up Leyard Middle East.',
  },
  { date: '2024.05.22', title: 'Explore Leyard’s LED tech at Integrate Middle East 2024', img: P + 'integrate-me-2024.jpg' },
  { date: '2024.05.09', title: 'Leyard showcases latest LED display tech at SLS Expo 2024', img: P + 'sls-expo-2024.jpg' },
  { date: '2023.12.12', title: 'Leyard and Riyadh forge ahead to seize new cooperation opportunities', img: P + 'riyadh-cooperation-2023.jpg' },
]
