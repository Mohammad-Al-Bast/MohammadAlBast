'use client'

import { useEffect, useState } from 'react'

/**
 * The current year. Pages are prerendered and only rebuilt on deploy or CMS edits, so a server-rendered
 * year would stay frozen at the build year; this renders the build year, then corrects it in the browser.
 */
export function CurrentYear({ buildYear }: { buildYear: number }) {
  const [year, setYear] = useState(buildYear)
  useEffect(() => setYear(new Date().getFullYear()), [])
  return <>{year}</>
}
