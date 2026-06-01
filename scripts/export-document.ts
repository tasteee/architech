import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'
import { diagramEmbedToMarkdown } from '../src/export-system/document-export'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const args = process.argv.slice(2)
const idIndex = args.findIndex((arg) => arg === '--id')
const formatIndex = args.findIndex((arg) => arg === '--format')

const id = idIndex >= 0 ? args[idIndex + 1] : ''
const format = formatIndex >= 0 ? args[formatIndex + 1] : 'markdown'

if (!id) throw new Error('Missing --id')
if (format !== 'markdown') throw new Error('Only --format markdown is supported in MVP')

const filePath = path.join(root, 'content', 'docs', `${id}.mdx`)
if (!fs.existsSync(filePath)) throw new Error(`Missing doc: ${id}`)

const source = fs.readFileSync(filePath, 'utf8')
const parsed = matter(source)

const transformed = parsed.content.replace(/<Diagram\s+id=["']([a-z0-9-]+)["'][^>]*\/>/gi, (_, diagramId: string) =>
  diagramEmbedToMarkdown(diagramId)
)

const outputPath = path.join(root, 'generated', 'documents', `${id}.md`)
fs.mkdirSync(path.dirname(outputPath), { recursive: true })
fs.writeFileSync(outputPath, transformed)

console.log(`Exported ${id} to ${path.relative(root, outputPath)}`)
