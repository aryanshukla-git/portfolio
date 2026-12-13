# Design Decision Records (ADR)

This document tracks all formal architectural and aesthetic decisions locked down through interactive grilling sessions.

---

## Status Legend
- 🟢 **Approved**: Fully resolved, locked, and codified.
- 🟡 **Proposed**: Awaiting frontier resolution.
- 🔴 **Superseded**: Replaced by subsequent decision.

---

## Complete ADR Index

| ID | Title | Date | Status | Summary |
| :--- | :--- | :--- | :--- | :--- |
| **ADR-001** | Brand Identity & Core Archetype | 2026-11-26 | 🟢 Approved | **The Pioneer / Minimalist High-Tech** with **Web Application & SaaS Dashboard** focus and **Direct & Concise** voice. |
| **ADR-002** | Color Palette, Dark Mode & Contrast | 2026-11-26 | 🟢 Approved | **Electric Emerald (#10b981)** primary, **Dark-First with Full Parity**, **Compact 14px Density**, and **WCAG AA + AAA Text**. |
| **ADR-003** | Typography Scale & Crisp Geometry | 2026-11-26 | 🟢 Approved | **Plus Jakarta Sans + Inter + JetBrains Mono**, **Crisp Modern Radii (4/6/8/12px)**, and **Translucent Borders with Ambient Glow**. |
| **ADR-004** | Component Anatomy & Interaction States | 2026-11-26 | 🟢 Approved | **Solid Emerald Primary with Glow**, **Translucent Ghost Secondary**, and **2px Emerald Focus Ring with 2px Offset**. |
| **ADR-005** | Token Architecture & Pipeline | 2026-11-26 | 🟢 Approved | Dual format: **W3C Design Tokens JSON (`tokens.json`)** + **Production CSS Custom Properties (`tokens.css`)**. |
| **ADR-006** | Unified Video Engine Architecture & Synchronization | 2026-11-26 | 🟢 Approved | **Hybrid Sacred & High-Tech Modality**, **Dual-Master 9:16 + 16:9 Pipeline**, **Conversational Hindustani (138 WPM)** with **Pure Devanagari**, and **Dynamic Atmospheric Tanpura/Flute Soundscape (-4.5dB Ducking)**. |
| **ADR-007** | Hybrid DESIGN.md, Unslop Chrome & 3D/Motion Web Stack | 2026-12-09 | 🟢 Approved | **Unslop-Strict Chrome** (no colored glows on UI), **Linear/Supabase/Vercel + Pioneer Hybrid `DESIGN.md`**, **React + Vite + TS + Tailwind** in `web/` with **R3F + Motion + AutoAnimate**. |

---

## Approved Decision Records

### [ADR-001] Brand Identity, Archetype & Touchpoint Scope
- **Date**: 2026-11-26 | **Status**: 🟢 Approved
- **Decision**: Pioneer Archetype, SaaS Web Dashboard focus, Direct & Concise voice.

### [ADR-002] Color Palette, Dark-First Parity & Contrast Standards
- **Date**: 2026-11-26 | **Status**: 🟢 Approved
- **Decision**: Electric Emerald primary (`#10b981`), Dark-first zinc/obsidian palette (`#09090b` canvas, `#18181b` card), Compact 14px density with 36px table rows, WCAG 2.1 AA with AAA text contrast.

### [ADR-003] Typography Scale & Crisp Geometry
- **Date**: 2026-11-26 | **Status**: 🟢 Approved
- **Decision**: Plus Jakarta Sans (Headings) + Inter (Body) + JetBrains Mono (Metrics). Crisp Modern Radii: 4px inputs, 6px buttons, 8px cards, 12px modals.

### [ADR-004] Component Anatomy & Interactive Focus States
- **Date**: 2026-11-26 | **Status**: 🟢 Approved
- **Decision**: Solid Emerald Primary with glow, Translucent Ghost Secondary, 2px Electric Emerald focus ring with 2px offset.

### [ADR-005] Token Architecture & Production Pipeline
- **Date**: 2026-11-26 | **Status**: 🟢 Approved
- **Decision**: Codified in dual format: W3C `tokens/tokens.json` and CSS Custom Properties `tokens/tokens.css`.

### [ADR-006] Unified Video Engine Architecture & Synchronization
- **Date**: 2026-11-26 | **Status**: 🟢 Approved
- **Context**: Synchronize HyperFrames (HTML-to-video), Cinematic Film (2.5D camera glide), Cinematic Devotional (golden lighting), Hindi NLP, and YouTube Research into a unified video creation engine.
- **Decision**:
  1. **Primary Modality**: **Hybrid Sacred & High-Tech** — Cinematic Devotional engine handles spiritual, scriptural, and narrative storytelling; HyperFrames engine handles tech launch trailers, kinetic typography, and motion explainers.
  2. **Multi-Aspect Dual Master**: Single script simultaneously generates **9:16 Vertical Master (1080x1920)** for Shorts/Reels and **16:9 Landscape Master (1920x1080)** for YouTube long-form.
  3. **Linguistic Standard**: **Conversational Hindustani** at a calibrated **138 WPM**, rendered in **Pure Devanagari Typography** (`Mukta` + `Noto Sans Devanagari`) with Radiant Gold (`#FFD700`) verse accents.
  4. **Audio Architecture**: **Dynamic Atmospheric Soundscape** — Subtle continuous Tanpura and bamboo flute harmonic bed with modern cinematic swells, automatically sidechain-ducked by **-4.5 dB** during narration.
