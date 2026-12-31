# The Curiosity Machine — Frontend Changelog

## Current frontend — The Curiosity Machine

See the [setup guide](./FRONTEND_SETUP.md) for launch commands, artwork paths and manual checks.

### Branding and artwork

- Renamed Vismayora to The Curiosity Machine across the navigation, footer, hero, browser title, favicon and npm package. Existing visitors keep their saved theme.
- Replaced the castle and floating islands with an inventor’s workshop and four illustrated inventions. Light mode preserves the artwork’s colours and puts the pale gradient behind the headline. On phones the artwork sits above the text.
- Renamed the four destinations **Clockwork Arcade**, **Curiosity Archive**, **Invention Lab** and **Discovery Deck**. Learn now uses **The Curiosity Files**, **Show All Topics** and **Back to the Machine**.
- Renamed **Rift** to **Surprise Me**. Removed public API, database and Gemini status indicators from the footer and dropped the startup status request.

### World navigation and loading

- Replaced the warp tunnel and animated traveller with a 1.35-second Canvas 2D mechanical iris. The blades close around a brass gear, navigation happens while the screen is covered, and world-coloured sparks accompany the reveal.
- Added a Canvas 2D startup sequence to the workshop hero. The gear turns, gauges rise, tubes glow and sparks follow the painted trails. The animation pauses offscreen or in a hidden tab. Reduced motion keeps the static illustration.
- Animated the book, controller, potion and airship. Pulling the red lever speeds up the gear, lights the tubes and dispenses a discovery ticket. Selecting it opens the matching world and shows the same discovery.
- CSS and Framer Motion handle floating artwork and pointer movement. The production build no longer ships the previous 820 kB Three.js chunk. Older scene files and dependencies remain in the repository.
- Added loading skeletons to React and Flask topic generation. Changing categories invalidates pending results in React. Flask restores the previous cards if generation fails.
- Reduced motion skips the iris and reel sequence and turns off floating artwork and skeleton pulsing.

### Learn article reader

- React now handles article links from Learn, Cabinet and Surprise Me. The reader keeps the site navigation and theme, with a topic illustration, a bookmark button, key facts, follow-up questions and related articles.
- Added Flask JSON endpoints for article details and random topic selection. Direct Flask visits still serve the original templates. Removed the API configuration instructions from the curated story text.

### Mechanical Surprise Me

- Three reels spin while the app requests a discovery from `/api/surprise` or selects one from bundled data. The middle reel always matches the selected world.
- Each spin independently has a 70% chance of three distinct symbols and a 30% chance of three matching symbols. The latter reveals **Curiosity Jackpot** with golden sparks. The odds affect presentation only.
- **Spin Again** starts a new selection. Closing the dialog invalidates pending responses. Results can be opened or saved directly to the Cabinet.

### My Curiosity Cabinet

- Added `/cabinet` to desktop and mobile navigation with a saved-item count. Bookmark buttons are available on all four worlds’ cards and discovery results.
- Each world has a wooden drawer. Opening a drawer shows one illustrated flashcard at a time with its title, available description, item count, open link and removal control. Previous and Next buttons and arrow keys move through the cards.
- Fixed drawers reopening on return. All drawers start closed on each visit. Bookmarks persist by URL in browser storage and sync across tabs on the same origin.

---

## Earlier frontend history

Sections 1–15 describe previous iterations. Their component lists, artwork, dependencies and open issues reflect the project at the time.

## 1. Project Overview

**The Curiosity Machine** is a cinematic multiverse web experience built to cure boredom across four distinct dimensions: **Play**, **Learn**, **Experiment**, and **Explore**.

Upon inspecting the repository, no pre-existing React/Vite frontend directory was present — the project consisted exclusively of a **Flask + Jinja2 + MySQL/SQLite + Gemini AI** application (`app.py`, `routes/`, `models/`, `services/`, `database/`, `templates/`, `static/`, `tests/`).

