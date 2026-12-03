'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Menu } from 'lucide-react'

import { Logo } from '@/components/logo'
import { ButtonLink } from '@/components/primitives'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { navLinks } from './data'

/** Highlights the nav item whose section is in view (home) or whose pages are open (`pages` in navLinks). */
function useActiveHref() {
  const pathname = usePathname()
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const onPage = navLinks.find((l) => l.pages.some((p) => pathname === p || pathname.startsWith(`${p}/`)))
    if (onPage) {
      setActive(onPage.href)
      return
    }
    if (pathname !== '/') {
      setActive(null)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        const link = visible.length ? navLinks.find((l) => l.section === visible[0].target.id) : undefined
        if (link) setActive(link.href)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach(({ section }) => {
      const el = document.getElementById(section)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [pathname])

  return active
}

export function SiteNav() {
  const active = useActiveHref()
  const onContact = usePathname() === '/contact'
  // the section a menu link is heading to; closing the menu would otherwise send focus back to its trigger
  const menuTarget = useRef<string | null>(null)

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md">
      <nav aria-label="Main" className="container-page flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="Home" className="shrink-0">
          <Logo className="h-8 w-auto" />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active === link.href ? 'true' : undefined}
                className={cn(
                  'nav-underline font-mono text-sm transition-colors hover:text-primary',
                  active === link.href ? 'text-primary' : 'text-foreground',
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* a page link, unlike the other contact buttons, which open the dialog */}
        <ButtonLink
          href="/contact"
          variant="outline-light"
          aria-current={onContact ? 'page' : undefined}
          className="hidden md:inline-flex"
        >
          Contact
        </ButtonLink>

        <Sheet>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" aria-label="Open menu" className="md:hidden" />}
          >
            <Menu className="size-6" />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-full max-w-none border-border bg-background p-4"
            finalFocus={() => {
              const id = menuTarget.current
              menuTarget.current = null
              return (id && document.getElementById(id)) || true
            }}
          >
            <SheetHeader className="p-0 pt-1">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo className="h-8 w-auto self-start" />
            </SheetHeader>
            <ul className="mt-8 flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-border">
                  <SheetClose
                    render={
                      <Link
                        href={link.href}
                        aria-current={active === link.href ? 'true' : undefined}
                        onClick={() => {
                          menuTarget.current = link.href.split('#')[1]
                        }}
                        className={cn(
                          'block py-5 font-mono text-lg',
                          active === link.href ? 'text-primary' : 'text-foreground',
                        )}
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                </li>
              ))}
            </ul>
            <SheetClose
              render={
                <ButtonLink
                  href="/contact"
                  variant="outline-light"
                  size="lg"
                  aria-current={onContact ? 'page' : undefined}
                  className="mt-6 w-full"
                />
              }
            >
              Contact
            </SheetClose>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
