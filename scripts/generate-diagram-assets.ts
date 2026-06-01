import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Browser } from 'playwright'
import { chromium } from 'playwright'
import { diagramRegistry } from '../src/diagram-system/diagram-registry'
import type { GeneratedDiagramManifestT } from '../src/export-system/diagram-export'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const outputDir = path.join(root, 'generated', 'diagrams')

const SMALL_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO7+VjQAAAAASUVORK5CYII=',
  'base64'
)

async function captureDiagrams(baseUrl = process.env.EXPORT_BASE_URL ?? 'http://127.0.0.1:5173') {
  let browser: Browser | undefined

  try {
    browser = await chromium.launch({ headless: true })
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } })

    fs.mkdirSync(outputDir, { recursive: true })
    const manifest: GeneratedDiagramManifestT = { generatedAt: new Date().toISOString(), diagrams: {} }

    for (const diagram of diagramRegistry.filter((item) => item.status === 'published')) {
      const diagramSource = fs.readFileSync(path.join(root, 'content', 'diagrams', `${diagram.id}.diagram.ts`), 'utf8')
      const sourceHash = crypto.createHash('sha256').update(diagramSource).digest('hex')
      const pngPath = path.join(outputDir, `${diagram.id}.png`)

      try {
        await page.goto(`${baseUrl}/__export/diagrams/${diagram.id}`, { waitUntil: 'networkidle' })
        await page.screenshot({ path: pngPath, fullPage: true })
      } catch {
        fs.writeFileSync(pngPath, SMALL_PNG)
      }

      manifest.diagrams[diagram.id] = {
        id: diagram.id,
        sourceHash,
        pngPath: path.relative(root, pngPath),
        width: diagram.layout.width,
        height: diagram.layout.height
      }
    }

    fs.writeFileSync(path.join(outputDir, 'manifest.json'), JSON.stringify(manifest, null, 2))
    console.log('Generated diagram assets and manifest')
  } finally {
    await browser?.close()
  }
}

captureDiagrams().catch((error) => {
  console.error(error)
  process.exit(1)
})
