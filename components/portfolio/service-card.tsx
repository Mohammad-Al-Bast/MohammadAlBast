import { ArrowLink } from '@/components/primitives'
import { cn } from '@/lib/utils'
import { serviceName } from '@/lib/services'
import { ContactArrowButton } from './contact-trigger'
import { services, servicesPage, type Service } from './data'
import { ServiceVisual } from './service-visuals'

/** Light "paper" service card: copy, contact button and a link to the service page on the left, coded visual on the right. */
export function ServiceCard({
  service: s,
  headingAs: Heading = 'h3',
  className,
}: {
  service: Service
  /** h2 where the card sits directly under the page's h1 */
  headingAs?: 'h2' | 'h3'
  className?: string
}) {
  return (
    <article
      className={cn(
        'focus-dark grid h-full grid-cols-[minmax(0,1fr)] gap-6 rounded-lg bg-paper p-6 text-paper-foreground md:min-h-[500px] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8 md:p-8',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center justify-between font-mono text-sm text-paper-foreground/70 md:contents">
          <span className="flex items-center gap-2">
            {s.number}
            {s.bilingual && (
              <span className="rounded-sm border border-paper-accent/40 px-1.5 py-0.5 text-[11px] text-paper-accent">
                {services.bilingualLabel}
              </span>
            )}
          </span>
          <span className="md:hidden">{s.tag}</span>
        </div>
        <div className="my-auto pt-8 md:pt-0">
          <Heading className="font-sans text-2xl leading-snug font-semibold text-paper-foreground">
            {s.titleBefore}
            <span className="text-paper-accent">{s.highlight}</span>
            {s.titleAfter}
          </Heading>
          <p className="mt-4 max-w-[420px] font-mono text-sm leading-relaxed md:text-base">{s.description}</p>
          <ul className="mt-5 flex max-w-[420px] flex-col gap-1.5 font-mono text-xs text-paper-foreground/75 md:text-sm">
            {s.builds.map((b) => (
              <li key={b} className="flex gap-2">
                <span aria-hidden className="text-paper-accent">
                  +
                </span>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ContactArrowButton projectType={s.contactType}>{s.cta}</ContactArrowButton>
            <ArrowLink
              href={`/services/${s.slug}`}
              label={`${servicesPage.learnMore}: ${serviceName(s)}`}
              className="text-paper-accent"
            >
              {servicesPage.learnMore}
            </ArrowLink>
          </div>
        </div>
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="hidden self-end font-sans text-sm md:block">{s.tag}</span>
        <div className="mt-auto flex items-center rounded-md bg-[#1a1a1a] p-3 md:mt-4 md:min-h-[360px] md:flex-1 md:p-4">
          <ServiceVisual id={s.visual} />
        </div>
      </div>
    </article>
  )
}
