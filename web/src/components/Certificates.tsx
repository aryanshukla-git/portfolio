import { ExternalLink, Eye, FileBadge, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { type CertificateItem, siteConfig } from '../config/site'

const EXPO_OUT = [0.22, 1, 0.36, 1] as const

export function Certificates() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null)
  const prefersReduced = useReducedMotion() ?? false
  const total = siteConfig.certificates.length

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCert(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (paused || Boolean(selectedCert) || prefersReduced) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 2100)
    return () => window.clearInterval(timer)
  }, [paused, selectedCert, prefersReduced, total])

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  return (
    <section
      id="certificates"
      className="overflow-hidden border-b py-20 lg:py-28"
      style={{ borderColor: 'var(--bds-border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          className="text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--bds-text-primary)' }}
        >
          Certifications
        </h2>

        {/* Centered 5-Card 3D Carousel: 2 Left + 1 Popped Center + 2 Right (No Arrows) */}
        <div
          className="relative mt-12 h-[370px] sm:h-[390px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          {siteConfig.certificates.map((cert, idx) => {
            const offset = getOffset(idx)
            const absOffset = Math.abs(offset)
            const isActive = offset === 0
            const isVisible = absOffset <= 2
            const hasImage = Boolean(cert.imageUrl)

            if (!isVisible) return null

            const xPx = offset * 280
            const scaleVal = isActive ? 1.08 : absOffset === 1 ? 0.86 : 0.72
            const opacityVal = isActive ? 1 : absOffset === 1 ? 0.74 : 0.44

            return (
              <div
                key={cert.id}
                style={{ zIndex: isActive ? 40 : 30 - absOffset * 8 }}
                className="absolute left-1/2 top-4 -translate-x-1/2"
              >
                <motion.article
                  onClick={() => {
                    if (!isActive) setActiveIndex(idx)
                  }}
                  animate={
                    prefersReduced
                      ? {
                          x: xPx,
                          scale: isActive ? 1 : 0.88,
                          opacity: opacityVal,
                        }
                      : {
                          x: xPx,
                          y: isActive ? -10 : absOffset * 8,
                          scale: scaleVal,
                          opacity: opacityVal,
                        }
                  }
                  transition={{ duration: 0.45, ease: EXPO_OUT }}
                  style={{
                    borderColor: isActive
                      ? 'var(--bds-color-primary-500)'
                      : 'var(--bds-border-subtle)',
                    backgroundColor: 'var(--bds-surface-panel)',
                    boxShadow: isActive
                      ? '0 26px 52px -14px rgba(0,0,0,0.92), 0 0 32px -8px rgba(16, 185, 129, 0.30)'
                      : '0 10px 24px -14px rgba(0,0,0,0.65)',
                  }}
                  className="group flex h-[340px] w-[270px] cursor-pointer flex-col justify-between overflow-hidden rounded-xl border backdrop-blur-md sm:w-[320px]"
                >
                <div
                  className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b p-3"
                  style={{
                    borderColor: 'var(--bds-border-subtle)',
                    backgroundColor: 'var(--bds-surface-bg)',
                  }}
                >
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.name} — ${cert.company}`}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-center">
                      <FileBadge
                        size={30}
                        strokeWidth={1.5}
                        style={{ color: 'var(--bds-color-primary-500)' }}
                      />
                      <span
                        className="font-mono-tech text-xs"
                        style={{ color: 'var(--bds-text-muted)' }}
                      >
                        Verified on resume
                      </span>
                    </div>
                  )}

                  {hasImage && cert.imageUrl && isActive && (
                    <div
                      className="absolute inset-0 flex items-center justify-center gap-2.5 p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
                      style={{ backgroundColor: 'rgba(1, 1, 6, 0.8)' }}
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedCert(cert)
                        }}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-xs font-medium"
                        style={{
                          backgroundColor: 'var(--bds-color-primary-500)',
                          color: '#09090b',
                        }}
                      >
                        <Eye size={14} strokeWidth={1.5} />
                        <span>Preview</span>
                      </button>

                      <a
                        href={cert.imageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md border px-3.5 text-xs font-medium"
                        style={{
                          borderColor: 'rgba(255, 255, 255, 0.28)',
                          backgroundColor: 'rgba(9, 9, 16, 0.92)',
                          color: '#f4f4f5',
                        }}
                      >
                        <ExternalLink size={14} strokeWidth={1.5} />
                        <span>View Certificate</span>
                      </a>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <h3
                    className="line-clamp-2 text-sm font-bold leading-snug sm:text-base"
                    style={{ color: 'var(--bds-text-primary)' }}
                  >
                    {cert.name}
                  </h3>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span
                      className="font-mono-tech text-xs"
                      style={{ color: 'var(--bds-text-secondary)' }}
                    >
                      {cert.company}, {cert.year}
                    </span>

                    {hasImage && cert.imageUrl && isActive && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedCert(cert)
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium sm:hidden"
                        style={{ color: 'var(--bds-color-primary-500)' }}
                      >
                        <Eye size={13} strokeWidth={1.5} />
                        <span>Preview</span>
                      </button>
                    )}
                  </div>
                </div>
                </motion.article>
              </div>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && selectedCert.imageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            style={{ backgroundColor: 'rgba(1, 1, 6, 0.88)' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: EXPO_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-xl border"
              style={{
                borderColor: 'var(--bds-border-active)',
                backgroundColor: 'var(--bds-surface-card)',
              }}
            >
              <div
                className="flex items-center justify-between border-b px-5 py-3.5"
                style={{ borderColor: 'var(--bds-border-subtle)' }}
              >
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--bds-text-primary)' }}>
                    {selectedCert.name}
                  </p>
                  <p className="font-mono-tech text-xs" style={{ color: 'var(--bds-text-muted)' }}>
                    {selectedCert.company}, {selectedCert.year}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs font-medium"
                    style={{
                      borderColor: 'var(--bds-border-subtle)',
                      color: 'var(--bds-text-primary)',
                    }}
                  >
                    <ExternalLink size={14} strokeWidth={1.5} />
                    <span>View Certificate</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate preview"
                    className="flex h-8 w-8 items-center justify-center rounded-md border"
                    style={{
                      borderColor: 'var(--bds-border-subtle)',
                      color: 'var(--bds-text-secondary)',
                    }}
                  >
                    <X size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              <div className="max-h-[78vh] overflow-auto p-4">
                <img
                  src={selectedCert.imageUrl}
                  alt={`${selectedCert.name} — ${selectedCert.company}`}
                  className="mx-auto max-h-[70vh] w-auto rounded-md object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
