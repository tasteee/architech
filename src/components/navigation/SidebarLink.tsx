import { NavLink } from 'react-router-dom'

export function SidebarLink({ to, children }: { to: string; children: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block rounded px-2 py-1 text-sm ${isActive ? 'border border-neutral-300 text-neutral-900' : 'text-neutral-600 hover:bg-neutral-50'}`
      }
    >
      {children}
    </NavLink>
  )
}
