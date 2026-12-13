import { Award, BookOpen, ShieldCheck, Users } from 'lucide-react'
import { siteConfig } from '../config/site'

function getAchievementIcon(title: string) {
  if (title.toLowerCase().includes('copyright')) return <ShieldCheck size={20} strokeWidth={1.6} />
  if (title.toLowerCase().includes('secretary') || title.toLowerCase().includes('literature'))
    return <Users size={20} strokeWidth={1.6} />
  return <Award size={20} strokeWidth={1.6} />
}

export function Achievements() {
  return (
    <section
      id="achievements"
      className="border-b py-20 lg:py-28"
      style={{ borderColor: 'var(--bds-border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          className="text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--bds-text-primary)' }}
        >
          Achievements &amp; Research
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Full-Width Featured Conference Research Paper Card */}
          <article
            className="flex flex-col justify-between rounded-2xl border p-8 backdrop-blur-md transition-transform duration-200 hover:-translate-y-1 sm:p-10 md:col-span-2"
            style={{
              borderColor: '#8b5cf6',
              backgroundColor: 'rgba(17, 15, 32, 0.94)',
              boxShadow: '0 20px 42px -16px rgba(139, 92, 246, 0.32)',
            }}
          >
            <div>
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: 'rgba(139, 92, 246, 0.5)',
                    backgroundColor: 'rgba(1, 1, 6, 0.65)',
                    color: '#a78bfa',
                  }}
                >
                  <BookOpen size={20} strokeWidth={1.6} />
                </span>
                <span
                  className="font-mono-tech text-xs font-semibold sm:text-sm"
                  style={{ color: '#a78bfa' }}
                >
                  {siteConfig.research.status}
                </span>
              </div>

              <h3
                className="mt-5 text-2xl font-bold leading-snug sm:text-3xl"
                style={{ color: 'var(--bds-text-primary)' }}
              >
                {siteConfig.research.conference}
              </h3>

              <p
                className="mt-4 max-w-3xl text-base leading-relaxed sm:text-lg"
                style={{ color: 'var(--bds-text-secondary)' }}
              >
                {siteConfig.research.details}
              </p>
            </div>
          </article>

          {/* Big Individual Achievement Cards */}
          {siteConfig.achievements.map((item) => (
            <article
              key={item.title}
              className="flex min-h-[190px] flex-col justify-between rounded-2xl border p-7 backdrop-blur-md transition-transform duration-200 hover:-translate-y-1 sm:p-8"
              style={{
                borderColor: 'rgba(139, 92, 246, 0.34)',
                backgroundColor: 'rgba(16, 15, 28, 0.94)',
                boxShadow: '0 16px 36px -16px rgba(0, 0, 0, 0.85)',
              }}
            >
              <div>
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: 'rgba(139, 92, 246, 0.45)',
                    backgroundColor: 'rgba(1, 1, 6, 0.6)',
                    color: '#a78bfa',
                  }}
                >
                  {getAchievementIcon(item.title)}
                </span>

                <h3
                  className="mt-5 text-lg font-bold leading-snug sm:text-xl"
                  style={{ color: 'var(--bds-text-primary)' }}
                >
                  {item.title}
                </h3>

                <p
                  className="mt-2.5 text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--bds-text-secondary)' }}
                >
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
