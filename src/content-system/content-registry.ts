import { lazy } from 'react'
import type { DecisionMetadataT, DocumentMetadataT } from './content-types'

export const docs: DocumentMetadataT[] = [
  {
    id: 'runtime-composition',
    title: 'Runtime Composition',
    description: 'How the host, shell, products, registry, and shared packages compose at runtime.',
    status: 'published',
    owner: 'Platform Architecture',
    order: 10,
    relatedDiagrams: ['runtime-composition']
  },
  {
    id: 'local-development',
    title: 'Local Development',
    description: 'Local development workflow and expectations for architecture contributors.',
    status: 'published',
    owner: 'Platform Architecture',
    order: 20,
    relatedDiagrams: ['local-development-flow']
  },
  {
    id: 'registry-and-promotion',
    title: 'Registry and Promotion',
    description: 'How registry updates move through environments.',
    status: 'published',
    owner: 'Platform Architecture',
    order: 30,
    relatedDiagrams: ['registry-promotion-flow']
  },
  {
    id: 'shared-dependencies',
    title: 'Shared Dependencies',
    description: 'Shared package and import map strategy.',
    status: 'published',
    owner: 'Platform Architecture',
    order: 40,
    relatedDiagrams: ['import-map-resolution']
  },
  {
    id: 'product-runtime-contract',
    title: 'Product Runtime Contract',
    description: 'Neutral contract every product uses to mount into the shell.',
    status: 'published',
    owner: 'Platform Architecture',
    order: 50,
    relatedDiagrams: ['product-mount-lifecycle']
  }
]

export const decisions: DecisionMetadataT[] = [
  {
    id: 'adr-001-neutral-entry-contract',
    title: 'Neutral Entry Contract',
    description: 'Products expose a neutral entry contract for shell mounting.',
    status: 'published',
    owner: 'Platform Architecture',
    decisionStatus: 'accepted',
    date: '2026-06-01',
    order: 10
  },
  {
    id: 'adr-002-no-module-federation-remotes',
    title: 'No Module Federation Remotes',
    description: 'Use native ESM and import maps instead of Module Federation remotes.',
    status: 'published',
    owner: 'Platform Architecture',
    decisionStatus: 'accepted',
    date: '2026-06-01',
    order: 20
  },
  {
    id: 'adr-003-registry-as-source-of-runtime-config',
    title: 'Registry as Source of Runtime Config',
    description: 'Registry is the source of truth for runtime configuration.',
    status: 'published',
    owner: 'Platform Architecture',
    decisionStatus: 'accepted',
    date: '2026-06-01',
    order: 30
  }
]

export const documentModules = {
  'runtime-composition': lazy(() => import('../../content/docs/runtime-composition.mdx')),
  'local-development': lazy(() => import('../../content/docs/local-development.mdx')),
  'registry-and-promotion': lazy(() => import('../../content/docs/registry-and-promotion.mdx')),
  'shared-dependencies': lazy(() => import('../../content/docs/shared-dependencies.mdx')),
  'product-runtime-contract': lazy(() => import('../../content/docs/product-runtime-contract.mdx'))
}

export const decisionModules = {
  'adr-001-neutral-entry-contract': lazy(() => import('../../content/decisions/adr-001-neutral-entry-contract.mdx')),
  'adr-002-no-module-federation-remotes': lazy(() => import('../../content/decisions/adr-002-no-module-federation-remotes.mdx')),
  'adr-003-registry-as-source-of-runtime-config': lazy(() => import('../../content/decisions/adr-003-registry-as-source-of-runtime-config.mdx'))
}
