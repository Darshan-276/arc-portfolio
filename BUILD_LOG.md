# A.R.C. Build Log — Run 01

## Completed
- Created a Next.js App Router, React and TypeScript application foundation.
- Implemented the cinematic hero, replaceable reactor placeholder, five anchor navigation panels, and Profile, Projects, Capabilities, Journey and Contact sections.
- Added responsive desktop and mobile structures, shared design tokens, keyboard accessible native links, and active section selection on click.
- Added typed centralized portfolio content and a data-driven Posture Guard archive entry with planned features distinguished.
- Added BUILD_SPEC.md, README.md and this log.
- Preserved the supplied reactor assets. The repository model filename is `public/models/arc-reactor.glb` (not `iron_mans_arc_reactor.glb`).

## Files created
- `package.json`, `tsconfig.json`, `next.config.ts`, `next-env.d.ts`, `.gitignore`
- `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- `src/content/portfolio.ts`
- `BUILD_SPEC.md`, `README.md`, `BUILD_LOG.md`

## Dependencies
- Runtime: Next.js, React, React DOM, Lucide React
- Development: TypeScript and React/Node type definitions
- No 3D or animation dependencies installed in Run 01.

## Commands and verification
- `node --version` → v24.20.0
- `npm --version` → 11.19.0
- `npm install --fetch-timeout=15000 --fetch-retries=0` → blocked: registry DNS lookup failed (`ENOTFOUND registry.npmjs.org`). No dependencies were installed.
- `npx tsc --noEmit`, `npm run build` → not run because dependencies are unavailable.

## Known issues / limits
- Contact URLs, email, resume and education are intentionally unconfigured.
- Skills are categories only; no proficiency claims are invented.
- Google Fonts are loaded from CSS with fallbacks; offline rendering uses local fallbacks. External font requests need network access.
- Production build and runtime remain unverified until npm registry access is available and dependencies are installed.
- Navigation active state updates on click and does not track scroll position.

## Run 02 — Implemented

### Added
- `src/components/reactor/ArcReactorExperience.tsx`: one dynamically loaded client experience, a single persistent R3F Canvas and GLB scene, material/core lighting response, procedural animated annular shader, layered orbital tubes, a compact points particle field, HTML controls, and a scene error boundary.
- `ASSET_CREDITS.md`: supplied Sketchfab source and attribution details.
- Dependency declarations in `package.json` for Fiber, Drei, Three, GSAP and Three.js types.

### Updated
- `src/app/page.tsx`: retains the original content sections and mounts the reactor experience.
- `src/app/globals.css`: experience environment, intro controls, reveal navigation, energy atmosphere, responsive composition and reduced-motion CSS.
- `BUILD_SPEC.md`, `README.md`, `BUILD_LOG.md`.

### Model / animation notes
- Actual model: `public/models/arc-reactor.glb`, 6,821,084 bytes. Blender source untouched.
- GLB internal node/material hierarchy was not inspected in this environment because Three.js tooling could not be installed. The model is auto-centered and normalized from its runtime bounding box; the animation uses restrained whole-assembly axial rotation rather than assumed per-mesh pivots.
- One Canvas and one GLB are mounted; a GSAP timeline ramps shader/light power, scales the canvas and reveals the navigation. The same scene stays mounted on skip and after the reveal.
- Energy uses a procedural GLSL ring surface, two torus layers and 55/110 points (mobile/desktop). Renderer DPR is capped at 1.2 mobile and 1.65 desktop; shadows and post-processing are disabled.
- Reduced motion shortens the activation sequence and CSS transitions; particle count is reduced on mobile. The user can skip after initialization.
- GLB load/WebGL scene errors are logged and caught by an HTML fallback, and the section navigation remains available.

### Dependencies / verification
- Intended versions declared: `@react-three/drei ^10.7.6`, `@react-three/fiber ^9.3.0`, `gsap ^3.13.0`, `three ^0.180.0`, `@types/three ^0.180.0`.
- `npm install three @react-three/fiber @react-three/drei gsap @types/three --fetch-timeout=15000 --fetch-retries=0` failed: `ENOTFOUND registry.npmjs.org`.
- The existing lockfile therefore remains from Run 01 and does not contain the new dependencies. `npm ci` will require registry access after the lockfile is regenerated.
- `npx tsc --noEmit` was attempted and failed with missing module/type errors for the unavailable R3F, Drei, Three and GSAP packages.
- `npm run build` was attempted and failed at module resolution for those same unavailable packages. The application build is not verified.
- Browser interaction, WebGL rendering, camera framing and navigation clicks could not be tested without the dependencies and a running app.

### Limitations / Run 03 handoff
- Restore npm registry access, run `npm install` to materialize and commit a synchronized lockfile, then run `npx tsc --noEmit`, `npm run build`, and inspect desktop/mobile rendering in a WebGL browser.
- Verify model front orientation, visible metallic material detail, scale and framing against the actual loaded GLB. Update alignment only from observed results.
- Current desktop panels occupy the four requested corners; the compact mobile arrangement is corner based and should be visually checked for overlap.
- Run 03 can continue with visual polish and interaction refinements after the above model and runtime checks. Do not treat the unverified visual criteria as passed.

## Run 01 — Original Verification Record

Date: 19 December 2026

- npm install completed successfully.
- Production build completed successfully.
- Next.js version: 15.5.31.
- TypeScript checks passed.
- Lint checks passed.
- Static homepage generation passed.
- Main route successfully prerendered.
- GitHub repository synchronized.

Status: RUN 01 COMPLETE.
Next milestone: RUN 02 — Arc Reactor Cinematic Experience.
