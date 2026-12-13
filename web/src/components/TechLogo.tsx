import { BarChart3, Brain, Cpu, Database, Terminal } from 'lucide-react'

export function OfficialTechLogo({
  name,
  className = 'h-5 w-5 shrink-0',
}: {
  name: string
  className?: string
}) {
  const key = name.toLowerCase()

  if (key.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#3776AB"
          d="M11.9 2C6.8 2 7.1 4.2 7.1 4.2v2.3h4.9v.7H5.1S2 6.8 2 11.9c0 5.1 2.7 4.9 2.7 4.9h1.6v-2.4s-.1-2.7 2.7-2.7h4.8s2.6.1 2.6-2.5V4.6S16.8 2 11.9 2zm-2.6 1.5c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c5.1 0 4.8-2.2 4.8-2.2v-2.3H12v-.7h6.9S22 17.2 22 12.1c0-5.1-2.7-4.9-2.7-4.9h-1.6v2.4s.1 2.7-2.7 2.7h-4.8s-2.6-.1-2.6 2.5v4.6S7.2 22 12.1 22zm2.6-1.5c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z"
        />
      </svg>
    )
  }

  if (key.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="2.5" fill="#F7DF1E" />
        <path
          fill="#000"
          d="M13.3 17.4c.4.7 1 1.2 1.9 1.2.8 0 1.4-.4 1.4-1 0-.7-.5-.9-1.5-1.3l-.5-.2c-1.4-.6-2.4-1.4-2.4-3 0-1.5 1.1-2.6 2.9-2.6 1.3 0 2.2.4 2.8 1.6l-1.5 1c-.3-.6-.7-.8-1.3-.8-.6 0-1 .4-1 .8 0 .6.4.8 1.3 1.2l.5.2c1.7.7 2.7 1.5 2.7 3.2 0 1.8-1.4 2.8-3.3 2.8-1.9 0-3-.9-3.6-2l1.6-1.1zm-5.9.2c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.6h1.9v6.7c0 2-1.2 2.9-2.9 2.9-1.5 0-2.4-.8-2.9-1.7l1.7-1z"
        />
      </svg>
    )
  }

  if (key.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <g fill="none" stroke="#61DAFB" strokeWidth="1.2">
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </g>
      </svg>
    )
  }

  if (key.includes('html5')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
        <path
          fill="#FFF"
          d="M12 17.5l-3.6-1-.2-2.6h2l.1 1.2 1.7.5 1.7-.5.2-2.1H7.9L7.4 6.5h9.2l-.2 2H9.6l.2 2.3h6.4l-.6 5.7-3.6 1z"
        />
      </svg>
    )
  }

  if (key.includes('css3')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
        <path
          fill="#FFF"
          d="M12 17.5l-3.6-1-.2-2.6h2l.1 1.2 1.7.5 1.7-.5.2-2.1H8.4l-.2-2h5.9l.2-2.3H7.4l-.2-2h9.6l-.8 9.8-4 1z"
        />
      </svg>
    )
  }

  if (key.includes('django')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#092E20" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#44B78B"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          dj
        </text>
      </svg>
    )
  }

  if (key.includes('git') && !key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#F05032"
          d="M21.6 11.2l-8.8-8.8a1.2 1.2 0 0 0-1.7 0L9.2 4.3l2.3 2.3a1.4 1.4 0 0 1 1.8 1.8l2.2 2.2a1.4 1.4 0 1 1-.8.8l-2-2v5.4a1.4 1.4 0 1 1-1.2 0V9.3a1.4 1.4 0 0 1-.8-1.8L8.4 5.2 2.4 11.2a1.2 1.2 0 0 0 0 1.7l8.8 8.8a1.2 1.2 0 0 0 1.7 0l8.7-8.7a1.2 1.2 0 0 0 0-1.8z"
        />
      </svg>
    )
  }

  if (key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    )
  }

  if (key === 'c' || key === 'c++') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
        <text
          x="12"
          y="15"
          textAnchor="middle"
          fill="#FFF"
          fontSize="8"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          {name}
        </text>
      </svg>
    )
  }

  if (key.includes('sql') || key.includes('schema')) {
    return <Database size={18} strokeWidth={1.8} style={{ color: '#f59e0b' }} className="shrink-0" />
  }

  if (key.includes('power bi') || key.includes('excel') || key.includes('data')) {
    return <BarChart3 size={18} strokeWidth={1.8} style={{ color: '#F2C811' }} className="shrink-0" />
  }

  if (key.includes('machine') || key.includes('ml') || key.includes('ai')) {
    return <Brain size={18} strokeWidth={1.8} style={{ color: '#34d399' }} className="shrink-0" />
  }

  if (key.includes('control') || key.includes('monitoring')) {
    return <Cpu size={18} strokeWidth={1.8} style={{ color: '#38bdf8' }} className="shrink-0" />
  }

  return <Terminal size={18} strokeWidth={1.8} style={{ color: '#10b981' }} className="shrink-0" />
}
