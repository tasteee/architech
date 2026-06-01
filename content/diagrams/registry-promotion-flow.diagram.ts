import type { DiagramDefinitionT } from '../../src/diagram-system/diagram-types'

export const diagram: DiagramDefinitionT = {
  id: 'registry-promotion-flow',
  title: 'Registry Promotion Flow',
  description: 'How runtime configuration is promoted across environments.',
  status: 'published',
  tags: ['registry', 'promotion'],
  layout: { type: 'manual', width: 1280, height: 720 },
  nodes: [
    { id: 'registry-dev', type: 'registry', label: 'Dev Registry', description: 'Development config', position: { x: 100, y: 120 } },
    { id: 'registry-stage', type: 'registry', label: 'Stage Registry', description: 'Staging config', position: { x: 420, y: 120 } },
    { id: 'registry-prod', type: 'registry', label: 'Prod Registry', description: 'Production config', position: { x: 740, y: 120 } }
  ],
  edges: [
    { id: 'rp1', source: 'registry-dev', target: 'registry-stage', type: 'deploys', label: 'promote' },
    { id: 'rp2', source: 'registry-stage', target: 'registry-prod', type: 'deploys', label: 'promote' }
  ],
  rules: [{ id: 'rpr1', text: 'Only approved versions can be promoted to prod.', severity: 'critical' }],
  links: [{ label: 'Registry Decision', href: '/decisions/adr-003-registry-as-source-of-runtime-config', type: 'decision' }]
}