To honor the strict backend-only protection rules while delivering the requested **React + Vite + Tailwind CSS + React Three Fiber + Drei + GSAP + Framer Motion** architecture, a standalone frontend was created inside **`frontend/`**. **Zero backend Python files, templates, routes, database schemas, or APIs were modified.**

---

## 2. New Components Created

- `frontend/src/components/Navbar.jsx` — Minimal floating navigation bar with custom The Curiosity Machine SVG sigil, dimension orbs, active route indicator (`framer-motion` `layoutId`), Surprise Me portal trigger, and responsive mobile drawer.
- `frontend/src/components/Footer.jsx` — Atmospheric minimal footer with live backend connection pill (`MySQL`, `SQLite Live`, or `Preview Mode`) and Gemini AI status indicator.
- `frontend/src/components/SurpriseModal.jsx` — Enchanted dimensional relic modal supporting **Surprise Me**, random game picks, and random discovery picks with **Spin Again** rerolling and keyboard `Escape` dismissal.
- `frontend/src/components/PortalTransition.jsx` — Fullscreen GSAP radial dimensional warp transition triggered when entering any of the four worlds (respects `prefers-reduced-motion`).
- `frontend/src/components/ErrorBoundary.jsx` — Safe React error boundary preventing WebGL context failures from breaking the page.
- `frontend/src/components/FourWorldsSection.jsx` — Interactive centerpiece showcasing the four floating worlds with hover brightening, world beacon tabs, animated spotlight panel, and lightweight mobile/reduced-motion realm fallback.
- `frontend/src/components/three/HeroScene.jsx` — Lazy-loaded React Three Fiber hero scene featuring a giant moonlit celestial backdrop, floating fantasy citadel island with glowing spire windows, animated dimensional portal ring, amethyst crystals, satellite rock shards, starfield, sparkles, and damped mouse parallax.
- `frontend/src/components/three/WorldIslandsScene.jsx` — Lazy-loaded React Three Fiber panoramic scene containing four distinct interactive 3D floating island dioramas:
  - **World 01 — PLAY**: Purple/electric-blue arcade monoliths, neon game portal arch, spinning D20 icosahedron core, orbiting voxel cubes.
  - **World 02 — LEARN**: Golden/midnight-blue domed library rotunda, beacon spire, counter-rotating astrolabe rings, orbiting illuminated manuscripts.
  - **World 03 — EXPERIMENT**: Violet/pink/cyan quantum pedestal, pulsating octahedron core, three interlocking gyroscopic rings.
  - **World 04 — EXPLORE**: Electric-blue/teal gateway obelisks, swirling vortex portal ring, orbiting miniature ringed exoplanet.

## 3. Existing Components Modified

- **None.** All existing Flask templates (`templates/*.html`) and static assets (`static/*`) remain untouched.

## 4. New Files Created

- `frontend/package.json`
- `frontend/vite.config.js`
- `frontend/tailwind.config.js`
- `frontend/postcss.config.js`
- `frontend/index.html`
- `frontend/public/curiosity-machine-sigil.svg`
- `frontend/src/index.css`
- `frontend/src/main.jsx`
- `frontend/src/App.jsx`
- `frontend/src/data/worlds.js`
- `frontend/src/data/fallbackData.js`
- `frontend/src/services/api.js`
- `frontend/src/hooks/useEnvironment.js`
- `frontend/src/pages/HomePage.jsx`
- `frontend/src/pages/PlayWorldPage.jsx`
- `frontend/src/pages/LearnWorldPage.jsx`
- `frontend/src/pages/DiscoveryWorldPage.jsx`
- `FRONTEND_SETUP.md`
- `FRONTEND_CHANGELOG.md`

## 5. Existing Files Modified

- **None.** Verified via `git status` — zero tracked backend files altered.

## 6. Dependencies Installed

Inside `frontend/package.json`:

