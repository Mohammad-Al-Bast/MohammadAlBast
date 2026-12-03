import { FileText } from 'lucide-react'

import { CodeHeading } from '@/components/code-heading'
import { JsonLd } from '@/components/json-ld'
import { ArrowLink, GithubLink } from '@/components/primitives'
import { CountUp } from '@/components/motion/count-up'
import { ContactButton } from '@/components/portfolio/contact-trigger'
import { about, aboutPage, contact, services, site, testimonials } from '@/components/portfolio/data'
import { SpotlightPortrait } from '@/components/portfolio/spotlight-portrait'
import { Testimonials } from '@/components/portfolio/testimonials'
import { buttonVariants } from '@/components/ui/button'
import { pageMetadata } from '@/lib/seo'
import { serviceName } from '@/lib/services'
import { aboutStructuredData } from '@/lib/structured-data'
import { cn } from '@/lib/utils'

export const metadata = pageMetadata({
  title: aboutPage.seoTitle,
  description: aboutPage.seoDescription,
  path: '/about',
})

const sectionHeading = 'font-sans text-3xl leading-tight text-balance text-heading md:text-4xl'

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutStructuredData()} />

      {/* Intro + portrait */}
      <section className="container-page pt-6 md:pt-10">
        <div className="grid gap-2 lg:grid-cols-2">
          <div className="flex flex-col gap-6 rounded-lg bg-card px-5 py-10 md:px-12 md:py-14">
            <CodeHeading as="h1">{aboutPage.title}</CodeHeading>
            <p className="max-w-[600px] font-mono text-base leading-relaxed text-foreground/90 md:text-lg">
              {aboutPage.intro}
            </p>
            <div className="max-w-[600px] space-y-4 font-mono text-sm leading-relaxed text-foreground/80 md:text-base">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="flex items-start gap-2.5 font-mono text-sm text-foreground/90">
              <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
              {about.availability}
            </p>
            <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <ContactButton variant="outline" className="w-full sm:w-[180px]">
                Contact Me
              </ContactButton>
              {site.cv && (
                <a
                  href={site.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: 'outline-light' }), 'w-full sm:w-auto')}
                >
                  <FileText aria-hidden /> {contact.cvLabel}
                  <span className="sr-only"> (PDF, opens in a new tab)</span>
                </a>
              )}
              <GithubLink href={site.github} className="sm:ml-4">
                Follow Me on GitHub
              </GithubLink>
            </div>
          </div>
          <SpotlightPortrait
            src={site.portrait}
            alt={site.name}
            className="aspect-square w-full rounded-lg lg:aspect-auto lg:min-h-[600px]"
          />
        </div>

        <dl className="reveal mt-2 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border md:grid-cols-4">
          {about.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end gap-2 bg-card p-6">
              <dt className="font-mono text-xs leading-snug text-foreground/60 md:text-sm">{s.label}</dt>
              <dd className="font-sans text-[32px] leading-none text-primary tabular-nums md:text-[40px]">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Journey */}
      <section className="section-y">
        <div className="container-page">
          <CodeHeading>{aboutPage.journeyTitle}</CodeHeading>
          <ol className="reveal-group mt-10 border-t border-border md:mt-12">
            {aboutPage.journey.map((step) => (
              <li
                key={step.title}
                className="grid gap-3 border-b border-border py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8"
              >
                <p className="font-mono text-sm text-primary">{step.period}</p>
                <div>
                  <h3 className="font-sans text-2xl leading-tight text-heading">{step.title}</h3>
                  <p className="mt-3 max-w-[760px] font-mono text-sm leading-relaxed text-foreground/85 md:text-base">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How I work */}
      <section className="section-y bg-raised">
        <div className="container-page">
          <CodeHeading>{aboutPage.principlesTitle}</CodeHeading>
          <ul className="reveal-group mt-10 grid gap-2 md:mt-12 md:grid-cols-2 lg:grid-cols-4">
            {aboutPage.principles.map((p, i) => (
              <li key={p.title} data-spotlight className="flex flex-col gap-3 rounded-lg bg-background p-6 md:p-8">
                <span aria-hidden className="font-mono text-sm text-primary tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-sans text-xl text-heading md:text-2xl">{p.title}</h3>
                <p className="font-mono text-sm leading-relaxed text-foreground/80">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* At a glance + what I do */}
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <h2 className={sectionHeading}>{aboutPage.detailsTitle}</h2>
            <dl className="mt-6">
              {about.details.map((d, i) => (
                <div
                  key={d.label}
                  className={cn('py-3 font-mono text-sm leading-relaxed md:text-base', i > 0 && 'border-t border-border')}
                >
                  <dt className="inline font-sans font-semibold text-foreground">{d.label}: </dt>
                  <dd className="inline text-foreground/85">{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={sectionHeading}>{aboutPage.servicesTitle}</h2>
            <ul className="mt-6 border-t border-border">
              {services.items.map((s) => (
                <li key={s.slug} className="flex items-center justify-between gap-4 border-b border-border py-4">
                  <span className="font-sans text-lg text-heading">{serviceName(s)}</span>
                  <ArrowLink
                    href={`/services/${s.slug}`}
                    label={`${aboutPage.viewService}: ${serviceName(s)}`}
                    className="shrink-0"
                  >
                    {aboutPage.viewService}
                  </ArrowLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {testimonials.enabled && <Testimonials />}
    </>
  )
}
