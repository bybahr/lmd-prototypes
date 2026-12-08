// All copy for the hk-refined prototype, in English and Arabic.
// Facts come from leyardme.sa and leyardhk.com (see docs/CLIENT-BRIEF.md).
// Arabic is a first-pass translation for the demo; have it reviewed by a native copywriter.

export type Lang = 'en' | 'ar'
export type L = { en: string; ar: string }

const P = '/hk-refined/photos/'
const S = '/shared/leyardme/'

export const ui = {
  sales: { en: 'Sales', ar: 'المبيعات' },
  afterSales: { en: 'After-sales service', ar: 'خدمة ما بعد البيع' },
  location: { en: 'Riyadh, Saudi Arabia', ar: 'الرياض، المملكة العربية السعودية' },
  contactSales: { en: 'Contact sales', ar: 'تواصل مع المبيعات' },
  search: { en: 'Search', ar: 'بحث' },
  menu: { en: 'Menu', ar: 'القائمة' },
  close: { en: 'Close', ar: 'إغلاق' },
  viewAll: { en: 'View all', ar: 'عرض الكل' },
  viewCase: { en: 'View case', ar: 'عرض المشروع' },
  readMore: { en: 'Read more', ar: 'اقرأ المزيد' },
  prev: { en: 'Previous', ar: 'السابق' },
  next: { en: 'Next', ar: 'التالي' },
  all: { en: 'All', ar: 'الكل' },
}

/* ---------- Navigation (HK order, LMD content) ---------- */

export type MegaColumn = { title: L; items: { label: string; note?: L }[] }

export const productsMenu: MegaColumn[] = [
  {
    title: { en: 'Made in Saudi Arabia', ar: 'صُنع في السعودية' },
    items: [
      { label: 'LED walls made in the Kingdom', note: { en: '0.9 to 3.9 mm', ar: '٠٫٩ إلى ٣٫٩ مم' } },
      { label: 'EverCare™ Lifetime Warranty', note: { en: 'Select series', ar: 'سلاسل مختارة' } },
    ],
  },
  {
    title: { en: 'MicroLED', ar: 'مايكرو LED' },
    items: [{ label: 'Planar DirectLight Pro' }, { label: 'Planar DirectLight Slim' }, { label: 'Planar Komodo' }],
  },
  {
    title: { en: 'Fine pitch LED', ar: 'LED بدقة عالية' },
    items: [{ label: 'Leyard TVF' }, { label: 'Leyard AT' }, { label: 'Leyard VHC' }, { label: 'Leyard NEV' }],
  },
  {
    title: { en: 'All-in-one', ar: 'الكل في واحد' },
    items: [{ label: 'Leyard M135' }, { label: 'Leyard MGP Complete' }, { label: 'Leyard UC Complete' }, { label: 'DirectLight Pro Complete' }],
  },
  {
    title: { en: 'Rental', ar: 'التأجير' },
    items: [{ label: 'Leyard LN Series', note: { en: 'Indoor and outdoor', ar: 'داخلي وخارجي' } }],
  },
  {
    title: { en: 'LCD and displays', ar: 'شاشات LCD' },
    items: [
      { label: 'Planar Clarity Matrix G3' },
      { label: 'Large format LCD' },
      { label: 'Collaboration & touch' },
    ],
  },
  {
    title: { en: 'Control and cinema', ar: 'التحكم والسينما' },
    items: [{ label: 'Video wall controllers & software' }, { label: 'Infinity Cinema Wall', note: { en: 'DCI home cinema', ar: 'سينما منزلية DCI' } }],
  },
]

