import { Briefcase, Maximize2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { type InternshipItem, siteConfig } from '../config/site'

const EXPO_OUT = [0.22, 1, 0.36, 1] as const

export function Internship() {
  const [selectedInternship, setSelectedInternship] = useState<InternshipItem | null>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedInternship(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <section
      id="internship"
      className="border-b py-20 lg:py-28"
      style={{ borderColor: 'var(--bds-border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          className="text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--bds-text-primary)' }}
        >
          Internship &amp; Experience
        </h2>

        <div className="mt-10 space-y-8">
          {siteConfig.internships.map((item) => (
            <article
              key={item.role}
              className="overflow-hidden rounded-2xl border border-l-4 p-6 backdrop-blur-md sm:p-10"
              style={{
                borderColor: 'rgba(245, 158, 11, 0.42)',
                borderLeftColor: '#f59e0b',
                backgroundColor: 'rgba(18, 16, 26, 0.94)',
                boxShadow: '0 22px 46px -16px rgba(0, 0, 0, 0.88)',
              }}
            >
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                {/* Main Visual: Internship Certificate Displayed Prominently */}
                {item.certificateUrl && (
                  <div className="lg:col-span-5">
                    <button
                      type="button"
                      onClick={() => setSelectedInternship(item)}
                      aria-label={`Enlarge ${item.role} certificate`}
                      className="group relative w-full overflow-hidden rounded-xl border text-left"
                      style={{
                        borderColor: 'rgba(245, 158, 11, 0.4)',
                        backgroundColor: 'var(--bds-surface-bg)',
                      }}
                    >
                      <img
                        src={item.certificateUrl}
                        alt={`${item.role} — ${item.organization}`}
                        className="aspect-[4/3] w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium backdrop-blur-sm"
                        style={{
                          borderColor: 'rgba(245, 158, 11, 0.45)',
                          backgroundColor: 'rgba(1, 1, 6, 0.84)',
                          color: '#fbbf24',
                        }}
                      >
                        <Maximize2 size={13} strokeWidth={1.6} />
                        <span>View full certificate</span>
                      </span>
                    </button>
                  </div>
                )}

                {/* Internship Details */}
                <div className={item.certificateUrl ? 'lg:col-span-7' : 'lg:col-span-12'}>
                  <div
                    className="flex flex-col justify-between gap-3 border-b pb-5 sm:flex-row sm:items-center"
                    style={{ borderColor: 'var(--bds-border-subtle)' }}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
                        style={{
                          borderColor: 'rgba(245, 158, 11, 0.5)',
                          backgroundColor: 'rgba(1, 1, 6, 0.65)',
                          color: '#fbbf24',
                        }}
                      >
                        <Briefcase size={18} strokeWidth={1.6} />
                      </span>
                      <div>
                        <h3
                          className="text-xl font-bold sm:text-2xl"
                          style={{ color: 'var(--bds-text-primary)' }}
                        >
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base" style={{ color: 'var(--bds-text-secondary)' }}>
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <span
                      className="font-mono-tech w-fit shrink-0 rounded-md border px-3 py-1 text-xs font-medium"
                      style={{
                        borderColor: 'rgba(245, 158, 11, 0.4)',
                        backgroundColor: 'rgba(1, 1, 6, 0.55)',
                        color: '#fbbf24',
                      }}
                    >
                      {item.mode}, {item.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="rounded-lg border p-3.5 text-sm leading-relaxed"
                        style={{
                          borderColor: 'var(--bds-border-subtle)',
                          backgroundColor: 'rgba(1, 1, 6, 0.45)',
                          color: 'var(--bds-text-secondary)',
                        }}
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded-md border px-2.5 py-1 text-xs font-medium"
                        style={{
                          borderColor: 'rgba(245, 158, 11, 0.3)',
                          backgroundColor: 'rgba(1, 1, 6, 0.55)',
                          color: 'var(--bds-text-primary)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedInternship && selectedInternship.certificateUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedInternship(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            style={{ backgroundColor: 'rgba(1, 1, 6, 0.88)' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: EXPO_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-xl border"
              style={{
                borderColor: '#f59e0b',
                backgroundColor: 'var(--bds-surface-card)',
              }}
            >
              <div
                className="flex items-center justify-between border-b px-5 py-3.5"
                style={{ borderColor: 'var(--bds-border-subtle)' }}
              >
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--bds-text-primary)' }}>
                    {selectedInternship.role}
                  </p>
                  <p className="font-mono-tech text-xs" style={{ color: 'var(--bds-text-muted)' }}>
                    {selectedInternship.organization}, {selectedInternship.period}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedInternship(null)}
                  aria-label="Close internship certificate preview"
                  className="flex h-8 w-8 items-center justify-center rounded-md border"
                  style={{
                    borderColor: 'var(--bds-border-subtle)',
                    color: 'var(--bds-text-secondary)',
                  }}
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>

              <div className="max-h-[75vh] overflow-auto p-4">
                <img
                  src={selectedInternship.certificateUrl}
                  alt={`${selectedInternship.role} — ${selectedInternship.organization}`}
                  className="mx-auto max-h-[68vh] w-auto rounded-md object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
