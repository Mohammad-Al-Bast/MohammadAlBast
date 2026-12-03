import { CodeHeading } from '@/components/code-heading'
import { servicesPage } from './data'

/** "How it works": the five steps every project follows, shared by /services and each service page. */
export function ServiceProcess() {
  return (
    <section className="section-y">
      <div className="container-page">
        <CodeHeading>{servicesPage.labels.process}</CodeHeading>
        <ol className="reveal mt-10 grid gap-px overflow-hidden rounded-lg bg-border sm:grid-cols-2 md:mt-12 lg:grid-cols-5">
          {servicesPage.process.map((step, i) => (
            // the odd last step fills the row on the two-column layout instead of leaving a grey gap
            <li key={step.title} className="flex flex-col gap-3 bg-background p-6 sm:last:col-span-2 lg:last:col-span-1">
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
  )
}
