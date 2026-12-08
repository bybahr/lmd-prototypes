// Content for the hk-catalog prototype.
// Every spec here comes from docs/research (leyardme.sa, leyardhk.com, planar.com).
// Where a source gives no number, the card says "to confirm" instead of inventing one.

export const SH = '/shared/leyardme'
export const HK = '/hk-catalog'

export type CategoryId =
  | 'professional'
  | 'commercial'
  | 'all-in-one'
  | 'rental'
  | 'dooh'
  | 'lcd'
  | 'cinema'

export const categories: { id: CategoryId; label: string; blurb: string }[] = [
  { id: 'professional', label: 'Professional', blurb: 'Fine-pitch and MicroLED walls for control rooms, boardrooms and studios.' },
  { id: 'commercial', label: 'Commercial', blurb: 'Entry-level LED and large-format displays for everyday spaces.' },
  { id: 'all-in-one', label: 'All-in-One', blurb: 'Complete™ walls that arrive as one kit: LED, processing, mounting.' },
  { id: 'rental', label: 'Rental', blurb: 'Portable indoor and outdoor LED for events, stages and expos.' },
  { id: 'dooh', label: 'DOOH', blurb: 'Fixed outdoor LED for advertising and public information.' },
  { id: 'lcd', label: 'LCD & Control', blurb: 'LCD video walls, touch displays, controllers and software.' },
  { id: 'cinema', label: 'Cinema', blurb: 'DCI cinema walls for private screening rooms.' },
]

export type Product = {
  id: string
  brand: 'Leyard' | 'Planar'
  name: string
  category: CategoryId
  line: string
  img: string
  /** pixel pitch range in mm, when a source states it */
  pitch?: [number, number]
  /** shown instead of a pitch range */
  specLabel?: string
  specValue?: string
  use: string
  env: 'Indoor' | 'Outdoor' | 'Indoor & outdoor'
  tag?: string
}

