# TTG-I — Titan Triangle Gateway Ideas

A public experimental playground documenting interactive sci-fi exploration, triangular gateway visualization, and speculative transportation concepts.

This repository is part of the creator's public technical portfolio: an evolving record of ideas, experiments, implementation decisions, and lessons learned.

## Project position

- **TTG** is the core Titan Triangle Gateway concept.
- **TTG-I** is the evolving ideas, experiments, and visualization collection.
- This repository is an independent lab. It is not yet embedded into Navid.win.
- Visual effects are illustrative. They do not demonstrate real magnetic confinement, spacetime manipulation, wormholes, or faster-than-light travel.

## First experiment: Triad Configuration

The first prototype includes:
- A lightweight Three.js scene with a triangular gateway frame.
- Three vertex nodes, an inner field ring, ambient particles, and a star field.
- Pointer drag to rotate and scroll to approach/recede.
- Click the gateway to toggle its illustrative active state.
- LocalStorage persistence for the experiment state across browser sessions on the same browser/device.
- Responsive layout and a reduced rendering pixel ratio for modest GPU use.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Research tracks

1. **Geometry & structure** — triangular frame, modular rails, vertex nodes, field boundaries.
2. **Field visualization** — interacting field lines, magnetic catchers, stabilization and feedback.
3. **Energy model** — input/output accounting, solar support assumptions, losses, thermal constraints.
4. **Transport concepts** — docking, shuttle assistance, route geometry, and speculative shortcut models.
5. **Persistence & simulation** — saved experiment parameters, reproducible scenarios, exportable state.
6. **Validation** — clearly separate established physics, engineering estimates, hypotheses, and fiction.

## Architecture

- Vite for local development and static production builds.
- Three.js for browser-side rendering.
- LocalStorage for the first small persistence layer.
- No account system, backend, analytics, or external 3D assets in the initial prototype.

The app can be deployed to Vercel or Cloudflare Pages without depending on either platform's proprietary runtime.

## Roadmap

- [x] Initial interactive gateway scene
- [x] Drag rotation and scroll zoom
- [x] Local state persistence
- [ ] Field-line shader and node interaction
- [ ] Gateway approach / transit sequence
- [ ] Experiment parameter panel
- [ ] IndexedDB scenario history and JSON export
- [ ] Navid.win TTG submenu integration (separate reviewed change)

## Evidence discipline

Every future research note should distinguish established science, engineering questions, hypotheses, speculative concepts, and fictional visualization. Visual animation and UI readouts are not measurements or evidence of physical feasibility.


## Place Signature and fieldwork

The proposed Place Signature v0.1 separates visit conditions (including UV and air quality), habitat observations, access and permissions, and non-actionable neutrino/particle-physics context.

- [Place Signature specification](docs/PLACE-SIGNATURE.md)
- [Reconnaissance Probe concept](docs/RECONNAISSANCE-PROBE.md) — scout-first planetary survey and low-impact Earth-scale field analogue.
- [Field Observation Protocol](docs/FIELD-OBSERVATION-PROTOCOL.md)
- [Place Signature JSON Schema](docs/place-signature.schema.json)

These are research and design artifacts, not yet integrated into Navid.win or a live field-planning service.
