import { ArrowUp, Check, Copy, Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { siteConfig } from '../config/site'

export function ContactFooter() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`)
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    )
    window.location.href = `mailto:${siteConfig.profile.email}?subject=${mailSubject}&body=${mailBody}`
  }

  return (
    <footer id="contact" className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div
          className="rounded-2xl border p-8 backdrop-blur-md sm:p-10"
          style={{
            borderColor: 'var(--bds-border-active)',
            backgroundColor: 'var(--bds-surface-panel)',
            boxShadow: '0 20px 44px -16px rgba(0, 0, 0, 0.85)',
          }}
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2
                  className="text-3xl font-bold tracking-tight sm:text-4xl"
                  style={{ color: 'var(--bds-text-primary)' }}
                >
                  Contact
                </h2>
                <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--bds-text-secondary)' }}>
                  Open to Software Developer and Full-Stack engineering opportunities.
                </p>
                <p className="mt-3 font-mono-tech text-xs" style={{ color: 'var(--bds-text-muted)' }}>
                  {siteConfig.profile.location}, {siteConfig.profile.email}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${siteConfig.profile.email}`}
                  className="inline-flex h-10 items-center rounded-md px-5 text-sm font-medium transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--bds-color-primary-500)',
                    color: '#09090b',
                  }}
                >
                  Direct email
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex h-10 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors"
                  style={{
                    borderColor: 'var(--bds-border-subtle)',
                    backgroundColor: 'rgba(1, 1, 6, 0.55)',
                    color: 'var(--bds-text-primary)',
                  }}
                >
                  {copied ? (
                    <Check size={15} strokeWidth={1.5} style={{ color: 'var(--bds-color-primary-500)' }} />
                  ) : (
                    <Copy size={15} strokeWidth={1.5} style={{ color: 'var(--bds-text-secondary)' }} />
                  )}
                  <span>{copied ? 'Copied address' : 'Copy email'}</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  aria-label="Full Name"
                  className="h-11 w-full rounded-lg border px-3.5 text-sm outline-none"
                  style={{
                    borderColor: 'var(--bds-border-subtle)',
                    backgroundColor: 'rgba(1, 1, 6, 0.6)',
                    color: 'var(--bds-text-primary)',
                  }}
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className="h-11 w-full rounded-lg border px-3.5 text-sm outline-none"
                  style={{
                    borderColor: 'var(--bds-border-subtle)',
                    backgroundColor: 'rgba(1, 1, 6, 0.6)',
                    color: 'var(--bds-text-primary)',
                  }}
                />
              </div>

              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject"
                aria-label="Subject"
                className="h-11 w-full rounded-lg border px-3.5 text-sm outline-none"
                style={{
                  borderColor: 'var(--bds-border-subtle)',
                  backgroundColor: 'rgba(1, 1, 6, 0.6)',
                  color: 'var(--bds-text-primary)',
                }}
              />

              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your Message"
                aria-label="Your Message"
                className="w-full rounded-lg border p-3.5 text-sm outline-none"
                style={{
                  borderColor: 'var(--bds-border-subtle)',
                  backgroundColor: 'rgba(1, 1, 6, 0.6)',
                  color: 'var(--bds-text-primary)',
                }}
              />

              <button
                type="submit"
                className="inline-flex h-11 items-center gap-2 rounded-md px-6 text-sm font-medium transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--bds-color-primary-500)',
                  color: '#09090b',
                }}
              >
                <Send size={15} strokeWidth={1.6} />
                <span>Send message</span>
              </button>
            </form>
          </div>
        </div>

        <div
          className="mt-10 flex items-center justify-between gap-4 border-t pt-6 text-xs"
          style={{
            borderColor: 'var(--bds-border-subtle)',
            color: 'var(--bds-text-muted)',
          }}
        >
          <span>
            {siteConfig.profile.name} — {siteConfig.profile.location}
          </span>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors hover:opacity-80"
            style={{
              borderColor: 'var(--bds-border-subtle)',
              backgroundColor: 'var(--bds-surface-panel)',
              color: 'var(--bds-text-primary)',
            }}
          >
            <ArrowUp size={15} strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </footer>
  )
}
