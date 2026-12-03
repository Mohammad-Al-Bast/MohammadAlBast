import { CodeHeading } from '@/components/code-heading'
import { JsonLd } from '@/components/json-ld'
import { ContactButton } from '@/components/portfolio/contact-trigger'
import { services, servicesPage } from '@/components/portfolio/data'
import { ServiceCard } from '@/components/portfolio/service-card'
import { ServiceProcess } from '@/components/portfolio/service-process'
import { pageMetadata } from '@/lib/seo'
import { servicesStructuredData } from '@/lib/structured-data'

export const metadata = pageMetadata({
  title: servicesPage.seoTitle,
  description: servicesPage.seoDescription,
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesStructuredData()} />
      <section className="section-y pt-10 md:pt-16">
        <div className="container-page">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <CodeHeading as="h1" close=">">
              {servicesPage.title}
            </CodeHeading>
            <p className="max-w-[560px] font-mono text-base leading-relaxed text-foreground/80 md:text-lg">
              {servicesPage.intro}
            </p>
          </div>

          <div className="reveal-group mt-10 flex flex-col gap-4 md:mt-12">
            {services.items.map((s) => (
              <ServiceCard key={s.slug} service={s} headingAs="h2" />
            ))}
          </div>
        </div>
      </section>

      <ServiceProcess />

      <section className="pb-20 md:pb-24">
        <div className="container-page">
          <div className="flex flex-col items-start gap-6 rounded-lg bg-card p-6 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-[640px]">
              <h2 className="font-sans text-3xl text-balance text-heading md:text-4xl">{servicesPage.help.title}</h2>
              <p className="mt-4 font-mono text-sm leading-relaxed text-foreground/80 md:text-base">
                {servicesPage.help.body}
              </p>
            </div>
            <ContactButton variant="outline" className="w-full shrink-0 sm:w-[180px]">
              {servicesPage.help.cta}
            </ContactButton>
          </div>
        </div>
      </section>
    </>
  )
}
