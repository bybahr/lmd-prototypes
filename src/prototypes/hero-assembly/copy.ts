// Hero and header copy. Drafts for the client meeting; no invented stats.
export const COPY = {
  en: {
    nav: ['Products', 'Markets', 'Projects', 'About', 'Support', 'Contact'],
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
    elevation: {
      title: 'One cabinet, rear elevation',
      note: '600 × 337.5 mm · 1 of the 64 in the wall shown',
    },
    ctaPrimary: 'Request a quote',
    ctaSecondary: 'Explore products',
    scroll: 'Scroll to assemble',
  },
} as const

export type Copy = (typeof COPY)['en']
