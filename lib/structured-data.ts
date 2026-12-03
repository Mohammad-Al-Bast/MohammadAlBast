import {
  aboutPage,
  contactPage,
  faq,
  seo,
  services,
  servicesPage,
  site,
  socialLinks,
  stack,
} from '@/components/portfolio/data'
import type { Project, Service } from '@/components/portfolio/data'
import { serviceName } from '@/lib/services'
import { absoluteUrl, siteUrl } from '@/lib/seo'

const personId = `${siteUrl}/#person`
const websiteId = `${siteUrl}/#website`

/** The one Person node for the site owner; the home page and /about both publish it under the same @id. */
function personNode() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    url: siteUrl,
    image: absoluteUrl(site.portrait),
    jobTitle: site.role,
    description: seo.description,
    email: site.email.label,
    telephone: site.phone.label.replace(/\s+/g, ''),
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.split(',')[0].trim(),
      addressCountry: 'LB',
    },
    alumniOf: { '@type': 'CollegeOrUniversity', name: aboutPage.education.school },
    knowsLanguage: aboutPage.languages,
    sameAs: socialLinks.map((l) => l.href),
    knowsAbout: stack.columns.flatMap((c) => c.tags),
  }
}

/** ProfilePage about the site owner, plus breadcrumbs, for /about. */
export function aboutStructuredData() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      name: aboutPage.seoTitle,
      description: aboutPage.seoDescription,
      url: absoluteUrl('/about'),
      isPartOf: { '@id': websiteId },
      mainEntity: personNode(),
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: aboutPage.title, path: '/about' },
    ]),
  ]
}

/** ContactPage pointing at the site owner, plus breadcrumbs, for /contact. */
export function contactStructuredData() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: contactPage.seoTitle,
      description: contactPage.seoDescription,
      url: absoluteUrl('/contact'),
      isPartOf: { '@id': websiteId },
      about: { '@id': personId },
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: contactPage.title, path: '/contact' },
    ]),
  ]
}

/** Person + ProfessionalService (services and areas served) + WebSite + FAQPage for the home page. */
export function homeStructuredData() {
  return [
    personNode(),
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#service`,
      name: `${site.name} — ${site.role}`,
      url: siteUrl,
      image: absoluteUrl(site.portrait),
      description: seo.description,
      email: site.email.label,
      telephone: site.phone.label.replace(/\s+/g, ''),
      address: {
        '@type': 'PostalAddress',
        addressLocality: site.location.split(',')[0].trim(),
        addressCountry: 'LB',
      },
      areaServed: seo.areaServed,
      founder: { '@id': personId },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: services.title,
        itemListElement: services.items.map((s) => ({
          '@type': 'Offer',
          url: absoluteUrl(`/services/${s.slug}`),
          itemOffered: {
            '@type': 'Service',
            '@id': serviceId(s),
            name: serviceName(s),
            description: s.description,
            provider: { '@id': personId },
          },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': websiteId,
      name: site.name,
      url: siteUrl,
      description: seo.description,
      inLanguage: 'en',
      author: { '@id': personId },
      publisher: { '@id': personId },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${siteUrl}/#faq`,
      url: `${siteUrl}/#faq`,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      mainEntity: faq.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ]
}

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

/** CollectionPage listing every project, plus breadcrumbs, for /projects. */
export function projectsStructuredData(projects: Project[]) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: seo.projectsTitle,
      description: seo.projectsDescription,
      url: absoluteUrl('/projects'),
      isPartOf: { '@id': websiteId },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: projects.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: absoluteUrl(`/projects/${p.slug}`),
          name: p.name,
        })),
      },
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: seo.projectsTitle, path: '/projects' },
    ]),
  ]
}

const serviceId = (s: Service) => `${absoluteUrl(`/services/${s.slug}`)}#service`

/** The Service node for one service; the home page offers point at these same @ids. */
function serviceNode(s: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': serviceId(s),
    name: serviceName(s),
    serviceType: s.tag,
    description: s.seoDescription,
    url: absoluteUrl(`/services/${s.slug}`),
    provider: { '@id': personId },
    areaServed: seo.areaServed,
    ...(s.bilingual ? { availableLanguage: ['English', 'Arabic'] } : {}),
  }
}

/** CollectionPage listing every service, plus breadcrumbs, for /services. */
export function servicesStructuredData() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: servicesPage.seoTitle,
      description: servicesPage.seoDescription,
      url: absoluteUrl('/services'),
      isPartOf: { '@id': websiteId },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: services.items.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: absoluteUrl(`/services/${s.slug}`),
          name: serviceName(s),
        })),
      },
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: servicesPage.title, path: '/services' },
    ]),
  ]
}

/** Service + its FAQPage + breadcrumbs for one service page. Every FAQ answer is shown on the page. */
export function serviceStructuredData(s: Service) {
  const url = absoluteUrl(`/services/${s.slug}`)
  return [
    serviceNode(s),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      mainEntity: s.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: servicesPage.title, path: '/services' },
      { name: serviceName(s), path: `/services/${s.slug}` },
    ]),
  ]
}

/** CreativeWork for one case study, plus breadcrumbs. */
export function projectStructuredData(project: Project) {
  const url = absoluteUrl(`/projects/${project.slug}`)
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      '@id': `${url}#work`,
      name: project.name,
      headline: project.name,
      description: project.description,
      url,
      image: project.images.slice(0, 3).map(absoluteUrl),
      genre: project.category,
      keywords: [...project.tags, ...project.technologies].join(', '),
      author: { '@id': personId },
      creator: { '@id': personId },
      isPartOf: { '@id': websiteId },
      ...(project.updatedAt ? { dateModified: project.updatedAt } : {}),
      ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: seo.projectsTitle, path: '/projects' },
      { name: project.name, path: `/projects/${project.slug}` },
    ]),
  ]
}
