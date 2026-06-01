import type { DiagramDefinitionT } from '../../src/diagram-system/diagram-types'

export const diagram: DiagramDefinitionT = {
  id: 'import-map-resolution',
  title: 'Import Map Resolution',
  description: 'How browser import map resolves package versions.',
  status: 'published',
  tags: ['import-map', 'runtime'],
  layout: { type: 'manual', width: 1280, height: 720 },
  nodes: [
    { id: 'browser', type: 'external-system', label: 'Browser', description: 'Runtime evaluator', position: { x: 120, y: 120 } },
    { id: 'import-map', type: 'import-map', label: 'Import Map', description: 'Maps names to URLs', position: { x: 420, y: 120 } },
    { id: 'pkg', type: 'package', label: '@platform/ui', description: 'Shared package', position: { x: 720, y: 120 } }
  ],
  edges: [
    { id: 'im1', source: 'browser', target: 'import-map', type: 'imports', label: 'reads map' },
    { id: 'im2', source: 'import-map', target: 'pkg', type: 'imports', label: 'resolves' }
  ],
  rules: [{ id: 'imr1', text: 'Import map entries must remain backward compatible.', severity: 'warning' }],
  links: [{ label: 'ADR 002', href: '/decisions/adr-002-no-module-federation-remotes', type: 'decision' }]
}
