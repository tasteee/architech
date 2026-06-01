import type { ContentStatusT } from '../diagram-system/diagram-types'

export type DecisionStatusT = 'proposed' | 'accepted' | 'superseded' | 'rejected'

export type BaseContentMetadataT = {
  id: string
  title: string
  description: string
  status: ContentStatusT
  owner: string
  order?: number
  tags?: string[]
  relatedDiagrams?: string[]
  relatedDecisions?: string[]
}

export type DocumentMetadataT = BaseContentMetadataT

export type DecisionMetadataT = BaseContentMetadataT & {
  decisionStatus?: DecisionStatusT
  date?: string
}

export type DiagramEmbedPropsT = {
  id: string
  height?: number
  mode?: 'interactive' | 'static'
  showToolbar?: boolean
  showLegend?: boolean
  showMetadata?: boolean
}
