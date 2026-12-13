---
name: react-three-fiber
description: Build performant, tactile 3D scenes in React using @react-three/fiber and @react-three/drei aligned with DESIGN.md and Unslop rules.
---

# React Three Fiber (R3F) Skill

Upstream reference: `integrations/react-three-fiber/`

## Rules & Patterns
1. **Focal Craft**: Per `DESIGN.md` and `unslop`, the 3D Canvas is the **one bright element** carrying specular light, material depth, and `#10b981` emerald accents. Keep surrounding HTML chrome quiet.
2. **Canvas Setup**:
   - Always set `dpr={[1, 2]}` and `gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}`.
   - Wrap 3D scenes in `<Suspense fallback={null}>` and an ErrorBoundary or graceful fallback.
3. **Animation Loop**:
   - Mutate `mesh.current.rotation` / `position` inside `useFrame((state, delta) => ...)` using `Math.min(delta, 0.05)` and `THREE.MathUtils.damp` — never call `setState` inside `useFrame`.
4. **Accessibility**:
   - Check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` (or `useReducedMotion` from `motion/react`) and pause continuous rotation when reduced motion is preferred.
5. **Cleanup**: Keep geometries/materials memoized or declarative so hot-reloads don't leak WebGL contexts.
