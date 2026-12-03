'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

/** Renders its children everywhere except on the given paths (e.g. the closing contact banner on /contact). */
export function HideOnPaths({ paths, children }: { paths: string[]; children: ReactNode }) {
  const pathname = usePathname()
  return paths.includes(pathname) ? null : children
}
