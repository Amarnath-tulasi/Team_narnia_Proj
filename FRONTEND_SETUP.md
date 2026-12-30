# The Curiosity Machine — Frontend Setup Guide

This guide covers installing, running, and building the standalone React + Vite + Three.js (`@react-three/fiber`) frontend located in [`frontend/`](./frontend/) alongside the untouched Flask backend.

## Prerequisites

- **Node.js** 18+ (verified on v22.20.0)
- **npm** 9+ (verified on v10.9.3)
- *(Optional for live API & AI generation)* **Python 3.11+** with the existing backend dependencies installed from `requirements.txt`

## 1. Install Frontend Dependencies

```bash
cd frontend
npm install
```

## 2. Run the Development Server

```bash
cd frontend
npm run dev
```

Vite starts the frontend at:

```
http://localhost:5173
```

### Pairing With the Existing Flask Backend (Recommended)

In a separate terminal at the repository root, start the existing backend without modifying any Python files:

```bash
python app.py
```

The Flask backend serves on `http://127.0.0.1:5000`. Vite's dev proxy (`frontend/vite.config.js`) automatically forwards:

- `/api/*` → `http://127.0.0.1:5000/api/*` (games, discoveries, randomizers, surprise picker, Gemini topic generation, and server status)
- `/topics/<id>` → `http://127.0.0.1:5000/topics/<id>` (existing server-rendered deep-dive pages)

If the Flask backend is **not** running, the frontend gracefully switches to **Preview Mode** using mirrored seed data from `database/seed_data.py` so every world remains browsable and interactive.

## 3. Build for Production

```bash
cd frontend
npm run build
```

To preview the production bundle locally:

```bash
cd frontend
npm run preview
```

## 4. Verify Backend Remains Untouched

```bash
git status
pytest -v
```

## 5. Custom Fantasy Island Artwork (Optional Drop-In)

The frontend automatically detects transparent **WebP** or **PNG** (or `.jpg` fallback) fantasy environment paintings placed in `frontend/public/art/` — no code changes required:

| File (preferred `.webp` or `.png`) | Section |
| --- | --- |
| `world-play.webp` | World 01 — PLAY floating island |
| `world-learn.webp` | World 02 — LEARN floating island (`world-learn.jpg` already included) |
| `world-experiment.webp` | World 03 — EXPERIMENT floating island |
| `world-explore.webp` | World 04 — EXPLORE floating island (`world-explore.jpg` already included) |
| `hero-citadel.webp` | Hero right-side floating fantasy castle & portal |
| `universe-hub.webp` | *The Idea* cosmic hub centerpiece |
