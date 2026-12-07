import type { ComponentType } from 'react'
import { lazy } from 'react'

export type Prototype = {
  slug: string
  title: string
  summary: string
  component: ComponentType
}

export const prototypes: Prototype[] = [
  {
    slug: 'example',
    title: 'Example',
    summary: 'Starter page. Copy this folder to begin a new prototype.',
    component: lazy(() => import('./example/Page')),
  },
  {
    slug: 'hero-assembly',
    title: 'Exploded to installed',
    summary: 'Hero only. A line drawing of one DirectLight Pro cabinet assembles on scroll, turns to light up, then pulls back to an installed wall.',
    component: lazy(() => import('./hero-assembly/Page')),
  },
  {
    slug: 'homepage-assembly-v2',
    title: 'Homepage v2: hero C (assembly)',
    summary: 'Full homepage. The exploded-cabinet hero, then every section redrawn in its language: line drawings, the red block, the scooped corner, real regional photos.',
    component: lazy(() => import('./homepage-assembly-v2/Page')),
  },
]
