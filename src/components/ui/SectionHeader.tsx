import type { PropsWithChildren } from 'react'

export function SectionHeader({ children }: PropsWithChildren) {
  return <h2 className="text-lg font-semibold tracking-tight text-neutral-900">{children}</h2>
}
