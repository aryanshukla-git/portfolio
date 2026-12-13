import {
  BarChart3,
  Brain,
  Code2,
  Database,
  Globe,
  Server,
  Wrench,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { siteConfig } from '../config/site'
import { OfficialTechLogo } from './TechLogo'

const EXPO_OUT = [0.22, 1, 0.36, 1] as const

const CATEGORY_ACCENTS: Record<string, { color: string; glow: string }> = {
  'Programming Languages': { color: '#10b981', glow: 'rgba(16, 185, 129, 0.18)' },
  'Frontend Development': { color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.18)' },
  'Backend Development': { color: '#a78bfa', glow: 'rgba(167, 139, 250, 0.18)' },
  'Database Management': { color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.18)' },
  'AI & Machine Learning': { color: '#34d399', glow: 'rgba(52, 211, 153, 0.18)' },
  'Data Science': { color: '#60a5fa', glow: 'rgba(96, 165, 250, 0.18)' },
  'Development Tools & Technologies': { color: '#f472b6', glow: 'rgba(244, 114, 182, 0.18)' },
}

function getCategoryIcon(category: string) {
  switch (category) {
    case 'Programming Languages':
      return <Code2 size={20} strokeWidth={1.6} />
    case 'Frontend Development':
      return <Globe size={20} strokeWidth={1.6} />
    case 'Backend Development':
      return <Server size={20} strokeWidth={1.6} />
    case 'Database Management':
      return <Database size={20} strokeWidth={1.6} />
    case 'AI & Machine Learning':
      return <Brain size={20} strokeWidth={1.6} />
    case 'Data Science':
      return <BarChart3 size={20} strokeWidth={1.6} />
    default:
      return <Wrench size={20} strokeWidth={1.6} />
  }
}

export function Skills() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const prefersReduced = useReducedMotion() ?? false
  const total = siteConfig.skills.length

  useEffect(() => {
    if (paused || prefersReduced) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, prefersReduced, total])

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  return (
    <section
      id="skills"
      className="overflow-hidden border-b py-20 lg:py-28"
      style={{ borderColor: 'var(--bds-border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          className="text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--bds-text-primary)' }}
        >
          Skills
        </h2>

        {/* Centered 3D Carousel — Active Card Always Centered with Equal Dimensions */}
        <div
          className="relative mt-12 h-[380px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {siteConfig.skills.map((group, idx) => {
            const offset = getOffset(idx)
            const isActive = offset === 0
            const isVisible = Math.abs(offset) <= 2
            const accent = CATEGORY_ACCENTS[group.category] ?? {
              color: '#10b981',
              glow: 'rgba(16, 185, 129, 0.18)',
            }

            if (!isVisible) return null

            return (
              <div
                key={group.category}
                style={{ zIndex: isActive ? 30 : 20 - Math.abs(offset) }}
                className="absolute left-1/2 top-4 -translate-x-1/2"
              >
                <motion.article
                  onClick={() => setActiveIndex(idx)}
                  animate={
                    prefersReduced
                      ? {
                          x: offset * 380,
                          scale: isActive ? 1 : 0.9,
                          opacity: isActive ? 1 : 0.55,
                        }
                      : {
                          x: offset * 380,
                          y: isActive ? -8 : 8,
                          scale: isActive ? 1.06 : Math.abs(offset) === 1 ? 0.86 : 0.74,
                          opacity: isActive ? 1 : Math.abs(offset) === 1 ? 0.65 : 0.3,
                        }
                  }
                  transition={{ duration: 0.65, ease: EXPO_OUT }}
                  style={{
                    borderColor: isActive ? accent.color : 'var(--bds-border-subtle)',
                    backgroundColor: 'var(--bds-surface-panel)',
                    boxShadow: isActive
                      ? `0 24px 48px -14px rgba(0,0,0,0.9), 0 0 32px -6px ${accent.glow}`
                      : '0 10px 24px -14px rgba(0,0,0,0.65)',
                  }}
                  className="flex h-[340px] w-[320px] cursor-pointer flex-col rounded-xl border p-6 backdrop-blur-md sm:w-[380px]"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
                      style={{
                        borderColor: accent.color,
                        color: accent.color,
                        backgroundColor: 'rgba(1, 1, 6, 0.7)',
                      }}
                    >
                      {getCategoryIcon(group.category)}
                    </span>
                    <h3
                      className="text-lg font-bold leading-snug sm:text-xl"
                      style={{ color: 'var(--bds-text-primary)' }}
                    >
                      {group.category}
                    </h3>
                  </div>

                  <div className="mt-5 grid flex-1 grid-cols-2 gap-2.5">
                    {group.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm font-semibold leading-tight"
                        style={{
                          borderColor: 'var(--bds-border-subtle)',
                          backgroundColor: 'rgba(1, 1, 6, 0.65)',
                          color: 'var(--bds-text-primary)',
                        }}
                      >
                        <OfficialTechLogo name={item} className="h-5 w-5 shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
