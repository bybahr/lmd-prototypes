export type Lang = 'en' | 'ar'

// Facts come from docs/CLIENT-BRIEF.md only.
// Arabic is a first draft for the meeting; have a native copywriter review it.
export const copy = {
  en: {
    nav: ['Products', 'Markets', 'Projects', 'About', 'Support', 'Contact'],
    sales: 'Talk to sales',
    h1Small: 'Every wall starts as',
    h1Big: 'a drawing.',
    lede: 'We design, supply and install LED and LCD video walls across Saudi Arabia, from first sketch to switch-on.',
    cta: 'Plan your video wall',
    links: [
      ['LED video walls', '#products'],
      ['Control rooms', '#markets'],
      ['All products', '#products'],
    ],
    product: { name: 'Leyard M135', spec: 'All-in-one 135″ LED wall · Full HD 1920 × 1080' },
    stages: ['The drawing, traced from the product.', 'Built up tile by tile.', 'Supplied, installed and serviced in Saudi Arabia.'],
    view: 'View product',
    facts: [
      ['Made in KSA', 'Produced in the Kingdom'],
      ['Since 1995', 'Backed by the Leyard group'],
      ['Local teams', 'Sales and service in Saudi Arabia'],
      ['EverCare™', 'Lifetime warranty, select series'],
      ['0.9–3.9 mm', 'Pixel pitch range'],
    ],
  },
  ar: {
    nav: ['المنتجات', 'القطاعات', 'المشاريع', 'من نحن', 'الدعم', 'تواصل معنا'],
    sales: 'تحدّث مع المبيعات',
    h1Small: 'كل شاشة عرض تبدأ',
    h1Big: 'برسمة.',
    lede: 'نصمّم ونورّد ونركّب جدران الفيديو LED وLCD في جميع أنحاء المملكة، من الرسم الأول حتى التشغيل.',
    cta: 'خطّط لجدار الفيديو',
    links: [
      ['جدران فيديو LED', '#products'],
      ['غرف التحكّم', '#markets'],
      ['جميع المنتجات', '#products'],
    ],
    product: { name: 'Leyard M135', spec: 'شاشة LED متكاملة ١٣٥ بوصة · Full HD 1920 × 1080' },
    stages: ['الرسم، مأخوذ من المنتج نفسه.', 'يكتمل وحدةً بعد وحدة.', 'توريد وتركيب وخدمة داخل المملكة.'],
    view: 'عرض المنتج',
    facts: [
      ['صُنع في المملكة', 'جدران LED تُنتج داخل المملكة'],
      ['منذ ١٩٩٥', 'بدعم من مجموعة ليارد'],
      ['فرق محلية', 'مبيعات وخدمة في السعودية'],
      ['EverCare™', 'ضمان مدى الحياة لفئات مختارة'],
      ['من 0.9 إلى 3.9 مم', 'نطاق دقة البكسل'],
    ],
  },
}
