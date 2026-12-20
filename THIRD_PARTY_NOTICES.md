# Third-Party Notices

Only3UI incorporates and adapts MIT-licensed optical rendering modules from the following open-source projects.

## 1. Liquid Glass UI (`bilalgursen/liquid-glass`)
- **Repository:** https://github.com/bilalgursen/liquid-glass
- **License:** MIT License
- **Copyright:** Copyright (c) 2026 Bilal Abdullah Gürşen
- **Adapted files:**
  - `src/core/engine.ts` (shared WebGL2 renderer, rounded-rect refraction shader, spring physics, GLOW/LIGHT rules, gel pull, droplet budding)
  - `src/core/dom-snapshot.ts` (zero-dependency DOM canvas snapshotter)
  - `src/core/glass-layer.tsx` (base glass host layer, `GlassSwap`, `GlassReveal`, `GlassStyles`)
  - `src/core/glass-lens.tsx` (travelling lens for segmented controls)
  - `src/core/glass-counter.tsx` (drum rolling numeric counter)
  - `src/core/glass-slide-to-confirm.tsx` (WebGL2 velocity-stretch slide-to-confirm lens track)
  - `src/core/glass-badge.tsx` (WebGL2 refractive flowing-text badge)
  - `src/core/controls/*` (dedicated WebGL2 control runtime, spring physics, refraction map & tokens)

## 2. `@samasante/liquid-glass` (`samasante/liquid-glass`)
- **Repository:** https://github.com/samasante/liquid-glass
- **License:** MIT License
- **Copyright:** Copyright (c) 2026 Sam Asante
- **Adapted files:**
  - `src/core/svg-displacement.ts` (rounded-rect signed-distance field displacement map generator for SVG `feDisplacementMap` live-DOM lenses)

## 3. Additional Design References
- **`rdev/liquid-glass-react`** (https://github.com/rdev/liquid-glass-react): reference for chromatic aberration and SVG displacement ergonomics.
- **Apple macOS 26 Human Interface Guidelines / Liquid Glass** (https://developer.apple.com/documentation/SwiftUI/Applying-Liquid-Glass-to-custom-views): reference for elevation separation (glass strictly for chrome/navigation/controls; opaque quiet surfaces for prose reading), reduced-transparency solid fallback, and reduced-motion ergonomics.
- **AI4Paper** (https://github.com/lljjcc426/ai4paper): product workflows, reading/reflow/bilingual conventions, and `MakeIcon.swift` folded-page geometry.

## 4. Bundled Runtime Packages
- **React 19** (MIT)
- **KaTeX** (MIT) — offline math typesetting for equations in chat & reflow reader
- **lucide-react** (ISC) — crisp line iconography
- **Tailwind CSS v4** (MIT)
