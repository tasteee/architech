export function diagramEmbedToMarkdown(diagramId: string) {
  const title = diagramId
    .split('-')
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1))
    .join(' ')

  return `![${title}](../diagrams/${diagramId}.png)\n\nInteractive diagram: /diagrams/${diagramId}`
}
