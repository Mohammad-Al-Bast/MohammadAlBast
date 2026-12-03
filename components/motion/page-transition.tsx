'use client'

import { usePathname } from 'next/navigation'
import { type ReactNode, ViewTransition } from 'react'

/**
 * Fades between pages on navigation. Keying by pathname makes each page enter and exit on its own
 * (a layout persists, so it would never see those); query-string changes such as the project
 * category tabs keep the page mounted and don't animate. Styles: `.page-in` / `.page-out` in globals.css.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return (
    <ViewTransition key={pathname} enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  )
}
