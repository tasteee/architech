import { describe, expect, it } from 'vitest'
import { extractDiagramReferences } from './validate-content'

describe('extractDiagramReferences', () => {
  it('finds diagram ids in mdx component tags', () => {
    const references = extractDiagramReferences(`\n<Diagram id="runtime-composition" />\n<Diagram id='local-development-flow' mode="static" />\n`)
    expect(references).toEqual(['runtime-composition', 'local-development-flow'])
  })
})
