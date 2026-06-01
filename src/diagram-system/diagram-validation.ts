import type { DiagramDefinitionT } from './diagram-types'

export function validateDiagram(diagram: DiagramDefinitionT) {
  const errors: string[] = []
  const nodeIds = new Set(diagram.nodes.map((node) => node.id))

  for (const node of diagram.nodes) {
    if (!node.label || !node.description) {
      errors.push(`Node ${node.id} is missing label or description`)
    }
  }

  for (const edge of diagram.edges) {
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) {
      errors.push(`Edge ${edge.id} references missing source/target`)
    }
  }

  return errors
}
