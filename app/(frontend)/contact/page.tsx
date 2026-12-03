import { CalendarDays, Clock, Mail, MapPin, Phone, Reply } from 'lucide-react'
import type { ReactNode } from 'react'

import { CodeHeading } from '@/components/code-heading'
import { JsonLd } from '@/components/json-ld'
import { ArrowLink } from '@/components/primitives'
import { ContactForm } from '@/components/portfolio/contact-form'
import { CopyEmailButton } from '@/components/portfolio/copy-email-button'
import { contact, contactPage, hero, site } from '@/components/portfolio/data'
import { LocalTime } from '@/components/portfolio/local-time'
import { SocialLinks } from '@/components/portfolio/social-links'
import { pageMetadata } from '@/lib/seo'
import { contactStructuredData } from '@/lib/structured-data'

export const metadata = pageMetadata({
  title: contactPage.seoTitle,
  description: contactPage.seoDescription,
  path: '/contact',
})

const linkClass = 'text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline'

function Detail({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 border-b border-border py-4">
      <span aria-hidden className="mt-0.5 text-primary">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="font-mono text-xs text-foreground/60 uppercase">{label}</dt>
        <dd className="mt-1 font-mono text-sm break-words md:text-base">{children}</dd>
      </div>
    </div>
  )
}

export default function ContactPage() {
  const { labels } = contactPage
  const icon = 'size-5'

  return (
    <>
      <JsonLd data={contactStructuredData()} />
      <section className="section-y pt-10 md:pt-16">
        <div className="container-page">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <CodeHeading as="h1" close=">">
              {contactPage.title}
            </CodeHeading>
            <p className="max-w-[520px] font-mono text-base leading-relaxed text-foreground/80 md:text-lg">
              {contactPage.intro}
            </p>
          </div>

          <div className="mt-10 grid gap-2 md:mt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div id="contact-form" data-contact-inline className="rounded-lg bg-card p-6 md:p-10">
              <h2 className="font-sans text-2xl text-heading md:text-3xl">{contactPage.formTitle}</h2>
              <div className="mt-6">
                <ContactForm idPrefix="contact-page" />
              </div>
            </div>

            <div className="rounded-lg bg-card p-6 md:p-10">
              <h2 className="font-sans text-2xl text-heading md:text-3xl">{contactPage.detailsTitle}</h2>
              <dl className="mt-4">
                <Detail icon={<Mail className={icon} />} label={labels.email}>
                  <a href={site.email.href} className={linkClass}>
                    {site.email.label}
                  </a>
                  <div className="mt-2">
                    <CopyEmailButton
                      email={site.email.label}
                      label={contactPage.copyEmail}
                      className="text-foreground/70 hover:text-foreground"
                    />
                  </div>
                </Detail>
                <Detail icon={<Phone className={icon} />} label={labels.phone}>
                  <a href={site.phone.href} className={linkClass}>
                    {site.phone.label}
                  </a>
                </Detail>
                {site.booking && (
                  <Detail icon={<CalendarDays className={icon} />} label={labels.booking}>
                    <a href={site.booking} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {contact.bookingLabel}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </Detail>
                )}
                <Detail icon={<MapPin className={icon} />} label={labels.location}>
                  {site.location} · {contactPage.locationNote}
                </Detail>
                <Detail icon={<Clock className={icon} />} label={labels.localTime}>
                  <LocalTime timeZone={hero.status.timeZone} /> <span className="text-foreground/60">{contactPage.timeZoneNote}</span>
                </Detail>
                <Detail icon={<Reply className={icon} />} label={labels.reply}>
                  {contactPage.replyTime}
                </Detail>
              </dl>
              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-foreground/60 uppercase">{labels.social}</span>
                <SocialLinks />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="pb-20 md:pb-24">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <CodeHeading>{contactPage.nextTitle}</CodeHeading>
            <ArrowLink href={contactPage.faqLink.href}>{contactPage.faqLink.label}</ArrowLink>
          </div>
          <ol className="reveal mt-10 grid gap-px overflow-hidden rounded-lg bg-border md:mt-12 md:grid-cols-3">
            {contactPage.next.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-3 bg-background p-6">
                <span aria-hidden className="font-mono text-sm text-primary tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-sans text-xl text-heading">{step.title}</h3>
                <p className="font-mono text-sm leading-relaxed text-foreground/80">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
