export type Lang = 'en' | 'ar'

// Hero copy. Arabic is a draft translation for the meeting, to be reviewed by a native writer.
export const heroCopy = {
  en: {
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
    steps: ['Drawing', 'Built', 'Lit'],
  },
  ar: {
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
  },
} satisfies Record<Lang, unknown>

export const nav = {
  en: ['Products', 'Markets', 'Projects', 'About', 'Support', 'Contact'],
  ar: ['المنتجات', 'القطاعات', 'المشاريع', 'من نحن', 'الدعم', 'تواصل معنا'],
}
export const navCta = { en: 'Talk to sales', ar: 'تحدّث مع المبيعات' }
