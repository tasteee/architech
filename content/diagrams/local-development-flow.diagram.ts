import type { DiagramDefinitionT } from '../../src/diagram-system/diagram-types'

export const diagram: DiagramDefinitionT = {
  id: 'local-development-flow',
  title: 'Local Development Flow',
  description: 'Developer local workflow for host and products.',
  status: 'published',
  tags: ['local', 'dev'],
  layout: { type: 'manual', width: 1280, height: 720 },
  nodes: [
    { id: 'developer', type: 'generic', label: 'Developer', description: 'Engineers changes', position: { x: 80, y: 120 } },
    { id: 'host-dev', type: 'host', label: 'Host Dev Server', description: 'Main app server', position: { x: 340, y: 120 } },
    { id: 'product-dev', type: 'product', label: 'Product Dev Server', description: 'Product runtime', position: { x: 620, y: 120 } }
  ],
  edges: [
    { id: 'ld1', source: 'developer', target: 'host-dev', type: 'configures', label: 'runs' },
    { id: 'ld2', source: 'host-dev', target: 'product-dev', type: 'imports', label: 'imports' }
  ],
  rules: [{ id: 'ldr1', text: 'Use shared registry config in local mode.', severity: 'info' }],
  links: [{ label: 'Local Development Doc', href: '/docs/local-development', type: 'doc' }]
}