export const products: Product[] = [
  {
    id: 'directlight-pro', brand: 'Planar', name: 'DirectLight Pro', category: 'professional',
    line: 'MicroLED video wall, also sold as a Complete™ kit.',
    img: `${SH}/Planar-DirectLight-Pro-Series.webp`, pitch: [0.9, 1.8],
    use: 'Control rooms, boardrooms', env: 'Indoor', tag: 'MicroLED',
  },
  {
    id: 'directlight-slim', brand: 'Planar', name: 'DirectLight Slim', category: 'professional',
    line: 'The slim-profile member of the DirectLight family.',
    img: `${SH}/product-directlight-slim.webp`, pitch: [0.9, 1.8],
    use: 'Lobbies, corporate', env: 'Indoor', tag: 'MicroLED',
  },
  {
    id: 'tvf', brand: 'Leyard', name: 'TVF Series', category: 'professional',
    line: 'Stackable, front-access fine-pitch LED.',
    img: `${SH}/product-tvf.webp`, pitch: [0.9, 1.8],
    use: 'Broadcast, control rooms', env: 'Indoor',
  },
  {
    id: 'at', brand: 'Leyard', name: 'AT Series', category: 'professional',
    line: 'Fine-pitch LED only 29.5 mm deep.',
    img: `${SH}/product-at.webp`, specLabel: 'Depth', specValue: '29.5 mm',
    use: 'Corporate, retail', env: 'Indoor',
  },
  {
    id: 'nev', brand: 'Leyard', name: 'NEV Series', category: 'professional',
    line: 'Standard-pitch LED built for large venues.',
    img: `${SH}/product-nev.png`, pitch: [0.9, 1.8],
    use: 'Venues, auditoriums', env: 'Indoor',
  },
  {
    id: 'vhc', brand: 'Leyard', name: 'VHC Series', category: 'commercial',
    line: 'Entry-level LED wall on VHD modules.',
    img: `${SH}/product-vhc.webp`, pitch: [1.2, 2.5],
    use: 'Retail, education', env: 'Indoor',
  },
  {
    id: 'large-format', brand: 'Planar', name: 'Large Format LCD', category: 'commercial',
    line: '21by9, UltraRes and Simplicity displays.',
    img: `${SH}/Large-Format-LCD-Displays.webp`, specLabel: 'Ranges', specValue: '21by9 · UltraRes · Simplicity',
    use: 'Signage, meeting rooms', env: 'Indoor',
  },
  {
    id: 'touch', brand: 'Planar', name: 'Collaboration & Touch', category: 'commercial',
    line: 'Interactive displays for teams and classrooms.',
    img: `${SH}/Collaboration-Touch-Displays.webp`, specLabel: 'Sizes', specValue: 'To confirm',
    use: 'Meeting rooms, schools', env: 'Indoor',
  },
  {
    id: 'm135', brand: 'Leyard', name: 'M135', category: 'all-in-one',
    line: 'A 135" Full HD LED display in one box.',
    img: `${SH}/product-m135.webp`, specLabel: 'Size', specValue: '135" · Full HD',
    use: 'Boardrooms, lobbies', env: 'Indoor',
  },
  {
    id: 'mgp-complete', brand: 'Leyard', name: 'MGP Complete', category: 'all-in-one',
    line: 'Complete LED walls in four fixed sizes.',
    img: `${SH}/product-mgp-complete.webp`, specLabel: 'Sizes', specValue: '108" · 136" · 163" · 217"',
    use: 'Corporate, education', env: 'Indoor',
  },
  {
    id: 'uc-complete', brand: 'Leyard', name: 'UC Complete', category: 'all-in-one',
    line: 'Ultra-wide walls made for Microsoft Teams Rooms.',
    img: `${SH}/product-uc-complete.webp`, specLabel: 'Formats', specValue: '21:9 · 32:9',
    use: 'Video conferencing', env: 'Indoor',
  },
  {
    id: 'complete', brand: 'Leyard', name: 'Complete™ Video Walls', category: 'all-in-one',
    line: 'DirectLight Pro, TVF, MGP and UC as ready kits.',
    img: `${SH}/complete-wall-solution.webp`, specLabel: 'Families', specValue: '4 Complete™ families',
    use: 'Any room, fast install', env: 'Indoor',
  },
  {
    id: 'ln', brand: 'Leyard', name: 'LN Series', category: 'rental',
    line: 'Portable rental LED, indoor and outdoor.',
    img: `${HK}/products/ln.png`, specLabel: 'Seen in KSA', specValue: 'P2.6 at LEAP · LN2.9 in Riyadh',
    use: 'Events, stages, expos', env: 'Indoor & outdoor',
  },
  {
    id: 'la', brand: 'Leyard', name: 'LA Series', category: 'dooh',
    line: 'Fixed outdoor LED: LA04S, LA06S, LA10S.',
    img: `${HK}/products/la.png`, specLabel: 'Seen in Bahrain', specValue: 'LA06S · P6.67 · 210 m²',
    use: 'Roadside, retail advertising', env: 'Outdoor',
  },
  {
    id: 'clarity-matrix', brand: 'Planar', name: 'Clarity Matrix G3', category: 'lcd',
    line: 'Mission-critical, ultra-narrow bezel LCD video wall.',
    img: `${SH}/clarity-matrix-g3-414x276-1-2.webp`, specLabel: 'Bezel', specValue: 'Ultra-narrow LCD',
    use: 'Control rooms, government', env: 'Indoor',
  },
  {
    id: 'controllers', brand: 'Planar', name: 'Controllers & Software', category: 'lcd',
    line: 'Video wall processing and wall management.',
    img: `${SH}/Video-Wall-Controllers-Wall-Management-Software.webp`, specLabel: 'Includes', specValue: 'Processors · WallDirector',
    use: 'Every wall we install', env: 'Indoor',
  },
  {
    id: 'infinity', brand: 'Leyard', name: 'Infinity Cinema Wall', category: 'cinema',
    line: 'DCI home cinema on a MicroLED wall.',
    img: `${SH}/Infinity-Cinema-Wall.webp`, specLabel: 'Standard', specValue: 'DCI cinema',
    use: 'Private cinemas, villas', env: 'Indoor',
  },
]

export type Slide = {
  title: string
  place: string
  detail: string
  facts: [string, string][]
  img: string
  pos?: string
}

export const slides: Slide[] = [
  {
    title: 'Riyadh Museum Lobby',
    place: 'Riyadh, Saudi Arabia',
    detail: 'A full lobby wall of Leyard LN2.9 LED greets visitors at one of Riyadh’s leading museums.',
    facts: [['Product', 'LN Series, P2.9'], ['Size', '155 m²']],
    img: `${HK}/photos/riyadh-museum-lobby.jpg`,
  },
  {
    title: 'Hong Kong Peak Tram',
    place: 'Hong Kong',
    detail: 'Wall and ceiling LED turn the queue for the Peak Tram into an immersive walk.',
    facts: [['Type', 'Immersive'], ['Screens', 'Wall + ceiling']],
    img: `${HK}/photos/peak-tram.jpg`,
  },
  {
    title: 'The LED Sphere',
    place: 'Science and Technology Museum',
    detail: 'The world’s largest indoor transparent sphere LED display, 28.5 m across.',
    facts: [['Diameter', '28.5 m'], ['Type', 'Transparent LED']],
    img: `${HK}/photos/sphere-museum.jpg`,
  },
  {
    title: 'Beijing 2022 Winter Olympics',
    place: 'Beijing, China',
    detail: 'Leyard supplied a 7,000 m² LED floor, a 1,200 m² ice waterfall and a 700 m² ice cube.',
    facts: [['Floor screen', '7,000 m²'], ['Ice waterfall', '1,200 m²']],
    img: `${HK}/photos/beijing-2022.jpg`,
  },
]

