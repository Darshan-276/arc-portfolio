# A.R.C. — Personal Engineering Interface

A cinematic, responsive engineering portfolio for Darshan Deshmukh, built with Next.js App Router, React and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Use `npm run build` for a production build and `npm start` to serve it.

Portfolio copy and structured content are maintained in `src/content/portfolio.ts`. Unconfigured contact links and education are intentionally empty. The project archive identifies Posture Guard as in development and separates planned behaviors from the current concept.

The homepage experience uses the selected GLB in one persistent client-side React Three Fiber Canvas. The dormant state only enables Initialize after the model's geometry and materials have loaded; the normal-motion power-up targets nine seconds and can be skipped once started. Review `ASSET_CREDITS.md` before deployment and `BUILD_LOG.md` for current verification status.

## Existing reactor assets

- Selected model: `public/models/arc-reactor.glb` (6.8 MB; actual filename in this workspace).
- Blender source: `assets/blender/arc-reactor-working-v2.blend`.

Both existing assets are preserved. The homepage renders the GLB rather than a placeholder; its procedural energy remains separate from the original model. See `BUILD_SPEC.md` and `BUILD_LOG.md` for the Run 02 handoff.
