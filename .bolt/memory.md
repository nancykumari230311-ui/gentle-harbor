# Project memory

## Product intent & audience

- Vite + React multi-mode calm/fidget web app; existing structure must be preserved across upgrades.
- Modes include a tactile Sandbox (sand drawing), a Jellyfish ambient scene, and ambient audio players (rain, ocean, wind).
- Audience uses it on mobile and desktop; touch-first interaction matters.

## Brand personality & voice

- Serene, gentle, soothing tone; copy describes natural, tactile, cinematic imagery (e.g., "gentle foam wave").

## Visual design & UX direction

- Sandbox: HTML5 canvas with warm grainy procedural sand texture; carved-groove strokes (dark trough + sunlit raised edges + scattered grains). Controls: Stick/Finger tip, Smooth/Rake style, size slider, Reset with animated wave-sweep clear. `touch-action: none` strictly on the canvas only — never body/outer containers; `touch-action: manipulation` on buttons/links.
- Jellyfish scene: Shinkai/Ghibli-inspired underwater backdrop — deep bioluminescent ocean, god rays, floating particles/bubbles; translucent glowing bells with slow pulse physics, swaying tentacles, bioluminescent rim lighting.
- Themes: Astigmatism mode = deep charcoal bg (#1E1F22/#222428) with warm off-white text (#F2EFE9) to avoid halation. Soft Sage and Warm Paper backgrounds deepened (richer muted sage; deeper toasted parchment) while keeping comfortable text contrast. Avoid harsh pure black/white.

## Decisions, constraints & rationale

- **Performance-critical (mobile lag fixes):** Cap canvas devicePixelRatio at 1x on touch screens (1.5x desktop), never following 3x phone density. Sand grain texture pre-rendered once to an offscreen canvas, regenerated only on settled layout changes. Pointer-move handlers must never clear/recomposite the full canvas — paint only new stroke segments incrementally onto the visible + persistent layers.
- **localStorage for sandbox saves only on pointerup/touchend with 500ms debounce; never call toDataURL() inside pointermove/touchmove.**
- **No expensive CSS filters:** avoid backdrop-filter blur, large multi-layer box-shadows, and SVG feGaussianBlur; prefer semi-transparent backgrounds, radial gradients, and opacity layering. Jellyfish is pure CSS animations (compositor-driven, no JS rAF loop) and fully unmounts when not viewed; any Web Audio nodes must pause when its view is inactive.
- Sand drawings persist in-session and across refreshes via localStorage.
- Ambient audio: synthesized Web Audio API procedural generators (filtered pink/brown noise for rain; layered swells + foam hiss for ocean) as primary engine — no external MP3 dependencies. AudioContext unlocks on first user tap (`resume()` if suspended); smooth fade in/out tied to volume sliders; seamless looping.
- Unused old tentacle animation CSS removed after jellyfish rework.

## Open questions & assumptions

- localStorage is assumed acceptable for sand drawing persistence (no cross-device sync).
- Exact theme hex values beyond those specified may need tuning against contrast checks.
- Touch responsiveness fixes applied but not device-tested; awaiting real-device confirmation.