- **Runtime**: `react` (`^18.3.1`), `react-dom` (`^18.3.1`), `react-router-dom` (`^6.28.0`), `three` (`^0.169.0`), `@react-three/fiber` (`^8.17.10`), `@react-three/drei` (`^9.114.3`), `gsap` (`^3.12.5`), `framer-motion` (`^11.11.11`), `lucide-react` (`^0.460.0`)
- **Dev**: `vite` (`^5.4.10`), `@vitejs/plugin-react` (`^4.3.3`), `tailwindcss` (`^3.4.14`), `postcss` (`^8.4.49`), `autoprefixer` (`^10.4.20`), `@types/react`, `@types/react-dom`

*(Verified: `npm install` added 215 packages cleanly; `npm run build` succeeded in 24.20s with code-split chunks for `HeroScene`, `WorldIslandsScene`, `react`, `motion`, and `three`.)*

## 7. New Visual & Interactive Features

- Deep navy & midnight-purple cosmic palette inspired by the attached moonlit floating-island artwork.
- Custom display/body typography pairing (`Cinzel`, `Plus Jakarta Sans`, `JetBrains Mono`).
- Full-viewport cinematic hero with live R3F floating fantasy citadel, luminous moon, stars, sparkles, and GSAP entrance choreography.
- Single-context R3F 4-island multiverse selector with independent float speeds, hover glow intensification, accelerated orbital animation, subtle mouse parallax, and camera bias toward the focused world.
- Cinematic GSAP radial portal warp transition when navigating between worlds.
- Dedicated themed dimension pages for `/games`, `/learning`, `/experiments`, and `/explore`.
- Lazy-loaded 3D chunks with `manualChunks` code splitting (`three`, `motion`, `react`).
- Responsive mobile & `prefers-reduced-motion` lightweight alternatives.

## 8. Existing Functionality Preserved

- All existing Flask API routes are preserved and wired via Vite dev proxy:
  - `GET /api/status`
  - `GET /api/games` & `GET /api/games?category=<id>`
  - `GET /api/games/random`
  - `GET /api/discoveries?group=experiment|explore`
  - `GET /api/discoveries/random`
  - `POST /api/topics/generate`
  - `GET /api/surprise`
- Server-rendered Flask deep-dive links (`/topics/<id>` and `/topics/random`) remain accessible via proxy when Flask runs.
- Existing `pytest` suite and MySQL/SQLite database layer remain completely intact.

## 9. Known Issues & Pending Work

- Standalone preview of `/learning` displays the curated mirrored topic bank unless Flask is running to serve live `POST /api/topics/generate` and `/topics/<id>` deep-dive pages (the existing Flask backend does not expose a `GET /api/topics` list endpoint).
- `npm run build` passes cleanly, `pytest -v` passes (`10 passed in 2.73s`), and `git status` confirms zero tracked backend files were modified (`?? frontend/`, `?? FRONTEND_SETUP.md`, `?? FRONTEND_CHANGELOG.md`). Live visual browser walkthrough is left for local preview.

---

## 10. Reference Redesign Update (`vismayora-four-worlds.lovable.app`)

Restyled the landing page and world views to match the visual rhythm, typography, and atmosphere of `https://vismayora-four-worlds.lovable.app`:

- **Typography & Palette**: Switched to `Cinzel` (regal uppercase display), `Cormorant Garamond` italic (editorial leads), and `Manrope` (body) on deep midnight-navy `#080a18` with warm gold `#e6c27a` eyebrows, luminous violet `#7c3aed` primary CTA, and world accents (`PLAY` `#b68aff`, `LEARN` `#e6c27a`, `EXPERIMENT` `#67e8f9`, `EXPLORE` `#7dd3fc`).
- **Artwork Assets Added (`frontend/public/art/`)**:
  - `hero-realm.jpg` — Moonlit floating castle fantasy illustration (from uploaded reference) blended into the hero with deep midnight-navy readability veil and animated glowing purple rune-portal ring.
  - `world-learn.jpg` — Generated golden Knowledge Kingdom floating observatory & manuscript island.
  - `world-explore.jpg` — Generated electric-blue/teal Discovery Dimension floating archway & ringed planet island.
