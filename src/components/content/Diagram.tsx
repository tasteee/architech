import type { DiagramEmbedPropsT } from '../../content-system/content-types'
import { ErrorNotice } from '../ui/ErrorNotice'
import { findDiagramById } from '../../diagram-system/diagram-registry'
import { DiagramRenderer } from '../../diagram-system/diagram-renderer'

export function Diagram({ id, height, mode = 'interactive', showToolbar = true, showLegend = true, showMetadata = true }: DiagramEmbedPropsT) {
  const diagram = findDiagramById(id)

  if (!diagram) {
    return (
      <ErrorNotice>
        <p className="font-semibold">Missing diagram: {id}</p>
        <p>This MDX document references a diagram ID that does not exist.</p>
      </ErrorNotice>
    )
  }

  return (
    <DiagramRenderer
      diagram={diagram}
      height={height}
      interactive={mode === 'interactive'}
      showToolbar={showToolbar}
      showLegend={showLegend}
      showMetadata={showMetadata}
    />
  )
}
