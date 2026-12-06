export type Lang = 'en' | 'ar'

// Arabic is a first draft for the meeting; have a native copywriter review it.
export const copy = {
  en: {
    nav: ['Products', 'Markets', 'Projects', 'About', 'Support', 'Contact'],
    sales: 'Talk to sales',
    eyebrow: 'Leyard Middle East · LED & display solutions',
    h1: ['Every wall starts', 'as a drawing.'],
    lede:
      'We design, supply and install LED video walls across Saudi Arabia, with our own production facility in the Kingdom and local sales and service teams behind every project.',
    cta: 'Plan your video wall',
    cta2: 'Explore products',
    steps: [
      { k: 'DWG 001', t: 'The drawing', s: 'A line drawing traced from the Leyard M135.' },
      { k: 'Build', t: 'The build', s: 'Scroll on: the drawing becomes the product.' },
      { k: 'Ready', t: 'The product', s: 'A 135″ all-in-one LED wall, lit and ready.' },
    ],
    above: 'Drawing',
    below: 'Product',
    scroll: 'Scroll to build it',
    tags: {
      name: 'Leyard M135',
      kind: 'All-in-one LED video wall',
      size: '135″ · 16:9',
      res: 'Full HD 1920 × 1080',
      stand: 'On a mobile stand',
      ksa: 'Supplied, installed and serviced in Saudi Arabia',
    },
  },
  ar: {
    nav: ['المنتجات', 'القطاعات', 'المشاريع', 'من نحن', 'الدعم', 'تواصل معنا'],
    sales: 'تحدّث مع المبيعات',
    eyebrow: 'ليارد الشرق الأوسط · حلول شاشات LED والعرض',
    h1: ['كل شاشة عرض', 'تبدأ برسمة.'],
    lede:
      'نصمّم ونورّد ونركّب جدران الفيديو LED في جميع أنحاء المملكة العربية السعودية، مع منشأة إنتاج خاصة بنا داخل المملكة وفرق مبيعات وخدمة محلية تدعم كل مشروع.',
    cta: 'خطّط لجدار الفيديو',
    cta2: 'استعرض المنتجات',
    steps: [
      { k: 'رسم ٠٠١', t: 'الرسم', s: 'رسم خطّي مأخوذ من شاشة ليارد M135.' },
      { k: 'التصنيع', t: 'التصنيع', s: 'تابع التمرير: الرسم يتحوّل إلى منتج.' },
      { k: 'جاهزة', t: 'المنتج', s: 'شاشة LED متكاملة بقياس ١٣٥ بوصة، مضاءة وجاهزة.' },
    ],
    above: 'الرسم',
    below: 'المنتج',
    scroll: 'مرّر للأسفل',
    tags: {
      name: 'Leyard M135',
      kind: 'جدار فيديو LED متكامل',
      size: '١٣٥ بوصة · 16:9',
      res: 'Full HD 1920 × 1080',
      stand: 'على حامل متنقّل',
      ksa: 'توريد وتركيب وخدمة داخل المملكة',
    },
  },
} as const
