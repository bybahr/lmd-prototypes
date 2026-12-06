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
    summary: 'An exploded drawing of one DirectLight Pro cabinet assembles on scroll, then pulls back to a lit wall in a venue.',
    component: lazy(() => import('./hero-assembly/Page')),
  },
]