export const solutionsMenu: { label: L; img?: string }[] = [
  { label: { en: 'Control rooms', ar: 'غرف التحكم' }, img: P + 'control-kaspii.jpg' },
  { label: { en: 'Workplace', ar: 'بيئات العمل' }, img: P + 'riyadh-conference-room.jpg' },
  { label: { en: 'Events', ar: 'الفعاليات' }, img: P + 'leap-2025.jpg' },
  { label: { en: 'Museum', ar: 'المتاحف' } },
  { label: { en: 'Retail', ar: 'التجزئة' } },
  { label: { en: 'Broadcast', ar: 'البث' } },
  { label: { en: 'Digital signage', ar: 'اللافتات الرقمية' } },
  { label: { en: 'School', ar: 'التعليم' } },
  { label: { en: 'Sports & entertainment', ar: 'الرياضة والترفيه' } },
  { label: { en: 'Transportation', ar: 'النقل' } },
  { label: { en: 'DCI home cinema', ar: 'السينما المنزلية DCI' } },
]

export const caseCategories: L[] = [
  { en: 'Conference', ar: 'المؤتمرات' },
  { en: 'Control rooms', ar: 'غرف التحكم' },
  { en: 'Broadcast', ar: 'البث' },
  { en: 'Commercial', ar: 'تجاري' },
  { en: 'Transportation', ar: 'النقل' },
  { en: 'Museum', ar: 'المتاحف' },
  { en: 'DOOH', ar: 'إعلانات خارجية' },
  { en: 'Sports venues', ar: 'الملاعب' },
  { en: 'Rental & staging', ar: 'التأجير والمسارح' },
]

export const nav = [
  { key: 'products', label: { en: 'Products', ar: 'المنتجات' }, mega: 'products' as const },
  { key: 'cases', label: { en: 'Case studies', ar: 'دراسات الحالة' }, mega: 'cases' as const },
  { key: 'solutions', label: { en: 'Solutions', ar: 'الحلول' }, mega: 'solutions' as const },
  { key: 'support', label: { en: 'Support', ar: 'الدعم' } },
  { key: 'about', label: { en: 'About us', ar: 'من نحن' } },
  { key: 'press', label: { en: 'Press', ar: 'الأخبار' } },
]

/* ---------- Hero: landmark projects, regional first ---------- */

export type Slide = { img: string; place: L; title: L; spec: L; pos?: string; kicker?: L; href?: string }

export const slides: Slide[] = [
  {
    img: '/shared/leyardme/saudi-new.jpg',
    kicker: { en: 'Our home', ar: 'موطننا' },
    place: { en: 'Riyadh, Saudi Arabia', ar: 'الرياض، المملكة العربية السعودية' },
    title: { en: 'Leyard Middle East', ar: 'ليارد الشرق الأوسط' },
    spec: { en: 'Local sales and service', ar: 'مبيعات وخدمة محلية' },
    pos: '50% 55%',
    href: '#contact',
  },
  {
    img: P + 'riyadh-museum-lobby.jpg',
    place: { en: 'Riyadh, Saudi Arabia', ar: 'الرياض، السعودية' },
    title: { en: 'Riyadh Museum Lobby', ar: 'ردهة متحف في الرياض' },
    spec: { en: 'Leyard LN2.9 · 155 sqm', ar: 'Leyard LN2.9 · ١٥٥ م²' },
    pos: '50% 40%',
  },
  {
    img: P + 'leap-2025.jpg',
    place: { en: 'LEAP 2025, Riyadh', ar: 'ليب ٢٠٢٥، الرياض' },
    title: { en: 'Rental LED at LEAP 2025', ar: 'شاشات LED مؤجرة في ليب ٢٠٢٥' },
    spec: { en: 'P2.6 rental LED', ar: 'شاشة تأجير P2.6' },
    pos: '50% 35%',
  },
  {
    img: P + 'riyadh-university.jpg',
    place: { en: 'Riyadh, Saudi Arabia · 2025', ar: 'الرياض، السعودية · ٢٠٢٥' },
    title: { en: 'A university in Riyadh', ar: 'جامعة في الرياض' },
    spec: { en: 'LED video wall', ar: 'جدار فيديو LED' },
    pos: '50% 45%',
  },
  {
    img: P + 'bahrain-outdoor.jpg',
    place: { en: 'Bahrain', ar: 'البحرين' },
    title: { en: 'Outdoor advertising LED', ar: 'شاشات إعلانية خارجية' },
    spec: { en: 'Leyard LA06S · P6.67 · 210 sqm', ar: 'Leyard LA06S · P6.67 · ٢١٠ م²' },
    pos: '65% 50%',
  },
  {
    img: P + 'sports-worldcup-2.jpg',
    place: { en: 'Mexico City · FIFA World Cup 2026', ar: 'مكسيكو سيتي · كأس العالم ٢٠٢٦' },
    title: { en: 'Estadio Azteca', ar: 'ملعب أزتيكا' },
    spec: { en: '2,200+ sqm of LED', ar: 'أكثر من ٢٢٠٠ م² من شاشات LED' },
    pos: '50% 60%',
  },
  {
    img: P + 'beijing-2022.jpg',
    place: { en: 'Beijing, China', ar: 'بكين، الصين' },
    title: { en: 'Beijing 2022 Winter Olympics', ar: 'أولمبياد بكين الشتوي ٢٠٢٢' },
    spec: { en: '7,000 sqm LED floor', ar: 'أرضية LED بمساحة ٧٠٠٠ م²' },
  },
]

