import { Mail, MapPin } from 'lucide-react'
import { AnimatePresence, LayoutGroup, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../config/site'
import LiquidGlassCluster from './LiquidGlassCluster'

const EXPO_OUT = [0.22, 1, 0.36, 1] as const

function GitHubLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function LinkedInLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function PortraitOrb({
  reducedMotion,
}: {
  reducedMotion: boolean
}) {
  const [showAlternate, setShowAlternate] = useState(false)

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => {
      setShowAlternate((prev) => !prev)
    }, 3500)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  return (
    <motion.div
      layoutId={reducedMotion ? undefined : 'hero-about-portrait'}
      transition={{ duration: 0.75, ease: EXPO_OUT }}
      className="relative flex items-center justify-center"
    >
      {/* LiquidGlassCluster directly behind the round portrait */}
      <div className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[440px] sm:w-[440px] xl:h-[490px] xl:w-[490px]">
        <LiquidGlassCluster shape="Torus" depth={53} size={82} speed={87} angleX={100} />
      </div>

      <div className="relative z-10 aspect-square w-64 sm:w-[330px] xl:w-[370px]">
        <div className="relative h-full w-full rounded-full p-[5px]">
          <div
            className="oval-spiral-ring pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, #10b981 0deg, rgba(52, 211, 153, 0.55) 75deg, rgba(255, 255, 255, 0.14) 150deg, transparent 220deg, #10b981 300deg, #34d399 360deg)',
            }}
          />
          <div
            className="relative h-full w-full overflow-hidden rounded-full border-2 shadow-2xl"
            style={{
              borderColor: 'var(--bds-surface-bg)',
              backgroundColor: 'var(--bds-surface-card)',
            }}
          >
            <img
              src={siteConfig.profile.images.primary}
              alt={siteConfig.profile.name}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <motion.img
              src={siteConfig.profile.images.alternate}
              alt={`${siteConfig.profile.name} portrait`}
              animate={{ opacity: showAlternate ? 1 : 0 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.9, ease: EXPO_OUT }}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function HeroAboutStage() {
  const aboutRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion() ?? false
  const [titleIndex, setTitleIndex] = useState(0)

  const inAbout = useInView(aboutRef, { amount: 0.35 })

  useEffect(() => {
    if (prefersReduced) return
    const timer = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % siteConfig.profile.titles.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [prefersReduced])

  return (
    <LayoutGroup>
      <div className="border-b" style={{ borderColor: 'var(--bds-border-subtle)' }}>
        {/* 1. HERO SECTION — 50% Left Text / 50% Right Portrait + Glass */}
        <section
          id="home"
          className="mx-auto flex max-w-6xl items-center px-6 py-14 lg:py-20"
        >
          <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="relative z-10 lg:pr-8">
              <h1
                className="text-5xl font-bold tracking-tight sm:text-7xl sm:leading-[1.04]"
                style={{ color: 'var(--bds-text-primary)', letterSpacing: '-0.02em' }}
              >
                {siteConfig.profile.name}
              </h1>

              <div className="mt-5 h-10 overflow-hidden sm:h-12">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={siteConfig.profile.titles[titleIndex]}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease: EXPO_OUT }}
                    className="text-xl font-medium sm:text-3xl"
                    style={{ color: 'var(--bds-color-primary-500)' }}
                  >
                    {siteConfig.profile.titles[titleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-7 flex items-center gap-4">
                <a
                  href={siteConfig.profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5"
                  style={{
                    borderColor: 'var(--bds-border-active)',
                    backgroundColor: 'var(--bds-surface-panel)',
                    color: 'var(--bds-text-primary)',
                  }}
                >
                  <GitHubLogo />
                </a>

                <a
                  href={siteConfig.profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5"
                  style={{
                    borderColor: 'var(--bds-border-active)',
                    backgroundColor: 'var(--bds-surface-panel)',
                    color: '#0a66c2',
                  }}
                >
                  <LinkedInLogo />
                </a>
              </div>
            </div>

            <div className="flex min-h-[360px] items-center justify-center lg:min-h-[440px]">
              {!inAbout && <PortraitOrb reducedMotion={prefersReduced} />}
            </div>
          </div>
        </section>

        {/* 2. ABOUT SECTION — 50% Left Portrait + Glass / 50% Right Heading + Intro */}
        <section
          ref={aboutRef}
          id="about"
          className="mx-auto flex max-w-6xl items-center border-t px-6 py-14 lg:py-20"
          style={{ borderColor: 'var(--bds-border-subtle)' }}
        >
          <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="flex min-h-[340px] items-center justify-center lg:min-h-[440px]">
              {inAbout && <PortraitOrb reducedMotion={prefersReduced} />}
            </div>

            <motion.div
              animate={
                prefersReduced
                  ? undefined
                  : {
                      opacity: inAbout ? 1 : 0,
                      y: inAbout ? 0 : 20,
                    }
              }
              transition={{ duration: 0.5, delay: inAbout ? 0.2 : 0, ease: EXPO_OUT }}
            >
              <div
                className="rounded-xl border p-8 backdrop-blur-md sm:p-10"
                style={{
                  borderColor: 'rgba(226, 232, 240, 0.28)',
                  backgroundColor: 'rgba(15, 19, 30, 0.94)',
                  boxShadow: '0 20px 44px -16px rgba(0, 0, 0, 0.85)',
                }}
              >
                <h2
                  className="text-4xl font-bold tracking-tight sm:text-5xl"
                  style={{ color: 'var(--bds-text-primary)' }}
                >
                  About
                </h2>

                <p
                  className="mt-5 text-base leading-relaxed sm:text-lg"
                  style={{ color: 'var(--bds-text-primary)' }}
                >
                  {siteConfig.profile.summary}
                </p>

                <div
                  className="mt-8 flex flex-wrap items-center gap-6 border-t pt-6 text-sm"
                  style={{
                    borderColor: 'var(--bds-border-subtle)',
                    color: 'var(--bds-text-secondary)',
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={16} strokeWidth={1.5} style={{ color: '#cbd5e1' }} />
                    <span>{siteConfig.profile.location}</span>
                  </span>
                  <a
                    href={`mailto:${siteConfig.profile.email}`}
                    className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
                    style={{ color: 'var(--bds-text-primary)' }}
                  >
                    <Mail size={16} strokeWidth={1.5} style={{ color: '#cbd5e1' }} />
                    <span>{siteConfig.profile.email}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </LayoutGroup>
  )
}
