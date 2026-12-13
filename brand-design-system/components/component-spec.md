# UI Component Specifications

---

## 1. Button Hierarchy & States

### Primary Button
- Height: `36px` (`--bds-control-height-md`)
- Background: `var(--bds-color-primary-500)` (`#10b981`)
- Text: `#09090b` (Dark contrast text) or `#ffffff` with bold weight
- Border Radius: `6px` (`--bds-radius-button`)
- Padding: `0 14px`
- Hover: Background `var(--bds-color-primary-600)` with `box-shadow: 0 0 12px var(--bds-color-primary-glow)`
- Focus: `box-shadow: var(--bds-focus-ring)`

### Secondary (Ghost) Button
- Height: `36px`
- Background: `rgba(255, 255, 255, 0.05)`
- Border: `1px solid var(--bds-border-subtle)`
- Text: `var(--bds-text-primary)`
- Hover: Background `rgba(255, 255, 255, 0.10)`, Border `var(--bds-border-active)`

---

## 2. Text Inputs & Form Fields
- Height: `36px`
- Background: `var(--bds-surface-card)` (`#18181b`)
- Border: `1px solid var(--bds-border-subtle)`
- Border Radius: `4px` (`--bds-radius-input`)
- Text: `13px` (`--bds-text-sm`)
- Focus: `box-shadow: var(--bds-focus-ring)`, Border `var(--bds-color-primary-500)`

---

## 3. Data Tables & High-Density Rows
- Row Height: `36px` (`--bds-table-row-height`)
- Header: Text `12px` (`--bds-text-xs`), uppercase, `font-weight: 600`, color `var(--bds-text-muted)`
- Cell Padding: `8px 12px`
- Border: Bottom `1px solid var(--bds-border-subtle)`
- Numeric Cells: `font-family: var(--bds-font-mono)`, `tabular-nums`
