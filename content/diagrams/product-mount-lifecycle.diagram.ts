import type { DiagramDefinitionT } from '../../src/diagram-system/diagram-types'

export const diagram: DiagramDefinitionT = {
  id: 'product-mount-lifecycle',
  title: 'Product Mount Lifecycle',
  description: 'Lifecycle from navigation to mounted product UI.',
  status: 'published',
  tags: ['product', 'lifecycle'],
  layout: { type: 'manual', width: 1280, height: 720 },
  nodes: [
    { id: 'nav', type: 'shell', label: 'Shell Navigation', description: 'Navigation event', position: { x: 100, y: 120 } },
    { id: 'loader', type: 'registry', label: 'Registry Loader', description: 'Resolves module url', position: { x: 420, y: 120 } },
    { id: 'mount', type: 'product', label: 'Product Mount', description: 'Mounts product root', position: { x: 740, y: 120 } }
  ],
  edges: [
    { id: 'pm1', source: 'nav', target: 'loader', type: 'loads', label: 'navigate' },
    { id: 'pm2', source: 'loader', target: 'mount', type: 'loads', label: 'load module' }
  ],
  rules: [{ id: 'pmr1', text: 'Products expose a neutral mount contract.', severity: 'info' }],
  links: [{ label: 'Product Runtime Contract', href: '/docs/product-runtime-contract', type: 'doc' }]
}
