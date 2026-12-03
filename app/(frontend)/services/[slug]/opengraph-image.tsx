import { ImageResponse } from 'next/og'

import { services, site } from '@/components/portfolio/data'
import { getService, serviceName } from '@/lib/services'
import { logoDataUrl, shareColors as c, shareImageSize } from '@/lib/share-image'

/** Share image for one service page: service name, its SEO line and what it covers. */
export const alt = `Service by ${site.name}`
export const size = shareImageSize
export const contentType = 'image/png'

export function generateStaticParams() {
  return services.items.map((s) => ({ slug: s.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getService(slug)
  const logo = await logoDataUrl()

  const name = service ? serviceName(service) : 'Services'
  const words = name.split(/\s+/)
  const builds = service?.builds ?? []

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: c.background,
          padding: 64,
          gap: 40,
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={46} height={33} alt="" />
            <div style={{ fontSize: 26, color: c.heading, fontWeight: 600 }}>{site.name}</div>
          </div>
          <div style={{ fontSize: 22, color: c.primary, letterSpacing: 3 }}>
            {service ? `SERVICE ${service.number}` : 'SERVICES'}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 28, flex: 1 }}>
          {service && (
            <div style={{ fontSize: 24, color: c.primary, letterSpacing: 2 }}>{service.seoTitle.toUpperCase()}</div>
          )}
          {/* One flex item per word, with the brackets glued to the first and last word so they never wrap alone. */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              columnGap: '0.25em',
              fontSize: name.length > 30 ? 64 : 76,
              lineHeight: 1.1,
              fontWeight: 600,
              letterSpacing: -1,
            }}
          >
            {words.map((word, i) => (
              <div key={i} style={{ display: 'flex' }}>
                {i === 0 && <span style={{ color: c.primary }}>{'<'}</span>}
                <span style={{ color: c.heading }}>{word}</span>
                {i === words.length - 1 && <span style={{ color: c.primary, marginLeft: '0.2em' }}>{'/>'}</span>}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {builds.map((b) => (
              <div
                key={b}
                style={{
                  fontSize: 22,
                  color: c.heading,
                  background: c.raised,
                  border: `1px solid ${c.border}`,
                  borderRadius: 999,
                  padding: '8px 20px',
                }}
              >
                {b}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  )
}
