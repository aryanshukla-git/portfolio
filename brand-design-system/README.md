# Brand Design System

Welcome to your **Brand Design System** workspace. This repository contains the visual language, design tokens, core guidelines, component specifications, and decision records for your brand.

---

## 📁 Repository Structure

```
brand-design-system/
├── README.md                 # System overview and quick start (this file)
├── GRILL_ME_SESSION.md       # Interactive grilling launcher & round-by-round tracker
├── DECISIONS.md              # Design Decision Records (ADRs) tracking locked choices
├── GLOSSARY.md               # Unified brand vocabulary & token nomenclature
├── tokens/                   # Design token definitions
│   ├── tokens.json           # W3C community standard tokens format
│   └── tokens.css            # Exported CSS custom variables
├── guidelines/               # Brand narrative and visual rules
│   └── brand-guidelines.md   # Archetype, logo usage, color harmony, typography
└── components/               # UI components & interaction states
    └── component-spec.md     # Buttons, inputs, cards, badges, dialogs
```

---

## ⚡ Using `/grill-me` With This System

The **`grill-me`** skill is installed and connected to this workspace. It acts as an adversarial design director to stress-test your brand ideas, extract hidden assumptions, and eliminate ambiguity before assets or code are produced.

### How to trigger a Grilling Session:
1. Type `/grill-me` in the chat or say:
   > *"Grill me on my brand design system"*
2. The agent will read `GRILL_ME_SESSION.md` and present **Round 1 (Brand Foundation & Archetype)** questions with recommended answers.
3. Reply with:
   - `"Approve recommended answers"` to accept all recommendations in one go, or
   - Custom adjustments (e.g., `"Q1: B, Q2: A, rest recommended"`).
4. The agent steps through the design tree round-by-round.
5. Once all decisions are locked, they are automatically logged in [DECISIONS.md](file:///c:/Users/thear/OneDrive/Desktop/clip/brand-design-system/DECISIONS.md) and tokens are updated in [tokens.json](file:///c:/Users/thear/OneDrive/Desktop/clip/brand-design-system/tokens/tokens.json).
