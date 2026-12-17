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

## Later milestones
Run 02 should isolate a client-side React Three Fiber reactor component, load `/models/arc-reactor.glb`, and replace only `ReactorPlaceholder` within the hero visual. Keep the source GLB and Blender file intact. Confirm scale, orientation, materials, camera framing and mobile performance before adding power-up effects.
