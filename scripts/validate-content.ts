import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { docs, decisions } from '../src/content-system/content-registry'
import { diagramRegistry } from '../src/diagram-system/diagram-registry'
import { listMdxFiles, validateMdxFile } from '../src/content-system/validate-content'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const docsDir = path.join(root, 'content', 'docs')
const decisionsDir = path.join(root, 'content', 'decisions')

const errors: string[] = []
const publishedDocs = new Set<string>()
const publishedDiagrams = new Set<string>()
const decisionIds = new Set(decisions.map((d) => d.id))

for (const filePath of [...listMdxFiles(docsDir), ...listMdxFiles(decisionsDir)]) {
  const result = validateMdxFile(filePath)
  if (!result.frontmatter.success) {
    errors.push(`Invalid frontmatter: ${filePath}`)
    continue
  }

  if (result.frontmatter.data.status === 'published') {
    if (publishedDocs.has(result.frontmatter.data.id)) {
      errors.push(`Duplicate published content id: ${result.frontmatter.data.id}`)
    }
    publishedDocs.add(result.frontmatter.data.id)
  }

  for (const reference of result.diagramReferences) {
    if (!diagramRegistry.some((diagram) => diagram.id === reference)) {
      errors.push(`Missing referenced diagram '${reference}' in ${filePath}`)
    }
  }
}

for (const diagram of diagramRegistry) {
  if (diagram.status === 'published') {
    if (publishedDiagrams.has(diagram.id)) {
      errors.push(`Duplicate published diagram id: ${diagram.id}`)
    }
    publishedDiagrams.add(diagram.id)
  }

  if (diagram.status === 'published' && diagram.nodes.length === 0) {
    errors.push(`Published diagram '${diagram.id}' must contain at least one node`)
  }

  for (const node of diagram.nodes) {
    if (!node.label || !node.description) {
      errors.push(`Diagram '${diagram.id}' has node missing label/description: ${node.id}`)
    }
  }

  const nodeIds = new Set(diagram.nodes.map((node) => node.id))
  for (const edge of diagram.edges) {
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) {
      errors.push(`Diagram '${diagram.id}' edge '${edge.id}' references missing nodes`)
    }
  }

  for (const link of diagram.links) {
    if (link.type === 'doc') {
      const target = link.href.replace('/docs/', '')
      if (!docs.some((doc) => doc.id === target)) {
        errors.push(`Diagram '${diagram.id}' link points to missing doc: ${link.href}`)
      }
    }

    if (link.type === 'decision') {
      const target = link.href.replace('/decisions/', '')
      if (!decisionIds.has(target)) {
        errors.push(`Diagram '${diagram.id}' link points to missing decision: ${link.href}`)
      }
    }
  }
}

if (errors.length > 0) {
  console.error('Content validation failed:\n')
  errors.forEach((error) => console.error(`- ${error}`))
  process.exit(1)
}

const output = path.join(root, 'generated', 'validation.json')
fs.mkdirSync(path.dirname(output), { recursive: true })
fs.writeFileSync(output, JSON.stringify({ validatedAt: new Date().toISOString() }, null, 2))
console.log('Content validation passed')
