import type { DiagramDefinitionT } from './diagram-types'
import { diagram as runtimeComposition } from '../../content/diagrams/runtime-composition.diagram'
import { diagram as localDevelopmentFlow } from '../../content/diagrams/local-development-flow.diagram'
import { diagram as registryPromotionFlow } from '../../content/diagrams/registry-promotion-flow.diagram'
import { diagram as importMapResolution } from '../../content/diagrams/import-map-resolution.diagram'
import { diagram as productMountLifecycle } from '../../content/diagrams/product-mount-lifecycle.diagram'

export const diagramRegistry: DiagramDefinitionT[] = [
  runtimeComposition,
  localDevelopmentFlow,
  registryPromotionFlow,
  importMapResolution,
  productMountLifecycle
]

export const findDiagramById = (id: string) => diagramRegistry.find((diagram) => diagram.id === id)
