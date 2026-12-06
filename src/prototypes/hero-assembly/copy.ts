export type Lang = 'en' | 'ar'

// Hero and header copy. Drafts for the client meeting; no invented stats.
export const COPY = {
  en: {
    nav: ['Products', 'Markets', 'Projects', 'About', 'Support', 'Contact'],
    sales: 'Talk to sales',
    langSwitch: 'عربي',
    stages: [
      {
        eyebrow: 'Planar DirectLight Pro · MicroLED',
        title: 'Engineered to the pixel.',
        body: 'Every wall we deliver starts as one cabinet. DirectLight Pro puts a MicroLED surface, from 0.9 to 1.8 mm pixel pitch, on a slim ribbed housing built to tile.',
      },
      {
        eyebrow: 'Leyard Middle East · Riyadh',
        title: 'Made in the Kingdom.',
        body: 'With our own production facility in Saudi Arabia, we make LED video walls in the Kingdom for customers across the region.',
      },
      {
        eyebrow: 'From one cabinet to a full wall',
        title: 'Lit up for the region’s biggest stages.',
        body: 'Designed with you, installed and serviced by our local sales and service teams in Saudi Arabia.',
      },
    ],
    ctaPrimary: 'Plan your video wall',
    ctaSecondary: 'Explore products',
    steps: ['Exploded', 'Assembled', 'Installed'],
    scroll: 'Scroll to assemble',
  },
  ar: {
    nav: ['المنتجات', 'القطاعات', 'المشاريع', 'من نحن', 'الدعم', 'تواصل معنا'],
    sales: 'تحدث مع المبيعات',
    langSwitch: 'EN',
    stages: [
      {
        eyebrow: 'Planar DirectLight Pro · MicroLED',
        title: 'هندسة حتى آخر بكسل.',
        body: 'كل شاشة نسلّمها تبدأ بوحدة واحدة. تجمع DirectLight Pro سطح MicroLED بدقة بكسل من 0.9 إلى 1.8 مم مع هيكل خلفي نحيف مضلّع مصمم للتركيب جنبًا إلى جنب.',
      },
      {
        eyebrow: 'ليارد الشرق الأوسط · الرياض',
        title: 'صُنع في المملكة.',
        body: 'من خلال منشأة الإنتاج الخاصة بنا في المملكة العربية السعودية، نصنع شاشات LED الجدارية محليًا لعملائنا في أنحاء المنطقة.',
      },
      {
        eyebrow: 'من وحدة واحدة إلى جدار كامل',
        title: 'نضيء أكبر المنصات في المنطقة.',
        body: 'نصمّمها معك، ويتولى فريق المبيعات والخدمة المحلي في المملكة تركيبها وصيانتها.',
      },
    ],
    ctaPrimary: 'خطّط لشاشتك الجدارية',
    ctaSecondary: 'استكشف المنتجات',
    steps: ['مفكّكة', 'مُجمّعة', 'مُركّبة'],
    scroll: 'مرّر للتجميع',
  },
} as const

export type Copy = (typeof COPY)[Lang]
