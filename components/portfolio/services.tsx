'use client'

import { CodeHeading } from '@/components/code-heading'
import { ArrowButton } from '@/components/primitives'
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { services, servicesPage } from './data'
import { ServiceCard } from './service-card'

export function Services() {
  return (
    <section id="services" tabIndex={-1} className="section-y overflow-hidden bg-raised outline-none">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <CodeHeading>{services.title}</CodeHeading>
          <div className="flex max-w-[560px] flex-col items-start gap-6">
            <p className="font-mono text-base leading-relaxed text-foreground/80 md:text-lg">{services.intro}</p>
            <ArrowButton href="/services" variant="outline" className="w-full sm:w-[340px]">
              {servicesPage.viewAll}
            </ArrowButton>
          </div>
        </div>

        <Carousel label={services.title} opts={{ align: 'start' }} className="mt-10 md:mt-12">
          <CarouselContent className="-ml-4 overflow-visible">
            {services.items.map((s) => (
              <CarouselItem key={s.number} className="basis-[92%] pl-4 md:basis-[66.5%]">
                <ServiceCard service={s} />
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-8 flex items-center justify-between md:mt-12">
            <CarouselDots />
            <div className="flex gap-2">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  )
}
