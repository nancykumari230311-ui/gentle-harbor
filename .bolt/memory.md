# Project memory

## Product intent & audience

- Vite + React multi-mode calm/fidget web app; existing structure must be preserved across upgrades.
- Modes: tactile Sandbox (sand drawing), Jellyfish ambient scene, ambient audio players (rain, ocean, wind), Calm Mode, and Action Cards (short guided lines per struggle, with audio readout).
- Audience uses it on mobile and desktop; touch-first interaction matters. Home screen tagline ethos: "Zero clutter. Instant calm."

## Brand personality & voice

- Serene, gentle, soothing tone; copy uses natural, tactile, cinematic imagery (e.g., "gentle foam wave").
- Encouraging, direct micro-coaching voice for crisis moments: "You made it through the peak. Ready for 1 tiny step?", "Time to start work now — let's go!" Calm-badge + imperative framing for overwhelm recovery.

## Visual design & UX direction

- Home screen is sacred: completely unchanged, zero clutter, instant calm. New features must be lightweight additions inside existing modes, never new chrome.
- Calm Mode opens with a subtle 3-pill state bar: Overwhelmed | Settling | Grounded (defaults to Overwhelmed). Tapping Grounded shows a calm badge + direct button into Action Cards.
- Action Cards: 4 short guided lines + audio readout button per card; now include a clean "Start 2-Min Micro-Step" button below lines. Timer is plain-text countdown (2:00 → 0:00), zero heavy graphics, no canvas/CSS animation.
- Card exists for struggle: Rejection Spiral / Emotional Flood (4 verbatim user-supplied lines — exempt from the 8-word-per-line guideline; never reword). Tests expect 5 struggles, 2 cards each.
- Sandbox: HTML5 canvas with warm grainy procedural sand texture; carved-groove strokes (dark trough + sunlit raised edges + scattered grains). Controls: Stick/Finger tip, Smooth/Rake style, size slider, Reset with animated wave-sweep clear. `touch-action: none` strictly on canvas only — never body/outer containers; `touch-action: manipulation` on buttons/links.
- Jellyfish scene: Shinkai/Ghibli-inspired underwater backdrop — bioluminescent ocean, god rays, particles/bubbles; translucent glowing bells with slow pulse physics, swaying tentacles, rim lighting.
- Themes: Astigmatism mode = deep charcoal bg (#1E1F22/#222428) with warm off-white text (#F2EFE9) to avoid halation. Soft Sage and Warm Paper backgrounds deepened (richer muted sage; deeper toasted parchment). Avoid harsh pure black/white.

## Decisions, constraints & rationale

- **Home screen and all existing themes, fonts, audio, sandbox, and jellyfish are locked — never modify them when adding features.**
- **Performance-critical (mobile lag fixes):** Cap canvas devicePixelRatio at 1x on touch screens (1.5x desktop). Sand grain texture pre-rendered once to an offscreen canvas, regenerated only on settled layout changes. Pointer-move handlers paint only new stroke segments incrementally — never clear/recomposite the full canvas.
- **Timer pattern:** lightweight `setInterval` countdown preferred for all timers; at 0:00 play a gentle two-note Web Audio chime, show the fixed encouraging message, and speak it via speech synthesis only if audio is already enabled.
- **No expensive CSS filters:** avoid backdrop-filter blur, large multi-layer box-shadows, SVG feGaussianBlur; prefer semi-transparent backgrounds, radial gradients, opacity layering. Jellyfish is pure CSS animations (compositor-driven), fully unmounts when not viewed; its audio pauses when inactive.
- localStorage for sandbox saves only on pointerup/touchend with 500ms debounce; never call toDataURL() inside pointermove/touchmove. Sand drawings persist across refreshes.
- Ambient audio: synthesized Web Audio API procedural generators (filtered pink/brown noise for rain; layered swells + foam hiss for ocean) — no external MP3s. AudioContext unlocks on first user tap (`resume()` if suspended); smooth fades tied to volume sliders; seamless looping.
- Unused old tentacle animation CSS removed after jellyfish rework.
- Test suite updated alongside features (card counts, word-count exemptions for verbatim lines) — keep tests in sync when adding cards/features.

## Open questions & assumptions

- localStorage assumed acceptable for sand drawing persistence (no cross-device sync).
- Exact theme hex values beyond those specified may need tuning against contrast checks.
- Touch responsiveness fixes applied but not device-tested; awaiting real-device confirmation.
- Check-in state (Overwhelmed/Settling/Grounded) is per-session UI state, not persisted — assumed intentional.