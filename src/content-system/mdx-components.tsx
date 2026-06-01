import { Link } from 'react-router-dom'
import { Diagram } from '../components/content/Diagram'

export const mdxComponents = {
  Diagram,
  Callout: ({ type = 'info', title, children }: { type?: 'info' | 'warning'; title: string; children: React.ReactNode }) => (
    <div className={`my-4 rounded border p-3 text-sm ${type === 'warning' ? 'border-amber-300 bg-amber-50' : 'border-neutral-300 bg-neutral-50'}`}>
      <p className="font-semibold">{title}</p>
      <div>{children}</div>
    </div>
  ),
  ArchitectureRule: ({ children }: { children: React.ReactNode }) => (
    <div className="my-4 rounded border border-neutral-300 bg-neutral-50 p-3 text-sm">{children}</div>
  ),
  DecisionLink: ({ id, children }: { id: string; children?: React.ReactNode }) => <Link to={`/decisions/${id}`}>{children ?? id}</Link>,
  DocumentLink: ({ id, children }: { id: string; children?: React.ReactNode }) => <Link to={`/docs/${id}`}>{children ?? id}</Link>
}