/* ---------- Intro ---------- */

export const intro = {
  kicker: { en: 'Leyard Middle East', ar: 'ليارد الشرق الأوسط' },
  title: {
    en: 'Making the world more visual.',
    ar: 'نجعل العالم أكثر وضوحاً.',
  },
  body: [
    {
      en: 'Leyard Middle East is the regional arm of Leyard Optoelectronics, a global leader in the design, manufacturing, distribution and servicing of digital displays, video walls and visualization solutions.',
      ar: 'ليارد الشرق الأوسط هي الذراع الإقليمية لشركة ليارد للإلكترونيات البصرية، الرائدة عالمياً في تصميم وتصنيع وتوزيع وصيانة الشاشات الرقمية وجدران الفيديو وحلول العرض المرئي.',
    },
    {
      en: 'With our own production facility in Saudi Arabia, we make LED video walls in the Kingdom for customers across the region. Every project is backed by our local sales and service teams.',
      ar: 'بفضل منشأة الإنتاج الخاصة بنا في المملكة العربية السعودية، نصنع جدران فيديو LED داخل المملكة لعملائنا في أنحاء المنطقة. ويدعم كل مشروع فريق مبيعات وخدمة محلي.',
    },
  ],
  stats: [
    { value: '1995', label: { en: 'Leyard founded', ar: 'تأسيس ليارد' } },
    { value: '2012', label: { en: 'Listed in Shenzhen (300296)', ar: 'الإدراج في بورصة شنتشن (300296)' } },
    { value: '5000+', label: { en: 'Employees worldwide', ar: 'موظف حول العالم' } },
    { value: '4000+', label: { en: 'Business partners', ar: 'شريك أعمال' } },
    { value: '30+', label: { en: 'Years of display experience', ar: 'عاماً من الخبرة في الشاشات' } },
  ],
  statsNote: {
    en: 'Group figures as published on leyardhk.com. To confirm with the client before launch.',
    ar: 'أرقام المجموعة كما وردت في leyardhk.com. يجب تأكيدها مع العميل قبل الإطلاق.',
  },
}

