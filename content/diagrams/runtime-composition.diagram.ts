import type { DiagramDefinitionT } from '../../src/diagram-system/diagram-types'

export const diagram: DiagramDefinitionT = {
  id: 'runtime-composition',
  title: 'Runtime Composition',
  description: 'How host, shell, registry, and products compose at runtime.',
  status: 'published',
  tags: ['runtime', 'host', 'shell'],
  layout: { type: 'manual', width: 1280, height: 720 },
  nodes: [
    { id: 'host', type: 'host', label: 'Host', description: 'Container app', position: { x: 100, y: 80 } },
    { id: 'shell', type: 'shell', label: 'Shell', description: 'Shell runtime', position: { x: 360, y: 80 } },
    { id: 'registry', type: 'registry', label: 'Registry', description: 'Runtime config registry', position: { x: 620, y: 80 } },
    { id: 'product-a', type: 'product', label: 'Product A', description: 'Product micro app', position: { x: 360, y: 280 } }
  ],
  edges: [
    { id: 'e1', source: 'host', target: 'shell', type: 'loads', label: 'loads' },
    { id: 'e2', source: 'shell', target: 'registry', type: 'imports', label: 'imports config' },
    { id: 'e3', source: 'shell', target: 'product-a', type: 'loads', label: 'mounts' }
  ],
  rules: [{ id: 'r1', text: 'Products must not import directly from host.', severity: 'warning' }],
  links: [{ label: 'Runtime Composition Doc', href: '/docs/runtime-composition', type: 'doc' }]
}
