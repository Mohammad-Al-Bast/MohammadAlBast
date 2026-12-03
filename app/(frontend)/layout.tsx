import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'

import { ContactProvider } from '@/components/portfolio/contact-dialog'
import { seo, site } from '@/components/portfolio/data'
import { fontVariables } from '@/lib/fonts'
import { siteUrl } from '@/lib/seo'
import { CTA } from '@/components/portfolio/cta'
import { HideOnPaths } from '@/components/portfolio/hide-on-paths'
import { PageTransition } from '@/components/motion/page-transition'
import { PointerEffects } from '@/components/motion/pointer-effects'
import { RevealObserver } from '@/components/motion/reveal-observer'
import { RouteFocus } from '@/components/portfolio/route-focus'
import { SiteFooter } from '@/components/portfolio/site-footer'
import { SiteNav } from '@/components/portfolio/site-nav'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seo.title,
    template: `%s — ${site.name}`,
  },
  description: seo.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  // /favicon.ico and /apple-icon.png are generated files in app/; the SVG is the sharp version for modern browsers.
  icons: {
    icon: { url: '/images/favicon.svg', type: 'image/svg+xml' },
    apple: { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#151515',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior lets Next turn the CSS smooth scrolling off while it scrolls a new page into place;
    // without it, multi-section pages opened from the nav (e.g. /services) landed on their last section.
    <html lang="en" data-scroll-behavior="smooth" className={`dark ${fontVariables} bg-background`}>
      <body className="overflow-x-clip">
        <a
          href="#main"
          className="sr-only rounded-md bg-primary font-sans text-sm text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <RouteFocus />
        <PointerEffects />
        <RevealObserver />
        <ContactProvider>
          <SiteNav />
          <main id="main" tabIndex={-1} className="outline-none">
            <PageTransition>{children}</PageTransition>
            {/* the contact page already holds the form, so it skips the closing "let's talk" banner */}
            <HideOnPaths paths={['/contact']}>
              <CTA />
            </HideOnPaths>
          </main>
          <SiteFooter />
        </ContactProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
