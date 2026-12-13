---
name: design-md
description: Use DESIGN.md and the awesome-design-md library (integrations/awesome-design-md/design-md/) to maintain consistent visual tokens, surface hierarchy, and developer-grade UI craft.
---

# DESIGN.md & Awesome Design MD Skill

## Workflow
1. Always read the root `DESIGN.md` and `brand-design-system/tokens/tokens.css` before creating or modifying UI components.
2. When adding a new component pattern (e.g., command bar, pricing table, bento card, footer), inspect relevant references in `integrations/awesome-design-md/design-md/` (especially `supabase/DESIGN.md` and `vercel/DESIGN.md`) for structural proportion and spacing.
3. Enforce `unslop` rules on top of every reference: keep chrome quiet (hairlines + surface steps), use `#10b981` sparingly as the single accent, and never add colored glows or gradient text.
