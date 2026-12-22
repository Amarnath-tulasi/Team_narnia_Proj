# Digital Discovery Platform (Working Title: The Curiosity Machine)

A Flask + MySQL + Gemini AI web platform built to cure boredom with instant browser games, AI-powered knowledge rabbit holes, interactive experiments, and unexpected corners of the internet.

> **Note:** The platform name is fully configurable via `APP_NAME` and `APP_TAGLINE` in `.env` so you can rebrand it anytime without touching code.

## Features

- **Play Games (`/games`)** — Curated browser games filterable by category (`Puzzle & Logic`, `Arcade & Action`, `Word & Trivia`, `Strategy & Sandbox`, `Relaxing & Creative`) with a randomizer.
- **Learn Something (`/learning`, `/topics`, `/topics/<id>`)** — Knowledge exploration across `Mysteries`, `Conspiracy Theories`, `Technology`, `Science`, `History`, `Psychology`, and `Space & Cosmos`. Generates fresh topics and structured deep dives via the **Gemini API** (with a curated offline fallback when no API key is set).
- **Experiment (`/experiments`)** — Creative tools, physics simulations, and interactive web labs.
- **Explore (`/explore`)** — Strange, beautiful, and unexpected corners of the web.
- **Surprise Me (`/api/surprise`)** — Spins across every module to pick something random instantly.

## Quick Start

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Configure environment:**
   Copy `.env.example` to `.env` (already created locally) and fill in your credentials:
   - `APP_NAME` — Platform display name (rename anytime)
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
