'use client'

import { useEffect, useState } from 'react'

/** The current time in a time zone ("3:12 PM"), updated every minute. Renders nothing until mounted, to avoid a mismatch with the prerendered HTML. */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const timer = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(timer)
  }, [])

  if (!now) return null
  return (
    <time dateTime={now.toISOString()}>
      {new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(now)}
    </time>
  )
}
