export type ContentStatusT = 'draft' | 'published' | 'deprecated'

export type DiagramDefinitionT = {
  id: string
  title: string
  description: string
  status: ContentStatusT
  tags: string[]
  layout: DiagramLayoutT
  nodes: DiagramNodeT[]
  edges: DiagramEdgeT[]
  rules: DiagramRuleT[]
  links: DiagramLinkT[]
}

export type DiagramLayoutT = {
  type: 'manual' | 'dagre' | 'elk'
  width: number
  height: number
}

export type DiagramNodeT = {
  id: string
  type: DiagramNodeTypeT
  label: string
  description: string
  position: {
    x: number
    y: number
  }
  layer?: string
  metadata?: Record<string, string>
  links?: DiagramLinkT[]
}

export type DiagramEdgeT = {
  id: string
  source: string
  target: string
  type: DiagramEdgeTypeT
  label?: string
  description?: string
}

export type DiagramRuleT = {
  id: string
  text: string
  severity: 'info' | 'warning' | 'critical'
}

export type DiagramLinkT = {
  label: string
  href: string
  type: 'doc' | 'decision' | 'source' | 'external'
}

export type DiagramNodeTypeT =
  | 'host'
  | 'shell'
  | 'product'
  | 'registry'
  | 'package'
  | 'import-map'
  | 'auth-provider'
  | 'deployment-target'
  | 'external-system'
  | 'generic'

export type DiagramEdgeTypeT =
  | 'loads'
  | 'imports'
  | 'configures'
  | 'authenticates'
  | 'deploys'
  | 'owns'
  | 'depends-on'
  | 'navigates-to'