export const madeInSaudi = {
  title: { en: 'Made in Saudi Arabia', ar: 'صُنع في السعودية' },
  lead: {
    en: 'By producing in the Kingdom, Leyard Middle East can keep pricing steady and deliver within weeks.',
    ar: 'بالإنتاج داخل المملكة، تحافظ ليارد الشرق الأوسط على استقرار الأسعار وتسلّم خلال أسابيع.',
  },
  facts: [
    {
      k: { en: 'Joint venture', ar: 'مشروع مشترك' },
      v: {
        en: 'Engineer Holding Group 51%, Leyard Hong Kong 49%. Established February 2024.',
        ar: 'مجموعة المهندس القابضة ٥١٪، ليارد هونغ كونغ ٤٩٪. تأسس في فبراير ٢٠٢٤.',
      },
    },
    { k: { en: 'Production', ar: 'الإنتاج' }, v: { en: 'LED displays and LED lighting', ar: 'شاشات LED وإضاءة LED' } },
    { k: { en: 'Range', ar: 'المدى' }, v: { en: '0.9 to 3.9 mm pixel pitch, Full HD to 4K', ar: 'دقة بكسل من ٠٫٩ إلى ٣٫٩ مم، من Full HD إلى 4K' } },
    { k: { en: 'Warranty', ar: 'الضمان' }, v: { en: 'EverCare™ Lifetime Warranty on select series', ar: 'ضمان EverCare™ مدى الحياة لسلاسل مختارة' } },
  ],
  cta: { en: 'Explore our Saudi-made LED walls', ar: 'استعرض شاشاتنا المصنوعة في السعودية' },
  caption: {
    en: 'Signing of the Leyard and Engineer Holding Group joint venture.',
    ar: 'توقيع المشروع المشترك بين ليارد ومجموعة المهندس القابضة.',
  },
}

/* ---------- Product milestone ---------- */

export const milestone = {
  kicker: { en: 'Product milestone', ar: 'إنجاز المنتج' },
  title: { en: 'Planar DirectLight Pro', ar: 'Planar DirectLight Pro' },
  sub: { en: 'MicroLED video wall', ar: 'جدار فيديو مايكرو LED' },
  body: {
    en: 'Leyard was the first MicroLED mass-producer in the industry. DirectLight Pro brings that technology to boardrooms, control rooms and lobbies, also available as an all-in-one Complete™ kit.',
    ar: 'كانت ليارد أول شركة تنتج تقنية مايكرو LED على نطاق واسع. ويقدّم DirectLight Pro هذه التقنية لقاعات الاجتماعات وغرف التحكم والردهات، ويتوفر أيضاً كحزمة Complete™ متكاملة.',
  },
  specs: [
    { k: { en: 'Technology', ar: 'التقنية' }, v: { en: 'MicroLED', ar: 'مايكرو LED' } },
    { k: { en: 'Pixel pitch', ar: 'دقة البكسل' }, v: { en: '0.9, 1.2, 1.5, 1.8 mm', ar: '٠٫٩، ١٫٢، ١٫٥، ١٫٨ مم' } },
    { k: { en: 'Also as', ar: 'متوفر أيضاً' }, v: { en: 'DirectLight Pro Complete™', ar: 'DirectLight Pro Complete™' } },
  ],
  cta: { en: 'View the series', ar: 'استعرض السلسلة' },
  cta2: { en: 'Request a quote', ar: 'اطلب عرض سعر' },
}

/* ---------- Cases ---------- */

export type Case = { img: string; title: L; place: L; cat: number; year?: string; regional?: boolean }

