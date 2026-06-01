import type { PropsWithChildren } from 'react'

export function ErrorNotice({ children }: PropsWithChildren) {
  return <div className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800">{children}</div>
}
