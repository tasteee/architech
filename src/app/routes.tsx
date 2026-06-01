import { Suspense, useMemo } from 'react'
import { createBrowserRouter, Link, Outlet, useParams } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import { docs, decisions, documentModules, decisionModules } from '../content-system/content-registry'
import { mdxComponents } from '../content-system/mdx-components'
import { diagramRegistry, findDiagramById } from '../diagram-system/diagram-registry'
import { DiagramRenderer } from '../diagram-system/diagram-renderer'
import { SidebarLink } from '../components/navigation/SidebarLink'
import { Panel } from '../components/ui/Panel'
import { EmptyState } from '../components/ui/EmptyState'

function AppShell() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="border-b border-neutral-200 bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold">Architech</p>
          <nav className="flex gap-4 text-sm text-neutral-700">
            <Link to="/docs">Docs</Link>
            <Link to="/diagrams">Diagrams</Link>
            <Link to="/decisions">Decisions</Link>
            <Link to="/exports">Exports</Link>
            <Link to="/search">Search</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto grid max-w-[1400px] grid-cols-[260px_minmax(0,1fr)_280px] gap-6 px-6 py-6">
        <aside className="space-y-4">
          <Panel>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">Navigation</p>
            <div className="space-y-1">
              <SidebarLink to="/">Overview</SidebarLink>
              <SidebarLink to="/docs">Documents</SidebarLink>
              <SidebarLink to="/diagrams">Diagrams</SidebarLink>
              <SidebarLink to="/decisions">Decisions</SidebarLink>
            </div>
          </Panel>
        </aside>
        <section className="min-w-0 space-y-6">
          <Outlet />
        </section>
        <aside>
          <Panel>
            <p className="text-sm font-semibold">Metadata</p>
            <p className="mt-2 text-sm text-neutral-600">Use the navigation to inspect docs, diagrams, decisions, and export options.</p>
          </Panel>
        </aside>
      </main>
    </div>
  )
}

function HomePage() {
  return (
    <Panel>
      <h1 className="text-2xl font-semibold">Architecture Documentation Repository</h1>
      <p className="mt-2 text-neutral-700">Source-controlled architecture docs with reusable React Flow diagrams and export helpers.</p>
    </Panel>
  )
}

function DocsIndex() {
  return (
    <div className="space-y-3">
      {docs
        .filter((doc) => doc.status === 'published')
        .map((doc) => (
          <Panel key={doc.id}>
            <Link to={`/docs/${doc.id}`} className="text-lg font-semibold text-neutral-900 underline">
              {doc.title}
            </Link>
            <p className="mt-1 text-sm text-neutral-600">{doc.description}</p>
          </Panel>
        ))}
    </div>
  )
}

function DecisionsIndex() {
  return (
    <div className="space-y-3">
      {decisions.map((decision) => (
        <Panel key={decision.id}>
          <Link to={`/decisions/${decision.id}`} className="text-lg font-semibold text-neutral-900 underline">
            {decision.title}
          </Link>
          <p className="mt-1 text-sm text-neutral-600">{decision.description}</p>
        </Panel>
      ))}
    </div>
  )
}

function DiagramsIndex() {
  return (
    <div className="space-y-3">
      {diagramRegistry.map((diagram) => (
        <Panel key={diagram.id}>
          <Link to={`/diagrams/${diagram.id}`} className="text-lg font-semibold text-neutral-900 underline">
            {diagram.title}
          </Link>
          <p className="mt-1 text-sm text-neutral-600">{diagram.description}</p>
        </Panel>
      ))}
    </div>
  )
}

function DocumentPage({ type }: { type: 'doc' | 'decision' }) {
  const { id } = useParams()
  const modules = type === 'doc' ? documentModules : decisionModules
  const Component = id ? modules[id as keyof typeof modules] : undefined

  if (!Component) {
    return <EmptyState message={`Missing ${type === 'doc' ? 'document' : 'decision'}: ${id ?? 'unknown'}`} />
  }

  return (
    <Panel>
      <article className="prose prose-neutral max-w-none">
        <MDXProvider components={mdxComponents}>
          <Suspense fallback={<p>Loading...</p>}>
            <Component />
          </Suspense>
        </MDXProvider>
      </article>
    </Panel>
  )
}

function DiagramPage() {
  const { diagramId } = useParams()
  const diagram = diagramId ? findDiagramById(diagramId) : undefined

  if (!diagram) {
    return <EmptyState message={`Missing diagram: ${diagramId ?? 'unknown'}`} />
  }

  return <DiagramRenderer diagram={diagram} height={640} />
}

function ExportsPage() {
  return (
    <Panel>
      <h1 className="text-xl font-semibold">Export Utilities</h1>
      <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-neutral-700">
        <li>pnpm diagrams:generate</li>
        <li>pnpm diagrams:check</li>
        <li>pnpm docs:export -- --id runtime-composition --format markdown</li>
      </ul>
    </Panel>
  )
}

function SearchPage() {
  const results = useMemo(
    () => ({ documents: docs, diagrams: diagramRegistry, decisions }),
    []
  )

  return (
    <div className="space-y-4">
      <Panel>
        <p className="text-sm font-semibold">Documents</p>
        <ul className="mt-2 space-y-1 text-sm">
          {results.documents.map((item) => (
            <li key={item.id}><Link to={`/docs/${item.id}`}>{item.title}</Link></li>
          ))}
        </ul>
      </Panel>
      <Panel>
        <p className="text-sm font-semibold">Diagrams</p>
        <ul className="mt-2 space-y-1 text-sm">
          {results.diagrams.map((item) => (
            <li key={item.id}><Link to={`/diagrams/${item.id}`}>{item.title}</Link></li>
          ))}
        </ul>
      </Panel>
      <Panel>
        <p className="text-sm font-semibold">Decisions</p>
        <ul className="mt-2 space-y-1 text-sm">
          {results.decisions.map((item) => (
            <li key={item.id}><Link to={`/decisions/${item.id}`}>{item.title}</Link></li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}

function ExportDiagramRoute() {
  const { diagramId } = useParams()
  const diagram = diagramId ? findDiagramById(diagramId) : undefined

  if (!diagram) {
    return <p>Missing diagram {diagramId}</p>
  }

  return <DiagramRenderer diagram={diagram} height={diagram.layout.height} showLegend={false} showMetadata={false} />
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'docs', element: <DocsIndex /> },
      { path: 'docs/:id', element: <DocumentPage type="doc" /> },
      { path: 'diagrams', element: <DiagramsIndex /> },
      { path: 'diagrams/:diagramId', element: <DiagramPage /> },
      { path: 'decisions', element: <DecisionsIndex /> },
      { path: 'decisions/:id', element: <DocumentPage type="decision" /> },
      { path: 'exports', element: <ExportsPage /> },
      { path: 'search', element: <SearchPage /> }
    ]
  },
  { path: '/__export/diagrams/:diagramId', element: <ExportDiagramRoute /> }
])
