import { Calendar } from 'lucide-react'
import { siteConfig } from '../config/site'

export function Education() {
  return (
    <section
      id="education"
      className="border-b py-20 lg:py-28"
      style={{ borderColor: 'var(--bds-border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          className="text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--bds-text-primary)' }}
        >
          Education
        </h2>

        <div
          className="mt-10 space-y-6 border-l-2 pl-6 sm:pl-8"
          style={{ borderColor: '#0ea5e9' }}
        >
          {siteConfig.education.map((edu) => (
            <article
              key={edu.degree}
              className="relative rounded-xl border p-6 backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
              style={{
                borderColor: 'rgba(14, 165, 233, 0.45)',
                backgroundColor: 'rgba(11, 18, 32, 0.94)',
                boxShadow: '0 16px 36px -14px rgba(0, 0, 0, 0.85)',
              }}
            >
              <span
                className="absolute -left-[33px] top-7 h-3.5 w-3.5 rounded-full border-2 sm:-left-[41px]"
                style={{
                  borderColor: '#0ea5e9',
                  backgroundColor: '#0ea5e9',
                }}
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium sm:text-sm"
                  style={{ color: '#38bdf8' }}
                >
                  <Calendar size={14} strokeWidth={1.8} />
                  <span>{edu.period}</span>
                </span>

                <span
                  className="font-mono-tech rounded-md border px-2.5 py-0.5 text-xs font-medium"
                  style={{
                    borderColor: 'var(--bds-border-active)',
                    backgroundColor: 'rgba(1, 1, 6, 0.6)',
                    color: 'var(--bds-text-primary)',
                  }}
                >
                  {edu.score}
                </span>
              </div>

                <h3
                  className="mt-3 text-lg font-bold leading-snug sm:text-xl"
                  style={{ color: 'var(--bds-text-primary)' }}
                >
                  {edu.degree}
                  {edu.specialization ? ` — ${edu.specialization}` : ''}
                </h3>

              <p
                className="mt-2 text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--bds-text-secondary)' }}
              >
                {edu.institution}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
