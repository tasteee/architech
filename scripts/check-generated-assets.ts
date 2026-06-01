import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { diagramRegistry } from '../src/diagram-system/diagram-registry'
import type { GeneratedDiagramManifestT } from '../src/export-system/diagram-export'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const manifestPath = path.join(root, 'generated', 'diagrams', 'manifest.json')

if (!fs.existsSync(manifestPath)) {
  throw new Error('Missing generated/diagrams/manifest.json')
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as GeneratedDiagramManifestT

const errors: string[] = []
for (const diagram of diagramRegistry.filter((item) => item.status === 'published')) {
  const sourcePath = path.join(root, 'content', 'diagrams', `${diagram.id}.diagram.ts`)
  const source = fs.readFileSync(sourcePath, 'utf8')
  const sourceHash = crypto.createHash('sha256').update(source).digest('hex')

  const asset = manifest.diagrams[diagram.id]
  if (!asset) {
    errors.push(`Missing manifest entry for ${diagram.id}`)
    continue
  }

  const pngPath = path.join(root, asset.pngPath)
  if (!fs.existsSync(pngPath)) {
    errors.push(`Missing PNG asset for ${diagram.id}: ${asset.pngPath}`)
  }

  if (asset.sourceHash !== sourceHash) {
    errors.push(`Stale asset for ${diagram.id}`)
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'))
  process.exit(1)
}

console.log('Generated diagram assets are valid')
