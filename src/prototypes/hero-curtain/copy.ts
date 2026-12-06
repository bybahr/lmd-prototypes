export type Lang = 'en' | 'ar'

type Caption = { name: string; spec: string }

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
    idle: { name: 'Four Leyard products', spec: 'Drawn first. Scroll to reveal each one.' },
    captions: {
      m135: { name: 'Leyard M135', spec: 'All-in-one 135″ LED wall · Full HD' },
      mgp: { name: 'Leyard MGP Complete', spec: 'All-in-one LED walls · 108″, 136″, 163″, 217″' },
      tvf: { name: 'Leyard TVF Series', spec: 'Fine-pitch LED cabinet · 0.9 to 1.8 mm · Front access' },
      clarity: { name: 'Planar Clarity Matrix G3', spec: 'LCD video wall · Ultra-narrow bezel' },
    } as Record<string, Caption>,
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
    idle: { name: 'أربعة منتجات من ليارد', spec: 'مرسومة أولاً. مرّر لرؤية كل منتج.' },
    captions: {
      m135: { name: 'Leyard M135', spec: 'شاشة LED متكاملة ١٣٥ بوصة · Full HD' },
      mgp: { name: 'Leyard MGP Complete', spec: 'جدران LED متكاملة · ١٠٨ و١٣٦ و١٦٣ و٢١٧ بوصة' },
      tvf: { name: 'Leyard TVF Series', spec: 'وحدة LED دقيقة · من 0.9 إلى 1.8 مم · صيانة أمامية' },
      clarity: { name: 'Planar Clarity Matrix G3', spec: 'جدار فيديو LCD · حواف رفيعة جداً' },
    } as Record<string, Caption>,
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
