export type Lang = 'en' | 'ar'

const IMG = '/shared/leyardme'

// Hero copy. Arabic is a draft translation for the meeting, to be reviewed by a native writer.
export const heroCopy = {
  en: {
    eyebrow: 'Leyard MGP Complete · 217-inch LED wall',
    stages: [
      {
        h: 'Every wall starts as a drawing.',
        s: 'Sixty-four cabinets, 4.8 by 2.7 metres, planned to the millimetre before a single module is made.',
      },
      {
        h: 'Built in Saudi Arabia.',
        s: 'We make LED video walls in the Kingdom, so pricing stays steady and your wall arrives within weeks.',
      },
      {
        h: 'Then we switch it on.',
        s: 'Installed, calibrated and backed by our local sales and service teams in Saudi Arabia.',
      },
    ],
    primary: 'Plan your video wall',
    secondary: 'Explore products',
    steps: ['Drawn', 'Built', 'Lit'],
    scroll: 'Scroll to build the wall',
  },
  ar: {
    eyebrow: 'ليارد MGP Complete · جدار LED بقياس 217 بوصة',
    stages: [
      {
        h: 'كل جدار عرض يبدأ بمخطط.',
        s: 'أربع وستون وحدة، بعرض 4.8 متر وارتفاع 2.7 متر، مخططة بدقة المليمتر قبل تصنيع أي وحدة.',
      },
      {
        h: 'صُنع في المملكة العربية السعودية.',
        s: 'نصنع جدران عرض LED داخل المملكة، فتبقى الأسعار مستقرة ويصلك الجدار خلال أسابيع.',
      },
      {
        h: 'ثم نُضيئه.',
        s: 'تركيب ومعايرة، بدعم من فرق المبيعات والخدمة المحلية لدينا في المملكة العربية السعودية.',
      },
    ],
    primary: 'خطّط لجدار العرض',
    secondary: 'استكشف المنتجات',
    steps: ['الرسم', 'التصنيع', 'الإضاءة'],
    scroll: 'مرّر لبناء الجدار',
  },
} satisfies Record<Lang, unknown>

export const nav = {
  en: ['Products', 'Markets', 'Projects', 'About', 'Support', 'Contact'],
  ar: ['المنتجات', 'القطاعات', 'المشاريع', 'من نحن', 'الدعم', 'تواصل معنا'],
}
export const navCta = { en: 'Talk to sales', ar: 'تحدّث مع المبيعات' }

export const trust = [
  { k: 'Made in KSA', v: 'LED walls produced at our own facility in Saudi Arabia' },
  { k: 'Since 1995', v: 'Part of Leyard, a global LED display maker' },
  { k: 'Local teams', v: 'Sales and service on the ground in the Kingdom' },
  { k: 'EverCare™', v: 'Lifetime warranty on select series' },
  { k: '0.9 to 3.9 mm', v: 'Pixel pitch range, Full HD to 4K' },
]

export const products = [
  {
    name: 'LED Walls Made in Saudi Arabia',
    blurb: 'Fine and standard pitch walls produced in the Kingdom, with steady pricing and delivery in weeks.',
    img: `${IMG}/leyart-banner-for-led-display.webp`,
    tag: 'Made in KSA',
    dark: true,
  },
  {
    name: 'Complete Video Walls',
    blurb: 'All-in-one Complete™ video walls in set sizes, from 108" to 217", including Leyard MGP and UC Complete.',
    img: `${IMG}/complete-wall-solution.webp`,
  },
  {
    name: 'LED Video Walls',
    blurb: 'MicroLED, fine pitch and standard pitch, from DirectLight Pro to Leyard TVF and NEV.',
    img: `${IMG}/LED-Video-Walls.webp`,
  },
  {
    name: 'LCD Video Walls',
    blurb: 'Planar Clarity Matrix G3: mission-critical, ultra-narrow bezel displays.',
    img: `${IMG}/clarity-matrix-g3-414x276-1-2.webp`,
  },
  {
    name: 'Large Format LCD Displays',
    blurb: 'Planar 21by9, UltraRes and Simplicity displays for signage and meeting rooms.',
    img: `${IMG}/Large-Format-LCD-Displays.webp`,
  },
  {
    name: 'Collaboration & Touch Displays',
    blurb: 'Interactive displays for classrooms, huddle spaces and boardrooms.',
    img: `${IMG}/Collaboration-Touch-Displays.webp`,
  },
  {
    name: 'Video Wall Controllers & Software',
    blurb: 'Processing and wall management software to run every source on every screen.',
    img: `${IMG}/Video-Wall-Controllers-Wall-Management-Software.webp`,
  },
  {
    name: 'DCI Home Cinema',
    blurb: 'Infinity Cinema Wall: a cinema-grade LED screen for private theatres.',
    img: `${IMG}/Infinity-Cinema-Wall.webp`,
  },
]