export type Case = {
  title: string
  place: string
  industry: string
  img: string
  product?: string
  productTab?: CategoryId
  facts?: string
}

export const casesGulf: Case[] = [
  {
    title: 'Roadside advertising LED',
    place: 'Bahrain', industry: 'DOOH', img: `${HK}/photos/bahrain-la06s.jpg`,
    product: 'LA Series', productTab: 'dooh', facts: 'LA06S · P6.67 · 210 m²',
  },
  {
    title: 'Xpeng showroom',
    place: 'Dubai, UAE', industry: 'Retail', img: `${HK}/photos/xpeng-dubai.jpg`,
    facts: 'Curved LED feature wall',
  },
  {
    title: 'LEAP 2025',
    place: 'Riyadh, Saudi Arabia', industry: 'Events', img: `${HK}/photos/leap-2025.jpg`,
    product: 'Rental LED', productTab: 'rental', facts: 'P2.6 rental LED',
  },
  {
    title: 'Sitco boardroom',
    place: 'Saudi Arabia', industry: 'Conference', img: `${HK}/photos/sitco-saudi.jpg`,
    facts: '2018',
  },
]

export const casesWorld: Case[] = [
  { title: 'TF1 News Studio', place: 'Paris, France', industry: 'Broadcast', img: `${HK}/photos/tf1-paris.jpg`, facts: '2018' },
  { title: 'Control room', place: 'Moscow, Russia', industry: 'Control room', img: `${HK}/photos/kaspii-control-room.jpg` },
  { title: 'Hangzhou E-Sports Centre', place: 'Hangzhou, China', industry: 'Sports', img: `${HK}/photos/hangzhou-esports.jpg`, facts: '202 m² center-hung board' },
  { title: 'BMW iSpace', place: 'Hong Kong', industry: 'Retail', img: `${HK}/photos/bmw-ispace.jpg` },
]

export const solutions: { name: string; img: string }[] = [
  { name: 'Control Rooms', img: `${SH}/Control-Room.jpg` },
  { name: 'Broadcast', img: `${SH}/Broadcast.jpg` },
  { name: 'Workplace', img: `${SH}/Corporate.jpg` },
  { name: 'Events', img: `${HK}/photos/leap-2025.jpg` },
  { name: 'Museum', img: `${HK}/photos/riyadh-museum-lobby.jpg` },
  { name: 'Retail', img: `${HK}/photos/bmw-ispace.jpg` },
  { name: 'Digital Signage', img: `${SH}/Digital-Signage.jpg` },
  { name: 'School', img: `${SH}/Education.jpg` },
  { name: 'Sports & Entertainment', img: `${HK}/photos/hangzhou-esports.jpg` },
  { name: 'Transportation', img: `${HK}/photos/peak-tram.jpg` },
  { name: 'DCI Home Cinema', img: `${HK}/photos/dci-cinema.jpg` },
]

export const news = [
  {
    date: '2024.02.01',
    title: 'Leyard and Saudi Engineer Holding Group form a joint venture to make LED in the Kingdom',
    body: 'EHG holds 51% and Leyard Hong Kong 49%. Leyard Middle East produces LED displays and LED lighting, in support of Made in Saudi and Vision 2030.',
    img: `${HK}/photos/saudi-jv-signing.jpg`,
  },
  {
    date: '2026.07.08',
    title: 'Leyard powers the World Cup final',
    body: 'Estadio Azteca hosted the final on a 2,200+ m² Leyard audio-visual system.',
  },
  {
    date: '2026.06.26',
    title: 'Planar wins two Best of Show awards at InfoComm 2026',
    body: 'Planar Cobra and Planar 21by9, both from Leyard’s family brand, took the awards.',
  },
  {
    date: '2024.05.22',
    title: 'Leyard at Integrate Middle East 2024',
    body: 'Our latest LED display technology on show at Dubai World Trade Centre, 21–23 May.',
  },
]

export const markets = [
  'Broadcast', 'Control Room', 'Corporate', 'Digital Signage', 'Education', 'Government', 'Healthcare', 'Hospitality',
  'House of Worship', 'Museums', 'Rental & Staging', 'Residential', 'Retail', 'Sports & Entertainment', 'Transportation', 'Virtual Production',
]

export const caseIndustries = ['Conference', 'Control Rooms', 'Broadcast', 'Commercial', 'Transportation', 'Museum', 'DOOH', 'Sports Venues', 'Rental & Staging']
export const supportLinks = ['Warranty policy', 'EverCare™ lifetime warranty', 'Downloads', 'Brochures', 'Specifications', 'FAQ']
export const aboutLinks = ['About Leyard Middle East', 'Made in Saudi Arabia', 'Leyard Group', 'Careers', 'Contact us']
export const pressLinks = ['News', 'Events', 'VR showroom']
