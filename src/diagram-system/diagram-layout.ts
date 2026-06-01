import type { DiagramDefinitionT } from './diagram-types'

export function resolveDiagramSize(diagram: DiagramDefinitionT) {
  return {
    width: diagram.layout.width,
    height: diagram.layout.height
  }
}
