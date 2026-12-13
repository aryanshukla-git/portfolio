# Brand Design System Grilling Reference

Use this reference when evaluating decisions for a comprehensive brand design system.

## 1. Brand Archetypes & Positioning Matrix
- **The Outlaw / Rebel**: Disruptive, high contrast, bold typography, unapologetic tone.
- **The Creator**: Expressive, vibrant palettes, inventive layouts, showcase-heavy.
- **The Sage / Expert**: High clarity, neutral palette, serif/clean sans typography, high information density.
- **The Caregiver / Companion**: Warm pastels, friendly rounded geometry, empathetic tone, high accessibility.
- **The Ruler / Prestige**: Monochromatic luxury, deep tones (obsidian, gold, slate), refined letter spacing.

## 2. Token Architecture (W3C Community Group Standard)
```
tokens/
├── color/
│   ├── base.json        # Raw color scales (e.g. blue-50..900)
│   └── semantic.json    # Intent tokens (e.g. surface-primary, text-muted)
├── typography/
│   ├── font-family.json
│   ├── font-size.json
│   └── line-height.json
├── spacing/
│   └── space.json       # 4px / 8px scale steps
└── shape/
    ├── border-radius.json
    └── elevation.json
```

## 3. Accessibility Checklist (WCAG 2.1 AA)
- Normal text contrast >= 4.5:1 against background.
- Large text (>= 18pt or 14pt bold) contrast >= 3.0:1.
- Non-text UI controls and states >= 3.0:1.
- Interactive focus states must have visible indicators with >= 3.0:1 contrast change.
- Do not convey information using color alone (pair icons with text/labels).
