# A.R.C. Portfolio — Build Spec

## Run 01 scope
Establish the Next.js App Router foundation, shared visual language, responsive single-page structure, typed portfolio content, and handoff notes. This milestone intentionally uses a replaceable CSS reactor study; real model integration and motion work belong to later runs.

## Stack
- Next.js App Router, React, TypeScript
- Lucide React icons
- Custom CSS design tokens and responsive layouts
- No database, CMS, authentication, 3D runtime or animation framework

## Design tokens
Background `#080B12`; panel `#101827`; gunmetal `#1A2635`; arc cyan `#00CFFF`; armor red `#C62D30`; reactor gold `#D7A94E`; primary `#EAF2F8`; muted `#8C9AAA`. Typography uses Space Grotesk, Inter and IBM Plex Mono with system fallbacks.

## Structure
- `src/app`: App Router shell, metadata, page and global visual system.
- `src/content/portfolio.ts`: typed editable source of personal, project, capability, journey, contact and navigation content.
- `public/models/arc-reactor.glb`: existing selected model (actual repository filename).
- `assets/blender/arc-reactor-working-v2.blend`: original working file.

## Content rules
Only supplied identity and Posture Guard concept details are populated. Education, URLs and resume remain unconfigured. Posture Guard's IMU feedback and connected dashboard are explicitly described as planned capabilities.

## Run 02 experience architecture
- `src/components/reactor/ArcReactorExperience.tsx` dynamically loads the client-only experience and mounts one persistent Canvas with the selected GLB, a core-energy mesh, procedural shader disk, two orbital ribbon layers and points.
- Native DOM controls provide initialization, skip, four section links and Journey access. `src/app/page.tsx` retains all original content sections.
- The GLB is loaded at `/models/arc-reactor.glb`, centred from its runtime bounding box, rotated from its authored X/Z presentation plane to face the camera, and lit with neutral, copper and cyan sources. Cached source materials are cloned before their existing emissive materials are animated.
- The normal-motion timeline targets nine seconds: 0–1.5 mechanical awakening, 1.5–3.5 energy accumulation, 3.5–6.5 accretion formation, 6.5–7.5 core ignition, and 7.5–9 camera pullback plus panel/telemetry reveal. Reduced motion shortens this sequence and lowers particle density.
- The animated hero uses a translucent CSS star field and HTML telemetry. The DOM loading status remains outside the R3F Canvas so the Canvas is never replaced during Suspense resolution. See `BUILD_LOG.md` for verification constraints and `ASSET_CREDITS.md` for source attribution.
