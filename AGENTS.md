# AGENTS.md — Portfolio Workspace Guide

This workspace unifies design tokens, agent skills, video pipelines, and the interactive 3D/Motion web application.

## Repository Map

| Directory | Purpose |
| :--- | :--- |
| `DESIGN.md` | **Primary visual & motion contract** (Pioneer tokens + Supabase/Vercel/Linear craft + Unslop rules). |
| `AGENTS.md` | This file — architecture, build commands, and skill routing for coding agents. |
| `brand-design-system/` | Formal ADRs (`DECISIONS.md`), `GLOSSARY.md`, and W3C/CSS tokens (`tokens/tokens.json`, `tokens/tokens.css`). |
| `web/` | **Portfolio Web App** (React 19, Vite, TypeScript, Tailwind CSS, React Three Fiber, Motion, AutoAnimate). |
| `.agents/skills/` | Active agent skills (including `unslop`, `react-three-fiber`, `motion-choreography`, `auto-animate`, `design-md`, `grill-me`, `hyperframes`, `gravitas`). |
| `integrations/` | Cloned upstream reference repos: `unslop`, `awesome-design-md`, `react-three-fiber`, `motion`, `auto-animate`, `Gravitas`, `OpenMontage`, `VoiceStudio`, `youtube-agent-skill`, `andrej-karpathy-skills`. |

## Web App Commands (`web/`)

On Windows PowerShell where `npm.ps1` execution policy may block `npm`, invoke `npm.cmd`:

```powershell
cd web
npm.cmd install
npm.cmd run dev      # Start Vite dev server
npm.cmd run build    # Type-check (tsc -b) + Vite production build
npm.cmd run preview  # Preview production bundle
```

## Skill Routing for UI & 3D Work

1. **Before designing or editing UI**: Read `DESIGN.md` and `.agents/skills/unslop/SKILL.md`.
2. **When choosing or auditing design patterns**: Consult `.agents/skills/design-md/SKILL.md` and `integrations/awesome-design-md/design-md/`.
3. **When building 3D scenes**: Consult `.agents/skills/react-three-fiber/SKILL.md`.
4. **When choreographing transitions or scroll reveals**: Consult `.agents/skills/motion-choreography/SKILL.md`.
5. **When animating dynamic lists, filters, or accordions**: Consult `.agents/skills/auto-animate/SKILL.md`.
6. **Before making assumptions on new features**: Run `.agents/skills/grill-me/SKILL.md`.
