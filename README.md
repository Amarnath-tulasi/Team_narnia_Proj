# The Curiosity Machine

The Curiosity Machine combines a React and Vite frontend with a Flask API, MySQL or SQLite storage, and optional Gemini topic generation.

**For the React experience**, open [Vite on port 5173](http://127.0.0.1:5173/) after starting the frontend. Flask on port 5000 serves the API and its own pages. See the [frontend setup guide](./FRONTEND_SETUP.md) and [frontend changelog](./FRONTEND_CHANGELOG.md).

## Features

- **Play Games (`/games`)** — Curated browser games filterable by category (`Puzzle & Logic`, `Arcade & Action`, `Word & Trivia`, `Strategy & Sandbox`, `Relaxing & Creative`) with a randomizer.
- **Learn Something (`/learning`, `/topics`, `/topics/<id>`)** — Knowledge exploration across `Mysteries`, `Conspiracy Theories`, `Technology`, `Science`, `History`, `Psychology`, and `Space & Cosmos`. Generates fresh topics and structured deep dives via the **Gemini API** (with a curated offline fallback when no API key is set).
- **Experiment (`/experiments`)** — Creative tools, physics simulations, and interactive web labs.
- **Explore (`/explore`)** — Strange, beautiful, and unexpected corners of the web.
- **Surprise Me** — The middle reel shows the selected world. Each spin has a 70% chance of three different icons and a 30% chance of a matching **Curiosity Jackpot** with golden sparks. Both outcomes reveal a discovery.
- **My Curiosity Cabinet (`/cabinet`)** — Bookmark discoveries and browse them as flashcards in four drawers. Favourites stay in the current browser. Each visit starts with the drawers closed.
- **Themes and motion** — Choose light or dark mode. A mechanical iris opens onto each world. Reduced motion skips the iris and reel animations.

## React quick start

From the repository root, run the following commands with Node.js and npm installed.

```bash
cd frontend
npm ci
npm run dev -- --host 127.0.0.1
```

The four worlds can use bundled data while Flask is offline. For live recommendations, generated topics and article pages, start Flask in a second terminal at the repository root.

## Flask quick start

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Configure environment:**
   Copy `.env.example` to `.env` if needed and configure the following settings.
   - `APP_NAME` and `APP_TAGLINE` — Branding for Flask templates. The React frontend has separate copy.
   - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` — Your MySQL connection
   - `GEMINI_API_KEY` — Optional; enables live Gemini topic & deep-dive generation

3. **Set up MySQL (optional during quick local preview):**
   ```bash
   mysql -u root -p < database/schema.sql
   ```
   > If MySQL isn't running yet and `DB_ALLOW_FALLBACK=true` in `.env`, the app automatically uses a local seeded SQLite database (`database/fallback.db`) with the exact same 4-table schema (`categories`, `games`, `topics`, `discoveries`).

4. **Run the server:**
   ```bash
   python app.py
   ```
   Open `http://127.0.0.1:5000`.

5. **Run tests:**
   ```bash
   pytest -v
   ```
