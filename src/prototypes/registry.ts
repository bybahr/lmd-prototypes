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
    slug: 'hero-curtain',
    title: 'The Curtain',
    summary: 'A stepped red line rises on scroll: above it a sketch of the Leyard M135, below it the real, lit product.',
    component: lazy(() => import('./hero-curtain/Page')),
  },
  {
    slug: 'homepage-curtain-v2',
    title: 'Homepage v2: hero D (curtain)',
    summary: 'Full homepage under the Curtain hero: paper, LED modules and the stepped red line carried through every section.',
    component: lazy(() => import('./homepage-curtain-v2/Page')),
  },
]