// cat indexes caseCategories
export const cases: Case[] = [
  { img: P + 'riyadh-museum-lobby.jpg', title: { en: 'Riyadh Museum Lobby', ar: 'ردهة متحف في الرياض' }, place: { en: 'Riyadh, KSA', ar: 'الرياض' }, cat: 5, year: '2025', regional: true },
  { img: P + 'sitco-saudi.jpg', title: { en: 'Sitco in Saudi Arabia', ar: 'سيتكو في السعودية' }, place: { en: 'Saudi Arabia', ar: 'السعودية' }, cat: 0, year: '2018', regional: true },
  { img: P + 'adnoc-conference.jpg', title: { en: 'Abu Dhabi National Oil Company', ar: 'شركة بترول أبوظبي الوطنية' }, place: { en: 'Abu Dhabi, UAE', ar: 'أبوظبي' }, cat: 0, year: '2017', regional: true },
  { img: P + 'bahrain-outdoor.jpg', title: { en: 'LA06S advertising LED in Bahrain', ar: 'شاشات LA06S الإعلانية في البحرين' }, place: { en: 'Bahrain', ar: 'البحرين' }, cat: 6, regional: true },
  { img: P + 'dubai-xpeng-showroom.jpg', title: { en: 'Xpeng showroom in Dubai', ar: 'صالة عرض إكس بنغ في دبي' }, place: { en: 'Dubai, UAE', ar: 'دبي' }, cat: 3, regional: true },
  { img: P + 'dubai-airport.jpg', title: { en: 'Dubai International Airport', ar: 'مطار دبي الدولي' }, place: { en: 'Dubai, UAE', ar: 'دبي' }, cat: 4, regional: true },
  { img: P + 'leap-2025.jpg', title: { en: 'P2.6 rental LED at LEAP 2025', ar: 'شاشات P2.6 في ليب ٢٠٢٥' }, place: { en: 'Riyadh, KSA', ar: 'الرياض' }, cat: 8, year: '2025', regional: true },
  { img: P + 'riyadh-university.jpg', title: { en: 'Leyard shines at a university in Riyadh', ar: 'ليارد في جامعة بالرياض' }, place: { en: 'Riyadh, KSA', ar: 'الرياض' }, cat: 0, year: '2025', regional: true },
  { img: P + 'riyadh-conference-room.jpg', title: { en: 'High-end conference room in Riyadh', ar: 'قاعة اجتماعات فاخرة في الرياض' }, place: { en: 'Riyadh, KSA', ar: 'الرياض' }, cat: 0, year: '2025', regional: true },
  { img: P + 'control-kaspii.jpg', title: { en: 'Bank control room', ar: 'غرفة تحكم مصرفية' }, place: { en: 'Leyard group project', ar: 'مشروع لمجموعة ليارد' }, cat: 1 },
  { img: P + 'broadcast-ntv.jpg', title: { en: 'News studio', ar: 'استوديو أخبار' }, place: { en: 'Leyard group project', ar: 'مشروع لمجموعة ليارد' }, cat: 2 },
  { img: P + 'beijing-2022.jpg', title: { en: 'Beijing 2022 Winter Olympics', ar: 'أولمبياد بكين الشتوي ٢٠٢٢' }, place: { en: 'Beijing, China', ar: 'بكين' }, cat: 7, year: '2022' },
  { img: P + 'sports-worldcup-2.jpg', title: { en: 'Estadio Azteca, FIFA World Cup 2026', ar: 'ملعب أزتيكا، كأس العالم ٢٠٢٦' }, place: { en: 'Mexico City', ar: 'مكسيكو سيتي' }, cat: 7, year: '2026' },
  { img: P + 'hk-peak-tram.jpg', title: { en: 'Immersive LED in the Hong Kong Peak Tram', ar: 'شاشات غامرة في قطار ذروة هونغ كونغ' }, place: { en: 'Hong Kong', ar: 'هونغ كونغ' }, cat: 4 },
  { img: P + 'hangzhou-esports.jpg', title: { en: 'Hangzhou E-Sports Centre', ar: 'مركز هانغتشو للرياضات الإلكترونية' }, place: { en: 'Hangzhou, China', ar: 'هانغتشو' }, cat: 7 },
  { img: P + 'corporate-lobby-moscow.jpg', title: { en: 'Sberbank main office', ar: 'المقر الرئيسي لسبيربنك' }, place: { en: 'Moscow', ar: 'موسكو' }, cat: 3, year: '2023' },
  { img: P + 'uk-tour-stage.jpg', title: { en: "Robbie Williams' 25 Years of Hits tour", ar: 'جولة روبي ويليامز' }, place: { en: 'United Kingdom', ar: 'المملكة المتحدة' }, cat: 8 },
  { img: P + 'australia-metro.jpg', title: { en: 'Metro station in Australia', ar: 'محطة مترو في أستراليا' }, place: { en: 'Australia', ar: 'أستراليا' }, cat: 4 },
]

