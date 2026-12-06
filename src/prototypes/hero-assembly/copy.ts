export type Lang = 'en' | 'ar'

// Hero and header copy. Drafts for the client meeting; no invented stats.
export const COPY = {
  en: {
    nav: ['Products', 'Markets', 'Projects', 'About', 'Support', 'Contact'],
    sales: 'Talk to sales',
    langSwitch: 'عربي',
    stages: [
      {
        title: 'Engineered to the pixel.',
        body: 'Every wall we deliver starts as one cabinet. DirectLight Pro puts a MicroLED surface, from 0.9 to 1.8 mm pixel pitch, on a slim ribbed housing built to tile.',
      },
      {
        title: 'Made in the Kingdom.',
        body: 'With our own production facility in Saudi Arabia, we make LED video walls in the Kingdom for customers across the region.',
      },
      {
        title: 'Lit up for the region’s biggest stages.',
        body: 'Designed with you, installed and serviced by our local sales and service teams in Saudi Arabia.',
      },
    ],
    finalTitle: ['Lit up for', 'the region’s', 'biggest stages.'],
    product: {
      name: 'Planar DirectLight Pro',
      spec: 'MicroLED · 0.9–1.8 mm pixel pitch · 16:9 cabinets',
      shown: 'Shown: 8 × 8 cabinets, 4.8 × 2.7 m',
    },
    facts: [
      { k: 'Made in Saudi Arabia', v: 'Our own production facility' },
      { k: 'Leyard since 1995', v: 'A global LED display maker' },
      { k: 'Local sales & service', v: 'Teams in Saudi Arabia' },
      { k: 'EverCare™ warranty', v: 'Lifetime, on select series' },
      { k: '0.9–3.9 mm', v: 'Pixel pitch range' },
    ],
    marketsLabel: 'Where our walls work',
    markets: ['Government', 'Control rooms', 'Corporate', 'Sports & entertainment', 'Rental & staging'],
    allMarkets: 'All 16 markets',
    ctaPrimary: 'Plan your video wall',
    ctaSub: 'Talk to our sales team in Riyadh',
    ctaSecondary: 'Explore products',
    scroll: 'Scroll to assemble',
  },
  ar: {
    nav: ['المنتجات', 'القطاعات', 'المشاريع', 'من نحن', 'الدعم', 'تواصل معنا'],
    sales: 'تحدث مع المبيعات',
    langSwitch: 'EN',
    stages: [
      {
        title: 'هندسة حتى آخر بكسل.',
        body: 'كل شاشة نسلّمها تبدأ بوحدة واحدة. تجمع DirectLight Pro سطح MicroLED بدقة بكسل من 0.9 إلى 1.8 مم مع هيكل خلفي نحيف مضلّع مصمم للتركيب جنبًا إلى جنب.',
      },
      {
        title: 'صُنع في المملكة.',
        body: 'من خلال منشأة الإنتاج الخاصة بنا في المملكة العربية السعودية، نصنع شاشات LED الجدارية محليًا لعملائنا في أنحاء المنطقة.',
      },
      {
        title: 'نضيء أكبر المنصات في المنطقة.',
        body: 'نصمّمها معك، ويتولى فريق المبيعات والخدمة المحلي في المملكة تركيبها وصيانتها.',
      },
    ],
    finalTitle: ['نضيء', 'أكبر المنصات', 'في المنطقة.'],
    product: {
      name: 'Planar DirectLight Pro',
      spec: 'MicroLED · دقة بكسل 0.9–1.8 مم · وحدات 16:9',
      shown: 'المعروض: 8 × 8 وحدات، 4.8 × 2.7 م',
    },
    facts: [
      { k: 'صُنع في السعودية', v: 'منشأة إنتاج خاصة بنا' },
      { k: 'ليارد منذ 1995', v: 'شركة عالمية لشاشات LED' },
      { k: 'مبيعات وخدمة محلية', v: 'فرق داخل المملكة' },
      { k: 'ضمان EverCare™', v: 'مدى الحياة على سلاسل مختارة' },
      { k: '0.9–3.9 مم', v: 'نطاق دقة البكسل' },
    ],
    marketsLabel: 'أين تعمل شاشاتنا',
    markets: ['الجهات الحكومية', 'غرف التحكم', 'الشركات', 'الرياضة والترفيه', 'التأجير والفعاليات'],
    allMarkets: 'جميع القطاعات الـ16',
    ctaPrimary: 'خطّط لشاشتك الجدارية',
    ctaSub: 'تحدث مع فريق المبيعات في الرياض',
    ctaSecondary: 'استكشف المنتجات',
    scroll: 'مرّر للتجميع',
  },
} as const

export type Copy = (typeof COPY)[Lang]
