export type GeneratedDiagramManifestT = {
  generatedAt: string
  diagrams: Record<string, GeneratedDiagramAssetT>
}

export type GeneratedDiagramAssetT = {
  id: string
  sourceHash: string
  pngPath: string
  svgPath?: string
  width: number
  height: number
}