export const featuredCases = {
  title: { en: 'Featured cases', ar: 'مشاريع مميزة' },
  items: [
    {
      img: P + 'riyadh-university.jpg',
      tag: { en: 'Education · 2025', ar: 'التعليم · ٢٠٢٥' },
      title: { en: 'Leyard shines at a university in Riyadh', ar: 'ليارد تتألق في جامعة بالرياض' },
    },
    {
      img: P + 'riyadh-conference-room.jpg',
      tag: { en: 'Conference · 2025', ar: 'المؤتمرات · ٢٠٢٥' },
      title: { en: 'A high-end conference room in Riyadh', ar: 'قاعة اجتماعات فاخرة في الرياض' },
    },
  ],
}

/* ---------- Main products (series grid, like HK's "Main Product") ---------- */

export type Product = { img: string; name: string; family: L; line: L; badge?: L }

export const products: Product[] = [
  { img: S + 'Planar-DirectLight-Pro-Series.webp', name: 'Planar DirectLight Pro', family: { en: 'MicroLED', ar: 'مايكرو LED' }, line: { en: '0.9 to 1.8 mm', ar: '٠٫٩ إلى ١٫٨ مم' } },
  { img: S + 'product-directlight-slim.webp', name: 'Planar DirectLight Slim', family: { en: 'MicroLED', ar: 'مايكرو LED' }, line: { en: '0.9 to 1.8 mm', ar: '٠٫٩ إلى ١٫٨ مم' } },
  { img: S + 'product-tvf.webp', name: 'Leyard TVF', family: { en: 'Fine pitch', ar: 'دقة عالية' }, line: { en: 'Stackable, front access', ar: 'قابل للتكديس، وصول أمامي' } },
  { img: S + 'product-at.webp', name: 'Leyard AT', family: { en: 'Fine pitch', ar: 'دقة عالية' }, line: { en: '29.5 mm deep', ar: 'بعمق ٢٩٫٥ مم' } },
  { img: S + 'product-m135.webp', name: 'Leyard M135', family: { en: 'All-in-one', ar: 'الكل في واحد' }, line: { en: '135" Full HD', ar: '١٣٥ بوصة Full HD' } },
  { img: S + 'product-mgp-complete.webp', name: 'Leyard MGP Complete', family: { en: 'All-in-one', ar: 'الكل في واحد' }, line: { en: '108" to 217"', ar: 'من ١٠٨ إلى ٢١٧ بوصة' } },
  { img: S + 'product-uc-complete.webp', name: 'Leyard UC Complete', family: { en: 'All-in-one', ar: 'الكل في واحد' }, line: { en: '21:9 and 32:9, for Teams Rooms', ar: '٢١:٩ و٣٢:٩ لغرف Teams' } },
  { img: S + 'product-vhc.webp', name: 'Leyard VHC', family: { en: 'Fine pitch', ar: 'دقة عالية' }, line: { en: '1.2 to 2.5 mm, entry level', ar: '١٫٢ إلى ٢٫٥ مم' } },
  { img: S + 'product-nev.png', name: 'Leyard NEV', family: { en: 'Standard pitch', ar: 'دقة قياسية' }, line: { en: 'For large venues', ar: 'للمساحات الكبيرة' } },
  { img: S + 'clarity-matrix-g3-414x276-1-2.webp', name: 'Planar Clarity Matrix G3', family: { en: 'LCD video wall', ar: 'جدار LCD' }, line: { en: 'Ultra-narrow bezel', ar: 'إطار فائق النحافة' } },
]

/* ---------- News ---------- */

export type News = { img: string; date: L; title: L; body?: L; pos?: string }

