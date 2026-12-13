---
name: auto-animate
description: Add zero-config, smooth DOM layout transitions to dynamic lists, filter grids, tags, and accordions using @formkit/auto-animate.
---

# AutoAnimate Skill

Upstream reference: `integrations/auto-animate/`

## Rules & Patterns
1. **Import**: `import { useAutoAnimate } from '@formkit/auto-animate/react'`
2. **When to Use**:
   - Filterable grids (e.g., project cards filtering by category).
   - Dynamic tag lists, toast stacks, and accordion expansions.
3. **When NOT to Use**:
   - Do not combine `useAutoAnimate` on the exact same DOM node that has Framer/Motion `layout` props — let `AutoAnimate` own list add/remove/reorder containers, and let `motion` own page/section choreography and shared `layoutId` tabs.
4. **Reduced Motion**: `@formkit/auto-animate` automatically respects `prefers-reduced-motion: reduce`.
5. **Options**: Keep duration crisp (`{ duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }`) to match `DESIGN.md`.
