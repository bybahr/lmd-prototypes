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
    slug: 'hero-drawn',
    title: 'Drawn, then lit',
    summary: 'A Leyard MGP Complete wall draws itself as a blueprint on scroll, then lights up cabinet by cabinet.',
    component: lazy(() => import('./hero-drawn/Page')),
  },
  {
    slug: 'homepage-drawn',
    title: 'Homepage: hero B (drawn)',
    summary: 'Full homepage on white under the "Drawn, then lit" hero: drawn planner, pinned industries, line-drawn services.',
    component: lazy(() => import('./homepage-drawn/Page')),
  },
]
