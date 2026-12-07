export type Lang = 'en' | 'ar'

// Hero copy. Arabic is a draft translation for the meeting, to be reviewed by a native writer.
export const heroCopy = {
  en: {
    stages: [
      {
        h: 'LED video walls, sized to your space.',
        s: 'We plan every wall cabinet by cabinet, to your exact width and height, before production starts.',
      },
      {
        h: 'Built in Saudi Arabia.',
        s: 'We make LED video walls in the Kingdom, so pricing stays steady and your wall arrives within weeks.',
      },
      {
        h: 'Installed and supported locally.',
        s: 'Our own teams install and calibrate your wall, and our sales and service teams in Saudi Arabia look after it.',
      },
    ],
    steps: ['Drawing', 'Built', 'Lit'],
  },
  ar: {
    stages: [
      {
        h: 'جدران عرض LED بمقاس مساحتك.',
        s: 'نخطط كل جدار وحدةً بوحدة، بالعرض والارتفاع المطلوبين تماماً، قبل بدء التصنيع.',
      },
      {
        h: 'صُنع في المملكة العربية السعودية.',
        s: 'نصنع جدران عرض LED داخل المملكة، فتبقى الأسعار مستقرة ويصلك الجدار خلال أسابيع.',
      },
      {
        h: 'تركيب ودعم محلي.',
        s: 'تتولى فرقنا تركيب جدارك ومعايرته، وترعاه فرق المبيعات والخدمة لدينا في المملكة العربية السعودية.',
      },
    ],
    steps: ['الرسم', 'التصنيع', 'الإضاءة'],
  },
} satisfies Record<Lang, unknown>

export const nav = {
  en: ['Products', 'Solutions', 'Projects', 'Design Your Wall', 'Services', 'About', 'Insights', 'Contact'],
  ar: ['المنتجات', 'الحلول', 'المشاريع', 'صمّم شاشتك', 'الخدمات', 'من نحن', 'رؤى', 'تواصل معنا'],
}
export const navCta = { en: 'Talk to sales', ar: 'تحدّث مع المبيعات' }
