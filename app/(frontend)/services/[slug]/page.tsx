import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

import { CodeHeading } from '@/components/code-heading'
import { JsonLd } from '@/components/json-ld'
import { ArrowButton, ArrowLink } from '@/components/primitives'
import { ContactArrowButton, ContactButton } from '@/components/portfolio/contact-trigger'
import { latestProjects, services, servicesPage } from '@/components/portfolio/data'
import { ProjectCard } from '@/components/portfolio/project-card'
import { ServiceProcess } from '@/components/portfolio/service-process'
import { ServiceVisual } from '@/components/portfolio/service-visuals'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { getProjectsByCategories } from '@/lib/projects'
import { pageMetadata } from '@/lib/seo'
import { getService, serviceName } from '@/lib/services'
import { serviceStructuredData } from '@/lib/structured-data'

// Services come from data.ts, so every page is known at build time; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return services.items.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  return pageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  })
}

const sectionHeading = 'font-sans text-3xl leading-tight text-balance text-heading md:text-4xl'
const bodyText = 'font-mono text-sm leading-relaxed text-foreground/85 md:text-base'

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) notFound()

  const name = serviceName(s)
  const { labels } = servicesPage
  const related = await getProjectsByCategories(s.relatedCategories, 3)
  // a single category can link straight to its filtered tab on /projects
  const allProjectsHref =
    s.relatedCategories.length === 1 ? `/projects?category=${s.relatedCategories[0].toLowerCase()}` : '/projects'
  const others = services.items.filter((o) => o.slug !== s.slug)

  return (
    <>
      <JsonLd data={serviceStructuredData(s)} />

      {/* Hero */}
      <section className="container-page pt-6 md:pt-10">
        <div className="grid gap-2 lg:grid-cols-2">
          <div className="flex flex-col gap-6 rounded-lg bg-card px-5 py-10 md:px-12 md:py-14">
            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 font-mono text-sm text-foreground/70 transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-4" aria-hidden /> {servicesPage.viewAll}
            </Link>
            <p className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-wide text-primary uppercase md:text-sm">
              {s.seoTitle}
              {s.bilingual && (
                <span className="rounded-sm border border-primary/40 px-1.5 py-0.5 text-[11px] normal-case">
                  {services.bilingualLabel}
                </span>
              )}
            </p>
            <CodeHeading as="h1" className="text-[40px] md:text-[56px]">
              {s.titleBefore}
              <span className="text-[#d6ffcc]">{s.highlight}</span>
              {s.titleAfter}
            </CodeHeading>
            <div className={`max-w-[600px] space-y-4 ${bodyText}`}>
              {s.summary.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ContactArrowButton projectType={s.contactType} className="mt-2 w-full sm:w-fit">
              {s.cta}
            </ContactArrowButton>
          </div>
          <div className="flex items-center rounded-lg bg-[#0b0b0b] p-4 md:p-8">
            <ServiceVisual id={s.visual} />
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="section-y">
        <div className="container-page">
          <CodeHeading>{labels.included}</CodeHeading>
          <ul className="reveal-group mt-10 grid gap-2 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {s.deliverables.map((d, i) => (
              <li key={d.title} data-spotlight className="flex flex-col gap-3 rounded-lg bg-card p-6 md:p-8">
                <span aria-hidden className="font-mono text-sm text-primary tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-sans text-xl text-heading md:text-2xl">{d.title}</h3>
                <p className="font-mono text-sm leading-relaxed text-foreground/80">{d.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who it's for + tools */}
      <section className="section-y bg-raised">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={sectionHeading}>{labels.idealFor}</h2>
            <ul className={`mt-6 flex flex-col gap-3 ${bodyText}`}>
              {s.idealFor.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="text-primary">
                    +
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={sectionHeading}>{labels.tech}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.tech.map((t) => (
                <li key={t}>
                  <Badge size="lg">{t}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ServiceProcess />

      {/* Related projects */}
      {related.length > 0 && (
        <section className="section-y bg-raised">
          <div className="container-page">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <CodeHeading>{labels.related}</CodeHeading>
              <ArrowButton href={allProjectsHref} variant="outline" className="w-full sm:w-[340px]">
                {latestProjects.cta}
              </ArrowButton>
            </div>
            <div className="reveal-group mt-10 grid gap-2 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ: the same questions and answers are published as FAQPage structured data */}
      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <h2 className={sectionHeading}>
              {labels.faq} {name}
            </h2>
            <p className="max-w-[480px] font-mono text-base leading-relaxed text-foreground/80">
              {servicesPage.help.body}
            </p>
            <ContactButton variant="outline" projectType={s.contactType} className="w-full sm:w-fit">
              {servicesPage.help.cta}
            </ContactButton>
          </div>
          <Accordion multiple hiddenUntilFound className="border-t border-border">
            {s.faq.map((item) => (
              <AccordionItem key={item.question}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>
                  <p>{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Other services */}
      <section className="pb-20 md:pb-24">
        <div className="container-page">
          <h2 className={sectionHeading}>{labels.others}</h2>
          <ul className="reveal-group mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug} data-spotlight className="flex flex-col gap-4 rounded-lg bg-card p-6">
                <span className="font-mono text-sm text-foreground/60">
                  {o.number} · {o.tag}
                </span>
                <p className="font-sans text-xl leading-snug text-heading">
                  {o.titleBefore}
                  <span className="text-primary">{o.highlight}</span>
                  {o.titleAfter}
                </p>
                <ArrowLink
                  href={`/services/${o.slug}`}
                  label={`${servicesPage.learnMore}: ${serviceName(o)}`}
                  className="mt-auto"
                >
                  {servicesPage.learnMore}
                </ArrowLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
