---
name: motion-choreography
description: Choreograph React UI transitions, scroll-linked reveals, and shared layout animations using motion/react (Motion).
---

# Motion Choreography Skill

Upstream reference: `integrations/motion/`

## Rules & Patterns
1. **Import**: Import from `motion/react` (`motion`, `AnimatePresence`, `MotionConfig`, `useScroll`, `useTransform`, `useReducedMotion`).
2. **Global Reduced Motion**: Wrap the app root in `<MotionConfig reducedMotion="user">`.
3. **Easing & Timing**:
   - Use crisp expo-out curves `[0.22, 1, 0.36, 1]` (`0.35s`–`0.55s`) for entrances and `0.15s`–`0.2s` for micro-interactions.
   - Avoid springy bounce or continuous idle wobble/floating loops on UI cards (`unslop` + `motion-doctrine`).
4. **Shared Layout**: Use `layoutId` on active filter/navigation indicators so the highlight glides smoothly between tabs.
5. **Scroll Reveals**: Use `initial={{ opacity: 0, y: 16 }}` + `whileInView={{ opacity: 1, y: 0 }}` + `viewport={{ once: true, amount: 0.2 }}`.
