# Lofi Personal Portfolio — Short Design Doc

## Intent
A calm, warm, lofi-inspired personal portfolio for a Student / Developer that is easy to customize later and pivot toward either **Software Dev** or **AI** without changing layout code.

## Goals
- Warm Night Room default aesthetic with Cozy Day ↔ Night Room toggle.
- Lightweight atmospheric film grain + rain canvas (respects `prefers-reduced-motion`).
- Built-in Web Audio API lofi ambient mini player (soft rain + warm chord progression) with an optional local `.mp3` slot.
- All personal details, projects, skills, journey timeline, and contact links centralized in `src/data/profile.js`.
- Ready for one-click GitHub Pages deployment via GitHub Actions.

## Non-goals
- Heavy 3D/WebGL scenes or copyrighted external audio streams.
- Backend server or database.

## Chosen Approach
**Plan A — Self-contained CSS/SVG + Web Audio API + single profile config**
- Tradeoff: lightweight, zero broken links, zero copyright issues, instant GitHub Pages deployment.
- Custom `.mp3` can still be dropped into `public/audio/` and referenced in `src/data/profile.js`.
