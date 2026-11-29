# KERA — The Fallen Lord (prototype)

Dark fantasy 3D RPG portfolio. Next.js + React Three Fiber + Tailwind.

- Install: `npm install`
- Dev: `npm run dev` then open http://localhost:3000
- Prod: `npm run build && npm start`
- Static export (e.g. GitHub Pages): `GITHUB_PAGES=true npm run build` → `out/`

Controls: WASD move, Shift run, drag mouse to look, E interact, Esc menu.

Edit content: `src/data/portfolio.ts` (everything marked PLACEHOLDER is fake). Put your CV at `public/cv.pdf`.
Replace the knight: swap `Knight` in `src/components/world/World.tsx` with a `useGLTF('/models/kera.glb')` model.
Assets: none external; all geometry is procedural.
