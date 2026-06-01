import { useMemo, useState } from 'react'
import { Background, Controls, MiniMap, ReactFlow, type Node, type Edge } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import type { DiagramDefinitionT, DiagramNodeT } from './diagram-types'
import { Panel } from '../components/ui/Panel'

type Props = {
  diagram: DiagramDefinitionT
  interactive?: boolean
  height?: number
  showToolbar?: boolean
  showLegend?: boolean
  showMetadata?: boolean
}

export function DiagramRenderer({
  diagram,
  interactive = true,
  height = 520,
  showToolbar = true,
  showLegend = true,
  showMetadata = true
}: Props) {
  const [selectedNode, setSelectedNode] = useState<DiagramNodeT | null>(null)

  const nodes = useMemo<Node[]>(
    () =>
      diagram.nodes.map((node) => ({
        id: node.id,
        type: 'default',
        data: { label: node.label },
        position: node.position,
        draggable: interactive,
        selectable: true
      })),
    [diagram.nodes, interactive]
  )

  const edges = useMemo<Edge[]>(
    () =>
      diagram.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label,
        animated: false
      })),
    [diagram.edges]
  )

  return (
    <div className="space-y-3">
      <Panel>
        <div className="mb-2 flex items-center justify-between text-sm">
          <p className="font-medium text-neutral-900">{diagram.title}</p>
          <a className="text-neutral-700 underline" href={`/diagrams/${diagram.id}`}>
            Open standalone
          </a>
        </div>
        <div className="rounded border border-neutral-200" style={{ height }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            nodesDraggable={interactive}
            nodesConnectable={false}
            zoomOnPinch={interactive}
            panOnDrag={interactive}
            onNodeClick={(_, node) => setSelectedNode(diagram.nodes.find((item) => item.id === node.id) ?? null)}
          >
            {showToolbar ? <Controls /> : null}
            <MiniMap pannable zoomable />
            <Background />
          </ReactFlow>
        </div>
      </Panel>
      {showLegend ? (
        <Panel>
          <p className="text-sm font-medium text-neutral-900">Legend</p>
          <p className="mt-1 text-sm text-neutral-600">Node types and edge labels describe architecture boundaries and contracts.</p>
        </Panel>
      ) : null}
      {showMetadata ? (
        <Panel>
          <p className="text-sm font-medium text-neutral-900">Node Detail</p>
          {selectedNode ? (
            <div className="mt-2 space-y-1 text-sm text-neutral-700">
              <p><strong>Label:</strong> {selectedNode.label}</p>
              <p><strong>Type:</strong> {selectedNode.type}</p>
              <p><strong>Description:</strong> {selectedNode.description}</p>
            </div>
          ) : (
            <p className="mt-2 text-sm text-neutral-600">Select a node to inspect details.</p>
          )}
        </Panel>
      ) : null}
    </div>
  )
}
