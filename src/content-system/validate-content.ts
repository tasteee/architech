import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { z } from 'zod'

const frontmatterSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  status: z.enum(['draft', 'published', 'deprecated']),
  owner: z.string().min(1),
  order: z.number().optional()
})

export function extractDiagramReferences(mdxSource: string): string[] {
  const matches = mdxSource.matchAll(/<Diagram\s+id=["']([a-z0-9-]+)["']/gi)
  return [...matches].map((match) => match[1])
}

export function validateMdxFile(filePath: string) {
  const raw = fs.readFileSync(filePath, 'utf8')
  const parsed = matter(raw)
  const frontmatter = frontmatterSchema.safeParse(parsed.data)
  return {
    filePath,
    frontmatter,
    diagramReferences: extractDiagramReferences(parsed.content)
  }
}

export function listMdxFiles(directory: string) {
  return fs.readdirSync(directory).filter((file) => file.endsWith('.mdx')).map((file) => path.join(directory, file))
}
