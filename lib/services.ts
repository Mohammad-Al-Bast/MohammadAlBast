import { services, type Service } from '@/components/portfolio/data'

/** Plain-text service name, e.g. "End-to-End Webflow Implementation". */
export function serviceName(s: Service): string {
  return `${s.titleBefore}${s.highlight}${s.titleAfter}`.trim()
}

export function getService(slug: string): Service | undefined {
  return services.items.find((s) => s.slug === slug)
}
