# Brand Design System Glossary

Unified vocabulary, naming conventions, and terminology across design and engineering.

---

## 1. Core Terminology

- **Design Token**: An atomic piece of visual design (a color hex, font size, spacing value) stored as key-value data rather than hardcoded in CSS.
- **Frontier**: In a grilling session, the set of active decisions whose prerequisites are already settled.
- **WCAG AA**: Web Content Accessibility Guidelines Level AA compliance, requiring a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text and UI components.
- **Modular Scale**: A sequence of proportional font sizes derived from multiplying a base size by a constant ratio (e.g., 1.25 for Major Third).

---

## 2. Token Tiering Nomenclature

Tokens in this design system follow a 3-tier structure:

```
[Tier 1: Global / Base]  -->  [Tier 2: Semantic / Alias]  -->  [Tier 3: Component]
color.blue.500                color.primary.base                button.primary.bg
```

1. **Global Tokens (Base)**: Pure raw values with context-neutral names (e.g., `color-blue-500: #3b82f6`, `space-4: 16px`).
2. **Semantic Tokens (System)**: Meaningful names that indicate intent (e.g., `surface-primary`, `text-muted`, `border-focus`, `status-danger`).
3. **Component Tokens (Scoped)**: Scoped directly to a specific UI atom (e.g., `btn-primary-bg`, `card-elevation-hover`).

---

## 3. Brand Voice Dimensions

| Attribute | What We Are | What We Are Not |
| :--- | :--- | :--- |
| **Clarity** | Sharp, direct, legible | Verbose, vague, over-embellished |
| **Tone** | Confident, modern, intelligent | Arrogant, cold, robotic |
| **Energy** | Dynamic, focused, purposeful | Chaotic, distracting, noisy |