// MGP Complete sizes. Sizes and 1080p are from the product image; cabinet grid and pitch
// are derived from them (600 x 337.5 mm cabinets). Confirm with the client before launch.
export const mgpSizes = [
  { size: '108″', grid: '4 × 4', dims: '2.4 × 1.35 m', pitch: 'P1.25' },
  { size: '136″', grid: '5 × 5', dims: '3.0 × 1.69 m', pitch: 'P1.56' },
  { size: '163″', grid: '6 × 6', dims: '3.6 × 2.03 m', pitch: 'P1.87' },
  { size: '217″', grid: '8 × 8', dims: '4.8 × 2.70 m', pitch: 'P2.5' },
]

export const markets = [
  { name: 'Government', img: `${IMG}/Government.jpg` },
  { name: 'Control Room', img: `${IMG}/Control-Room.jpg` },
  { name: 'Corporate', img: `${IMG}/Corporate.jpg` },
  { name: 'Broadcast', img: `${IMG}/Broadcast.jpg` },
  { name: 'Education', img: `${IMG}/Education.jpg` },
  { name: 'Digital Signage', img: `${IMG}/Digital-Signage.jpg` },
  { name: 'Hospitality', img: `${IMG}/Hospitality.jpg` },
  { name: 'Healthcare', img: `${IMG}/Healthcare.jpg` },
]

export const allMarkets = [
  'Broadcast',
  'Control Room',
  'Corporate',
  'Digital Signage',
  'Education',
  'Government',
  'Healthcare',
  'Hospitality',
  'House of Worship',
  'Museums',
  'Rental & Staging',
  'Residential',
  'Retail',
  'Sports & Entertainment',
  'Transportation',
  'Virtual Production',
]

export const projects = [
  {
    title: 'Museum lobby',
    place: 'Riyadh, Saudi Arabia',
    spec: 'Leyard LN2.9 · 155 m²',
    img: `${IMG}/leyyard.webp`,
    big: true,
  },
  {
    title: 'University',
    place: 'Riyadh, Saudi Arabia · 2025',
    spec: 'Fine-pitch LED',
    img: `${IMG}/Education.jpg`,
  },
  {
    title: 'LEAP 2025',
    place: 'Riyadh, Saudi Arabia',
    spec: 'P2.6 rental LED',
    img: `${IMG}/rental-and-staging-Luxury-Living.webp`,
  },
  {
    title: 'Outdoor advertising',
    place: 'Bahrain',
    spec: 'LA06S · P6.67 · 210 m²',
    img: `${IMG}/Digital-Signage.jpg`,
  },
  {
    title: 'Xpeng showroom',
    place: 'Dubai, UAE',
    spec: 'Showroom LED',
    img: `${IMG}/Corporate.jpg`,
  },
]

export const landmarks = [
  { name: 'Beijing 2008 Olympics', img: null },
  { name: 'Beijing 2022 Winter Olympics', img: `${IMG}/Beijing-2022-Winter-Olympics.webp` },
  { name: 'FIFA World Cup 2026 final, Estadio Azteca', img: null },
  { name: 'German Bundestag', img: null },
]

export const services = [
  { n: '01', t: 'Consultation & design', d: 'Site survey, viewing distance and pitch selection, structural and power drawings.' },
  { n: '02', t: 'Installation', d: 'Mounting, cabling, calibration and handover by our own teams in Saudi Arabia.' },
  { n: '03', t: 'Training', d: 'Hands-on training for operators and facility teams on the wall and its software.' },
  { n: '04', t: 'Warranty & service plans', d: 'EverCare™ Lifetime Warranty on select series, plus local service plans.' },
]

export const news = [
  { date: 'Feb 2024', tag: 'Company', t: 'Leyard and Engineer Holding Group form a Saudi joint venture for LED production' },
  { date: '2025', tag: 'Event', t: 'Rental LED on show at LEAP 2025, Riyadh' },
  { date: '2024', tag: 'Event', t: 'Leyard at Integrate Middle East 2024, Dubai' },
  { date: '2024', tag: 'Event', t: 'Leyard at SLS Expo Riyadh 2024' },
]