export const news: News[] = [
  {
    img: P + 'jv-ceremony.jpg',
    date: { en: '1 February 2024', ar: '١ فبراير ٢٠٢٤' },
    title: {
      en: 'Leyard Group and Saudi Engineer Holding Group establish a joint venture',
      ar: 'مجموعة ليارد ومجموعة المهندس القابضة السعودية تؤسسان مشروعاً مشتركاً',
    },
    body: {
      en: 'Leyard Middle East will produce LED displays and LED lighting in the Kingdom, supporting Made in Saudi and Vision 2030.',
      ar: 'ستنتج ليارد الشرق الأوسط شاشات وإضاءة LED في المملكة، دعماً لمبادرة صُنع في السعودية ورؤية ٢٠٣٠.',
    },
    pos: '50% 30%',
  },
  { img: P + 'leap-2025.jpg', date: { en: '2025', ar: '٢٠٢٥' }, title: { en: 'P2.6 rental LED lights up LEAP 2025 in Riyadh', ar: 'شاشات P2.6 تضيء ليب ٢٠٢٥ في الرياض' } },
  { img: P + 'integrate-me-2024.jpg', date: { en: '2024', ar: '٢٠٢٤' }, title: { en: 'Leyard at Integrate Middle East 2024, Dubai World Trade Centre', ar: 'ليارد في إنتغريت الشرق الأوسط ٢٠٢٤، مركز دبي التجاري العالمي' } },
  { img: P + 'sls-expo-2024.jpg', date: { en: '2024', ar: '٢٠٢٤' }, title: { en: 'Meet the team at SLS Expo 2024, Riyadh', ar: 'التقِ بالفريق في معرض SLS ٢٠٢٤، الرياض' } },
]

/* ---------- Footer ---------- */

export const contact = {
  address: {
    en: 'Um Al Hamam Al Gharbi, Abo Baker bin Shaikan Street, Riyadh 12329, Saudi Arabia',
    ar: 'أم الحمام الغربي، شارع أبو بكر بن شيكان، الرياض ١٢٣٢٩، المملكة العربية السعودية',
  },
  salesPhone: '+966 555 902 751',
  salesEmail: 'sales@leyardme.sa',
  supportEmail: 'support-emea@leyardgroup.com',
  supportPhone: '+49 7121 2614170',
}

export const sectionTitles = {
  products: { en: 'Main products', ar: 'المنتجات الرئيسية' },
  productsLead: {
    en: 'LED, MicroLED and LCD video walls, sold and serviced by our team in Riyadh.',
    ar: 'جدران فيديو LED ومايكرو LED وLCD، يبيعها ويخدمها فريقنا في الرياض.',
  },
  cases: { en: 'Classic cases', ar: 'مشاريع بارزة' },
  casesLead: {
    en: 'Projects across the Kingdom and the Gulf first, then landmark work from the Leyard group.',
    ar: 'مشاريع في المملكة والخليج أولاً، ثم أبرز أعمال مجموعة ليارد حول العالم.',
  },
  news: { en: 'Latest news', ar: 'آخر الأخبار' },
  help: { en: 'How can we help you?', ar: 'كيف يمكننا مساعدتك؟' },
  helpBody: {
    en: 'Talk to our sales team in Riyadh about a project, a quote or a showroom visit.',
    ar: 'تحدّث مع فريق المبيعات في الرياض بشأن مشروع أو عرض سعر أو زيارة لصالة العرض.',
  },
}

/* ---------- Persistent hero message: made in the Kingdom ---------- */

export const heroSaudi = {
  mark: { en: 'Made in Saudi Arabia', ar: 'صُنع في السعودية' },
  vision: { en: 'Supporting Vision 2030', ar: 'دعماً لرؤية ٢٠٣٠' },
  title: { en: 'Now made in the Kingdom of Saudi Arabia', ar: 'الآن نصنع في المملكة العربية السعودية' },
  body: {
    en: 'We make LED video walls in our own production facility in the Kingdom, backed by local sales and service teams. Steady pricing, delivery within weeks.',
    ar: 'نصنع جدران فيديو LED في منشأة الإنتاج الخاصة بنا داخل المملكة، بدعم من فرق مبيعات وخدمة محلية. أسعار مستقرة وتسليم خلال أسابيع.',
  },
  cta: { en: 'Contact sales', ar: 'تواصل مع المبيعات' },
  more: { en: 'About our Saudi production', ar: 'عن إنتاجنا في السعودية' },
  showing: { en: 'Project', ar: 'المشروع' },
}
