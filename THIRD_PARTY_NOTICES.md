# Third-Party Notices

Only3UI incorporates, vendors, and adapts MIT-licensed optical rendering modules and UI components from the following open-source projects.

## 1. Liquid Glass UI (`bilalgursen/liquid-glass`)
- **Repository:** https://github.com/bilalgursen/liquid-glass
- **Documentation:** https://liquidglass.onemorethink.dev/docs
- **License:** MIT License (`src/vendor/liquid-glass/LICENSE`)
- **Copyright:** Copyright (c) 2026 Bilal Abdullah Gürşen
- **Vendored verbatim (`src/vendor/liquid-glass/`, 41 files):**
  - Complete kit including `engine.ts`, `dom-snapshot.ts`, `glass-layer.tsx`, `glass-lens.tsx`, `glass-popup.tsx`, `glass-gather.ts`, `glass-sweep.ts`, `glass-wave-model.ts`, `glass-wave-renderer.ts`, `glass-button.tsx`, `glass-action-button.tsx`, `glass-tabs.tsx`, `glass-badge.tsx`, `glass-slide-to-confirm.tsx`, `glass-card.tsx`, `glass-button-group.tsx`, `glass-dropdown-menu.tsx`, `glass-popover.tsx`, `glass-menu.tsx`, `glass-dialog.tsx`, `glass-accordion.tsx`, `glass-toast.tsx`, `glass-date-reel.tsx`, `glass-carousel.tsx`, `glass-counter.tsx`, `glass-input.tsx`, `glass-search.tsx`, `glass-select.tsx`, and `controls/` (`Switch`, `RangeSlider`, `Checkbox`, `Icon`, `shared`, and `controls/glass/*`).
  - Upstream attributions noted inside `bilalgursen/liquid-glass` source headers:
    - **glimm** (https://glimm.dev, MIT, Noman Ijaz) — `glass-gather.ts` and band sweep timing/curves in `glass-sweep.ts`.
    - **Distortion Waves** (https://libraries.dev/waves, MIT, Jakub Antalik) — `glass-wave-model.ts` and `glass-wave-renderer.ts`.
    - **Glisse** (https://github.com/0kzh/glisse, MIT) — `bendMode: 'bezel'` refraction math in `glass-layer.tsx` / `engine.ts`.
- **Adapted subset (`src/core/`):**
  - `engine.ts`, `dom-snapshot.ts`, `glass-layer.tsx`, `glass-lens.tsx`, `glass-counter.tsx`, `glass-slide-to-confirm.tsx`, `glass-badge.tsx`, and `controls/*` wrapped with Only3UI accessibility tokens and Apple macOS 26 system palette.

## 2. `@samasante/liquid-glass` (`samasante/liquid-glass`)
- **Repository:** https://github.com/samasante/liquid-glass
- **License:** MIT License (`src/vendor/samasante-liquid-glass/LICENSE`)
- **Copyright:** Copyright (c) 2026 Sam Asante
- **Vendored verbatim (`src/vendor/samasante-liquid-glass/`):**
  - `Glass.tsx`, `GlassMaterial.tsx`, `GlassSurface.tsx`, `displacement.ts`, `glassWebGL.ts`, `interaction.tsx`, `signal.ts`, `index.ts`.
- **Adapted subset (`src/core/`):**
  - `svg-displacement.ts` (rounded-rect signed-distance field displacement map generator for SVG `feDisplacementMap` live-DOM lenses).

## 3. `liquid-glass-react` (`rdev/liquid-glass-react`)
- **Repository:** https://github.com/rdev/liquid-glass-react
- **License:** MIT License (`src/vendor/rdev-liquid-glass/LICENSE`)
- **Copyright:** Copyright 2025 MAX ROVENSKY
- **Vendored verbatim (`src/vendor/rdev-liquid-glass/`):**
  - `index.tsx`, `shader-utils.ts`, `utils.ts`.

## 4. Design & Product References
- **Apple macOS 26 Human Interface Guidelines / Liquid Glass** (https://developer.apple.com/documentation/SwiftUI/Applying-Liquid-Glass-to-custom-views): elevation separation (glass for chrome/navigation/controls; opaque quiet surfaces for prose reading), reduced-transparency solid fallback, and reduced-motion ergonomics.
- **AI4Paper** (https://github.com/lljjcc426/ai4paper): product workflows, reading/reflow/bilingual conventions, and `MakeIcon.swift` folded-page geometry.

## 5. Bundled Runtime Packages
- **React 19** (`^19.1.0`, MIT)
- **@ui-sdk/core** (`^0.1.0-beta.13`) & **@ui-sdk/react** (`^0.1.0-beta.13`) — headless accessible primitives required by vendored `bilalgursen/liquid-glass`
- **KaTeX** (`^0.16.22`, MIT) — offline math typesetting for equations in chat & reflow reader
- **lucide-react** (`^0.511.0`, ISC) — crisp line iconography
- **Tailwind CSS v4** (`^4.1.11`, MIT)
