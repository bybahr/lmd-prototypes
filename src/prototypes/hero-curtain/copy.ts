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
    product: { name: 'Leyard TVF Series', spec: 'Fine-pitch LED cabinets · 0.9 to 1.8 mm · Stackable, front access' },
    stages: ['Every cabinet, drawn first.', 'Each cabinet turns on as the line passes.', 'One picture across every cabinet.'],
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
    product: { name: 'Leyard TVF Series', spec: 'وحدات LED دقيقة · من 0.9 إلى 1.8 مم · قابلة للتركيب فوق بعضها وصيانة أمامية' },
    stages: ['كل وحدة مرسومة أولاً.', 'كل وحدة تضيء حين يمرّ الخط.', 'صورة واحدة عبر جميع الوحدات.'],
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
