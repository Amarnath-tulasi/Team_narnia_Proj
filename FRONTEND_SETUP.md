# The Curiosity Machine — Frontend setup

The [React app](./frontend/) uses Vite, React Router, Tailwind CSS, Framer Motion and Lucide icons. CSS handles the floating artwork, Canvas 2D draws the mechanical iris, and the surprise reels use `requestAnimationFrame`. The active experience works without WebGL.

## Run the frontend

The local toolchain uses Node.js 22.20.0 and npm 10.9.3. Start at the repository root.

```bash
cd frontend
npm ci
npm run dev -- --host 127.0.0.1
```

Open [The Curiosity Machine](http://127.0.0.1:5173/) or the address Vite prints if port 5173 is busy. Use the same hostname and port on subsequent visits to see your saved Cabinet and theme.

## Connect Flask

For live data, follow the [Flask quick start](./README.md#flask-quick-start) in a second terminal. The default API server is [Flask on port 5000](http://127.0.0.1:5000/). Keep `GEMINI_API_KEY` in the backend environment. The app can use curated topics without it.

[The Vite proxy](./frontend/vite.config.js) forwards `/api/*` to Flask. React renders article URLs such as `/topics/12` and loads their content from `/api/topics/12`. If Flask runs on a different port, update the API proxy target.

| Capability | With Flask offline |
| --- | --- |
| Browse worlds and spin Surprise Me | Uses [bundled data](./frontend/src/data/fallbackData.js) |
| Generate fresh topics | Returns curated topics |
| Save and browse Cabinet flashcards | Works in the browser |
| Read a full article, including a saved article | Requires Flask and the matching topic ID |
| Open external games or tools | Requires access to the external site |

If Flask is offline, the reader shows a short preview for bundled topics and a retry option. The Random topic shortcut uses `/api/topics/random` and falls back to a bundled topic.

## Routes and artwork

The images live in [frontend/public/art](./frontend/public/art/). Replace the listed JPEGs under the same names to refresh the artwork.

| Route | Destination | Active artwork |
| --- | --- | --- |
| `/` | Inventor’s workshop | `machine-hero.jpg` |
| `/games` | Play · Clockwork Arcade | `machine-play.jpg` |
| `/learning` | Learn · Curiosity Archive | `machine-learn.jpg` |
| `/topics/:topicId` | Learn article or random selection | Topic-specific illustrations |
| `/experiments` | Experiment · Invention Lab | `machine-experiment.jpg` |
| `/explore` | Explore · Discovery Deck | `machine-explore.jpg` |
| `/cabinet` | My Curiosity Cabinet | CSS drawers and per-item illustrations |

For new filenames, update [world metadata](./frontend/src/data/worlds.js), [WorkshopMotion](./frontend/src/components/WorkshopMotion.jsx) and the preload in [index.html](./frontend/index.html) as applicable. The animated gear, gauges, tubes and sparks are positioned against the 1672 × 941 workshop illustration. If you change the composition, adjust those coordinates and the canvas dimensions to match.

## Browser storage

| localStorage key | Behaviour |
| --- | --- |
| `the-curiosity-machine-theme` | Defaults to dark and reads the previous `vismayora-theme` preference on first use. |
| `the-curiosity-machine-cabinet-v1` | Stores bookmarks by URL, including world, title and optional description. The open drawer is never stored. |

Bookmarks belong to the current browser profile and origin. Clearing site data removes them. If a Cabinet write fails, the app warns that changes are temporary.

## Build and preview

Run these commands from `frontend/`.

```bash
npm run build
npm run preview
```

Vite writes the build to `frontend/dist/`. For deployment, serve the built assets, forward `/api/*` to Flask, and route frontend paths to `index.html` so direct visits to articles, the Cabinet and world pages work.

## Manual checks

1. Switch themes on desktop and mobile. Check the workshop image and headline, then refresh to confirm the theme persists.
2. Enter each world from the homepage. Check that the iris covers the route change and reveals the correct page.
3. Try **Surprise Me** and **Spin Again**. Check that the centre symbol matches the result. A jackpot has three matching icons and golden sparks. With reduced motion enabled, the result appears without spinning.
4. Save an item from each world. Open [My Curiosity Cabinet](http://127.0.0.1:5173/cabinet), check the counts and open a drawer. Save two items in one world to test Previous, Next and arrow keys with focus inside the deck.
5. Visit Learn and return to the Cabinet. All drawers should be closed. Refresh, remove one bookmark and confirm the others remain.
6. Generate topics in Learn and switch categories while the request is pending. The previous response should never replace the new category.
7. Pull the red lever on the workshop, then select the printed ticket. Confirm that the world and discovery title match the ticket. Repeat with reduced motion enabled.

See the [frontend changelog](./FRONTEND_CHANGELOG.md) for the design history.
