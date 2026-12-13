import { Eye, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { type ProjectItem, siteConfig } from '../config/site'

const EXPO_OUT = [0.22, 1, 0.36, 1] as const

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const prefersReduced = useReducedMotion() ?? false
  const total = siteConfig.projects.length

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (paused || Boolean(selectedProject) || prefersReduced) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [paused, selectedProject, prefersReduced, total])

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  return (
    <section
      id="projects"
      className="overflow-hidden border-b py-20 lg:py-28"
      style={{ borderColor: 'var(--bds-border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          className="text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--bds-text-primary)' }}
        >
          Projects
        </h2>

        {/* Centered 3D Carousel Like Certificates — Electric Blue Accent */}
        <div
          className="relative mt-12 h-[370px] sm:h-[390px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          {siteConfig.projects.map((project, idx) => {
            const offset = getOffset(idx)
            const absOffset = Math.abs(offset)
            const isActive = offset === 0
            const repoUrl = project.githubUrl?.trim()

            return (
              <div
                key={project.id}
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
                          x: offset * 300,
                          scale: isActive ? 1 : 0.88,
                          opacity: isActive ? 1 : 0.65,
                        }
                      : {
                          x: offset * 300,
                          y: isActive ? -10 : absOffset * 8,
                          scale: isActive ? 1.08 : 0.85,
                          opacity: isActive ? 1 : 0.68,
                        }
                  }
                  transition={{ duration: 0.68, ease: EXPO_OUT }}
                  style={{
                    borderColor: isActive ? '#3b82f6' : 'rgba(59, 130, 246, 0.25)',
                    backgroundColor: 'rgba(13, 18, 34, 0.95)',
                    boxShadow: isActive
                      ? '0 26px 52px -14px rgba(0,0,0,0.92), 0 0 32px -8px rgba(59, 130, 246, 0.30)'
                      : '0 10px 24px -14px rgba(0,0,0,0.65)',
                  }}
                  className="group flex h-[340px] w-[280px] cursor-pointer flex-col justify-between overflow-hidden rounded-xl border backdrop-blur-md sm:w-[340px]"
                >
                  <div
                    className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b p-3"
                    style={{
                      borderColor: 'var(--bds-border-subtle)',
                      backgroundColor: 'var(--bds-surface-bg)',
                    }}
                  >
                    {project.imageUrl && (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full rounded object-cover"
                      />
                    )}

                    {isActive && (
                      <div
                        className="absolute inset-0 flex items-center justify-center gap-2.5 p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
                        style={{ backgroundColor: 'rgba(1, 1, 6, 0.82)' }}
                      >
                        {project.imageUrl && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedProject(project)
                            }}
                            className="inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-xs font-medium"
                            style={{
                              backgroundColor: '#3b82f6',
                              color: '#ffffff',
                            }}
                          >
                            <Eye size={14} strokeWidth={1.6} />
                            <span>Preview</span>
                          </button>
                        )}

                        {repoUrl ? (
                          <a
                            href={repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex h-9 items-center gap-1.5 rounded-md border px-3.5 text-xs font-medium"
                            style={{
                              borderColor: 'rgba(255, 255, 255, 0.28)',
                              backgroundColor: 'rgba(15, 17, 29, 0.95)',
                              color: '#f4f4f5',
                            }}
                          >
                            <GitHubIcon />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <span
                            className="inline-flex h-9 items-center gap-1.5 rounded-md border px-3.5 text-xs font-medium opacity-60"
                            title="Add githubUrl in site.ts"
                            style={{
                              borderColor: 'rgba(255, 255, 255, 0.2)',
                              backgroundColor: 'rgba(15, 17, 29, 0.85)',
                              color: '#a1a1aa',
                            }}
                          >
                            <GitHubIcon />
                            <span>GitHub</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 items-center justify-between gap-2 p-4">
                    <h3
                      className="line-clamp-2 text-sm font-bold leading-snug sm:text-base"
                      style={{ color: 'var(--bds-text-primary)' }}
                    >
                      {project.title}
                    </h3>

                    {isActive && project.imageUrl && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedProject(project)
                        }}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-medium sm:hidden"
                        style={{ color: '#60a5fa' }}
                      >
                        <Eye size={13} strokeWidth={1.5} />
                        <span>Preview</span>
                      </button>
                    )}
                  </div>
                </motion.article>
              </div>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && selectedProject.imageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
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
                borderColor: '#3b82f6',
                backgroundColor: 'var(--bds-surface-card)',
              }}
            >
              <div
                className="flex items-center justify-between border-b px-5 py-3.5"
                style={{ borderColor: 'var(--bds-border-subtle)' }}
              >
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--bds-text-primary)' }}>
                    {selectedProject.title}
                  </p>
                  <p className="font-mono-tech text-xs" style={{ color: 'var(--bds-text-muted)' }}>
                    {selectedProject.year}
                    {selectedProject.role ? `, ${selectedProject.role}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="flex h-8 w-8 items-center justify-center rounded-md border"
                  style={{
                    borderColor: 'var(--bds-border-subtle)',
                    color: 'var(--bds-text-secondary)',
                  }}
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>

              <div className="max-h-[78vh] overflow-auto p-4">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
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