- **New Sections Created**:
  - `frontend/src/components/UniverseIdeaSection.jsx` — `#universe` (*THE IDEA / A UNIVERSE OF CURIOSITY*) with radial-masked cosmic orbital hub and 2×2 world summary grid.
  - `frontend/src/components/BeyondCarousel.jsx` — `#beyond` (*A GLIMPSE / WHAT'S WAITING BEYOND?*) staggered horizontal editorial showcase (`01`–`05`) with circular `←` / `→` scroll controls.
  - `frontend/src/components/three/SingleWorldCanvas.jsx` — Dedicated interactive R3F island dioramas powering **PLAY** and **EXPERIMENT** inside the floating orbital medallions alongside the painted **LEARN** and **EXPLORE** islands.
- **Updated Components**: `Navbar.jsx`, `Footer.jsx`, `FourWorldsSection.jsx`, `HomePage.jsx`, `PlayWorldPage.jsx`, `LearnWorldPage.jsx`, `DiscoveryWorldPage.jsx`, `App.jsx`, `index.css`, `tailwind.config.js`, `index.html`, `curiosity-machine-sigil.svg`, `worlds.js`.
- **Known Limitation**: Image generation hit a weekly quota limit (`RESOURCE_EXHAUSTED`) after generating `world-learn.jpg` and `world-explore.jpg`, so `PLAY`, `EXPERIMENT`, the `#universe` orbital centerpiece, and the first three `#beyond` editorial cards use custom interactive R3F 3D dioramas and layered cosmic SVG artwork instead of additional raster paintings. You can drop custom `.jpg` paintings into `frontend/public/art/` anytime.

---

## 11. Pure Real-Time 3D + GLSL Shader Upgrade (Zero Screenshots)

Replaced every screenshot background and static image reference with genuine real-time React Three Fiber 3D scenes, custom GLSL shaders, and live animated HTML5 canvases:

- **Removed**: `frontend/public/art/hero-realm.jpg` (zero screenshots used anywhere in the app).
- **New Shader & Procedural Terrain Library (`frontend/src/components/three/shaders.js`)**:
  - `createFloatingIslandGeometry()` — noise-displaced jagged rocky floating islands with organic sculpted plateaus.
  - `createPortalVortexMaterial()` — animated GLSL swirling multi-arm dimensional vortex shader.
  - `createWaterfallMaterial()` — animated GLSL glowing cascading waterfall shader.
  - `createMoonMaterial()` — procedural cratered lilac moon shader with soft atmospheric limb glow.
  - `createCosmicSkyMaterial()` — deep midnight-navy cosmic nebula sky dome shader with left-side readability falloff.
  - `createGlowHaloMaterial()` — additive volumetric rim/atmosphere glow shader.
- **New Real-Time Hero Scene (`frontend/src/components/three/HeroUniverseScene.jsx`)**:
  - Full-bleed R3F scene recreating the exact reference composition: cratered lilac moon upper-right, 9-spire floating Gothic fantasy castle with warm golden windows and two animated GLSL waterfalls, distant castle islet, drifting violet cloud banks, foreground cliff ledge with swaying cloaked traveler reaching toward a swirling GLSL rune-circle portal, starfield, sparkles, and damped mouse camera parallax.
- **Upgraded Four 3D Floating Worlds (`frontend/src/components/three/SingleWorldCanvas.jsx`)**:
  - All four worlds (`PLAY`, `LEARN`, `EXPERIMENT`, `EXPLORE`) now run as distinct, richly detailed real-time 3D R3F dioramas with displaced terrain, custom GLSL vortices/waterfalls, orbiting elements, spinning SVG orbital rings, 3D perspective mouse-tilt, hover brightening, and sibling dimming.
- **New 3D Cosmic Orrery (`frontend/src/components/three/UniverseOrreryScene.jsx`)**:
  - Live `#universe` centerpiece with glowing violet ringed central planet, 900-particle swirling spiral galaxy disc, orbital ring, and four orbiting miniature worlds.
- **New Animated Editorial Canvases (`frontend/src/components/BeyondSceneCanvas.jsx`)**:
  - All five `#beyond` staggered gallery cards (`01`–`05`) render live animated high-DPI 2D canvas painterly scenes (moonlit arcade + rising sprites, galaxy-in-glass + floating crystals, aurora + ringed planet, glowing floating doorways, ruined golden-rune archway).

---

## 12. Artwork-First Refactor (Removed Low-Poly 3D Islands)

Replaced primitive React Three Fiber geometric islands (cones/cylinders/spheres) with an **artwork-first floating portal architecture** powered by CSS, GSAP, and a lightweight R3F ambient cosmos:

- **Removed Primitive 3D Islands**: `HomePage.jsx`, `FourWorldsSection.jsx`, and `UniverseIdeaSection.jsx` no longer render `HeroUniverseScene.jsx`, `SingleWorldCanvas.jsx`, or `UniverseOrreryScene.jsx`.
- **New R3F Ambient Cosmos (`frontend/src/components/three/AmbientCosmos.jsx`)**:
  - Uses React Three Fiber strictly for depth, multi-layer twinkling stars, drifting violet/cyan/gold sparkles, translucent nebula dust, and smooth mouse parallax camera movement.
- **New GSAP Artwork Portal Component (`frontend/src/components/FloatingArtworkPortal.jsx`)**:
  - Auto-resolves transparent PNG/WebP artwork first (falling back to `.jpg`) from `frontend/public/art/`.
  - Continuous GSAP sine floating animation, mouse-driven 3D perspective tilt + parallax, glowing atmospheric halos, orbiting SVG arcane rings, and hover brightening with sibling dimming.
- **Existing High-Detail Fantasy Paintings Retained**:
  - `frontend/public/art/world-learn.jpg` (Knowledge Kingdom floating observatory & golden manuscripts)
  - `frontend/public/art/world-explore.jpg` (Discovery Dimension floating teal archway & ringed exoplanet)
- **Drop-In Transparent Artwork Slots (`frontend/public/art/`)**:
  - Place `world-play.webp` (or `.png`), `world-learn.webp`, `world-experiment.webp`, `world-explore.webp`, `hero-citadel.webp`, and `universe-hub.webp` into `frontend/public/art/` to have them automatically picked up with zero code edits.
  - Note: Image generation quota (`RESOURCE_EXHAUSTED`, HTTP 429) prevented generating additional raster paintings in this session for `world-play`, `world-experiment`, `hero-citadel`, and `universe-hub`.

---

## 13. Cinematic Hero, Warp Tunnel Transition & Complete Painted Island Set

Addressed visual feedback across the hero, Four Worlds row, Beyond carousel, and world-entry transition:

- **All 5 High-Detail Fantasy Paintings Generated & Wired (`frontend/public/art/`)**:
  - `hero-citadel.jpg` (`611 KB`) — Girl & boy standing on a mossy cliff gazing through a glowing violet-and-gold magical portal onto a floating kingdom with castles, waterfalls, trees, and a lilac full moon.
  - `world-play.jpg` (`537 KB`) — Gaming Dimension floating island with glowing crystals, arcade monoliths, neon waterfalls, and floating dice sparkles.
  - `world-learn.jpg` (`659 KB`) — Knowledge Kingdom floating observatory, golden-lit library towers, starlight waterfalls, and orbiting manuscripts.
  - `world-experiment.jpg` (`620 KB`) — Experimental Dimension crystalline glass-domed arcane lab with swirling galaxy core, bioluminescent trees, and floating flasks.
  - `world-explore.jpg` (`567 KB`) — Discovery Dimension floating archway island with teal waterfalls, obelisks, and ringed exoplanet.
- **New `CinematicHero.jsx` (`frontend/src/components/CinematicHero.jsx`)**:
  - Layered mouse parallax (`framer-motion` `useMotionValue` + `useSpring` + `useTransform`) drifting the painted hero kingdom against the pointer and atmospheric fog with the pointer.
  - Slow Ken Burns animation (`.animate-kenburns`) + drifting fog (`.animate-drift`).
  - R3F `CosmicCanvas mode="ambient"` sparkles paused automatically via `IntersectionObserver` when scrolled off-screen; CSS starfield fallback on smaller screens and reduced-motion.
- **New `CosmicCanvas.jsx` (`frontend/src/components/three/CosmicCanvas.jsx`)**:
  - Supports both `mode="ambient"` (pointer-reactive drifting sparkles) and `mode="warp"` (1,500-star additive `lineSegments` starfield warp tunnel).
- **Upgraded `PortalTransition.jsx`**:
  - Replaced the harsh CSS ring-zoom transition with a silky `AnimatePresence` + `CosmicCanvas mode="warp"` starfield tunnel driven smoothly by GSAP.
- **Upgraded `BeyondCarousel.jsx`**:
  - Removed flat geometric 2D canvas drawings (`BeyondSceneCanvas` no longer used); all 5 staggered gallery cards now display real painted fantasy artwork with dark editorial scrims.
- **Zero Backend Modifications**: Verified via `git status --short`.

---

## 14. Symbolic Game Visual Banners on `/games`

- **New `GameVisual.jsx` (`frontend/src/components/GameVisual.jsx`)**:
  - Added unique custom glowing visual banners symbolizing all 15 games on the **PLAY** page (`2048` 4×4 numbered tile grid with golden `2048` tile, `Little Alchemy 2` elemental orbs, `Semantle` similarity bars, `TETR.IO` falling tetrominoes, `Slither.io` neon serpent, `Flappy Bird` silhouette between pillars, `Wordle` color-coded letter tiles, `GeoGuessr` globe pin, `The Wiki Game` linked constellation nodes, `Lichess` / `Chess.com` chess pieces on perspective boards, `Infinite Craft` element formula, `Slow Roads` twilight highway, `Skribbl.io` neon brush stroke, and `Quick, Draw!` sketched star).
  - Automatically renders `game.image_url` first whenever the backend database supplies a real image URL.
- **Updated `PlayWorldPage.jsx`**: Integrated `<GameVisual />` cleanly at the top of each game card with hover zoom & brighten animation.

---

## 15. Dark Mode & Light Mode ("Astral Daylight") Theme Toggle

- **New `ThemeContext.jsx` (`frontend/src/context/ThemeContext.jsx`)**:
  - Persists user choice in `localStorage` (`the-curiosity-machine-theme`), defaulting to `'dark'`, and syncs `data-theme="dark" | "light"` plus Tailwind `dark` / `light` classes on `<html>`.
- **Dual-Theme CSS System (`frontend/src/index.css`)**:
  - **Dark Mode (Cosmic Night)**: Midnight-navy `#080a18`, starlight text `#f3f0ff`, warm gold `#e6c27a`, luminous violet `#7c3aed`.
  - **Light Mode (Astral Daylight)**: Pearlescent lavender-ivory `#f6f3fc`, elevated soft alabaster surfaces `#efeaf8` / `#ffffff`, deep indigo ink `#1a1438`, burnished gold `#9a6b16`, subtle purple-tinted borders, and adaptive hero/island blending (`.hero-scrim-light`, `.hero-fade-bottom`, `.hero-fade-top`, `.island-artwork`).
- **Updated `Navbar.jsx`, `App.jsx`, `CinematicHero.jsx`, `FloatingArtworkPortal.jsx`**:
  - Added animated **Sun / Moon** theme toggle button in both desktop and mobile navigation.
