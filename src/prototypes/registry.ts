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
]
