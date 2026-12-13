import { useAutoAnimate } from '@formkit/auto-animate/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { siteConfig } from '../config/site'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const [menuContainerRef] = useAutoAnimate<HTMLDivElement>({
    duration: 180,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  })

  useEffect(() => {
    const ids = siteConfig.navLinks.map((link) => link.href.replace('#', ''))
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      ref={menuContainerRef}
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        borderColor: 'var(--bds-border-subtle)',
        backgroundColor: 'rgba(8, 27, 41, 0.85)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#home"
          className="text-sm font-semibold tracking-tight"
          style={{ color: 'var(--bds-text-primary)' }}
        >
          {siteConfig.profile.name}
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {siteConfig.navLinks.map((link) => {
            const id = link.href.replace('#', '')
            const isActive = activeId === id
            return (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors hover:opacity-85"
                style={{
                  color: isActive
                    ? 'var(--bds-color-primary-500)'
                    : 'var(--bds-text-secondary)',
                }}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-9 w-9 items-center justify-center rounded-md border lg:hidden"
          style={{
            borderColor: 'var(--bds-border-subtle)',
            backgroundColor: 'var(--bds-surface-card)',
            color: 'var(--bds-text-secondary)',
          }}
        >
          {mobileOpen ? (
            <X size={16} strokeWidth={1.5} />
          ) : (
            <Menu size={16} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="border-t px-6 py-3 lg:hidden"
          style={{ borderColor: 'var(--bds-border-subtle)' }}
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => {
              const id = link.href.replace('#', '')
              const isActive = activeId === id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-2 py-2 text-sm transition-colors"
                  style={{
                    color: isActive
                      ? 'var(--bds-color-primary-500)'
                      : 'var(--bds-text-secondary)',
                  }}
                >
                  {link.label}
                </a>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
