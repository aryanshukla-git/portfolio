# DESIGN.md — Pioneer Hybrid Design System

> **Source of Truth** for all UI, 3D, and motion decisions across the portfolio.
> Synthesizes [brand-design-system/tokens/tokens.css](brand-design-system/tokens/tokens.css) (Pioneer), `awesome-design-md` (Supabase / Vercel / Linear developer craft), and `unslop` anti-slop discipline.

---

## 1. Visual Direction & Character

- **Product**: Design-engineered portfolio & interactive showcase (`web/`) demonstrating 3D WebGL, choreographed motion, and production-grade UI systems.
- **Character**: `calm, exact, tactile` — never "sleek", "magical", or "AI-powered".
- **World**: Precision instruments and darkroom architecture — matte obsidian surfaces, 1px hairline dividers, and a single calibrated emerald indicator.
- **One Bright Element**: All chromatic richness, specular light, and depth live inside the **Hero 3D React Three Fiber artifact** (obsidian & emerald precision geometry). Everything around it is quiet chrome.
- **Signature Detail**: A crisp `1px` hairline grid with monospace technical indices (`01`, `02`, `03`) and a calibrated `#10b981` status dot.

---

## 2. Color & Surface Tokens (Dark-First with Light Parity)

| Role | Dark Mode (`:root`) | Light Mode (`[data-theme="light"]`) | Usage |
| :--- | :--- | :--- | :--- |
| **Canvas (`--bds-surface-bg`)** | `#09090b` | `#fafafa` | Page background |
| **Card (`--bds-surface-card`)** | `#18181b` | `#ffffff` | Surface cards, panels |
| **Elevated (`--bds-surface-elevated`)** | `#27272a` | `#f4f4f5` | Hover rows, active tabs |
| **Hairline (`--bds-border-subtle`)** | `rgba(255,255,255,0.08)` | `#e4e4e7` | 1px structural borders |
| **Active Border (`--bds-border-active`)** | `rgba(255,255,255,0.20)` | `#d4d4d8` | Focused / hovered borders |
| **Text Primary** | `#f4f4f5` | `#09090b` | Headlines, key values |
| **Text Secondary** | `#a1a1aa` | `#52525b` | Body copy, descriptions |
| **Text Muted** | `#71717a` | `#71717a` | Meta, timestamps, indices |
| **Accent Primary** | `#10b981` (Hover: `#059669`) | `#10b981` | Single accent for primary CTA / active marker |
| **Accent Soft** | `#34d399` | `#059669` | Subtle text highlight / 3D rim light |

### Unslop & Premium Hero Chrome Rules
- **NO** colored glows, neon shadows, or `box-shadow` halos on buttons or cards. Depth comes from surface steps (`#09090b` → `#18181b` → `#27272a`) and `1px` hairlines.
- **NO** purple/blue gradients, gradient text, radial color blobs, or emoji icons.
- **NO** arrows on every button, middle dots (`·`) between words, unnecessary numbered section eyebrows (`01 /`), or decorative status dots.
- **Whitespace over cards**: Use typography, alignment, and subtle dividers for text/resume sections instead of boxing every element in a card.
- **One Clear CTA & Selective Motion**: Hero uses one primary CTA, one directional light source in 3D, four corner specifications, and one subtle animation (slow 3D float/tilt); avoid `whileInView` animations on every static section.
- **Icons**: `lucide-react` only where functionally needed, `16px`, `strokeWidth={1.5}`, inheriting secondary/muted text color.

---

## 3. Typography & Copy

- **Headings**: `Plus Jakarta Sans` (weights `500` and `600` only; tight tracking `-0.03em` on display).
- **Body**: `Inter` (weights `400` and `500`; `14px`–`16px` base).
- **Technical / Indices**: `JetBrains Mono` (`12px`–`13px`, `tabular-nums`).
- **Sentence case everywhere** — no `ALL CAPS` wide-tracked section labels, no exclamation marks, no hype words (`supercharge`, `seamless`, `magic`, `revolutionize`), and no trailing periods on headlines/buttons/labels.

---

## 4. Spatial Grid & Radii

- **4px Base Grid**: Every margin, padding, gap, and height is a multiple of `4px`.
- **Radii**: `4px` (inputs/tags), `6px` (buttons), `8px` (cards), `12px` (modals/feature frames).
- **Control Heights**: `36px` standard buttons/filters, `44px` hero CTAs.

---

## 5. 3D & Motion Architecture

1. **`@react-three/fiber` + `@react-three/drei` (3D Focal Layer)**:
   - Renders only in the Hero canvas (and optional isolated showcase frames) with `dpr={[1, 2]}`, clean `Environment`/rim lighting, and pointer-reactive damping.
   - Respects `prefers-reduced-motion` (freezes rotation to a calm static angle).
2. **`motion` (`motion/react`) (Choreography Layer)**:
   - Page/section entrance reveals (`viewport={{ once: true, amount: 0.2 }}`), shared `layoutId` tab underlines, and tactile press feedback (`scale: 0.98`).
   - Uses crisp expo/quintic easing (`[0.22, 1, 0.36, 1]`) — no bouncy/floaty idle loops.
3. **`@formkit/auto-animate` (DOM List Layer)**:
   - Attached via `useAutoAnimate()` to filterable project grids, tag lists, and interactive drawers for zero-config add/remove/reorder transitions.
