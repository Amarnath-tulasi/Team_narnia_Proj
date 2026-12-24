// Thin API client preserving 100% compatibility with the untouched Flask backend routes.
// Falls back cleanly to mirrored seed data when running standalone without Flask.

import {
  FALLBACK_EXPERIMENTS,
  FALLBACK_EXPLORE,
  FALLBACK_GAMES,
  FALLBACK_TOPICS,
} from '../data/fallbackData';

async function fetchJson(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timeout);
  }
}

export async function getStatus() {
  try {
    const data = await fetchJson('/api/status');
    return { live: true, ...data };
  } catch {
    return { live: false, database: 'preview', gemini_configured: false };
  }
}

export async function getGames(categoryId = null) {
  const qs = categoryId ? `?category=${encodeURIComponent(categoryId)}` : '';
  try {
    const data = await fetchJson(`/api/games${qs}`);
    if (Array.isArray(data.games)) return { items: data.games, live: true };
  } catch {
    // Graceful standalone preview fallback
  }
  const items = categoryId
    ? FALLBACK_GAMES.filter((g) => g.category_id === Number(categoryId))
    : FALLBACK_GAMES;
  return { items, live: false };
}

export async function getRandomGame(categoryId = null) {
  const qs = categoryId ? `?category=${encodeURIComponent(categoryId)}` : '';
  try {
    const data = await fetchJson(`/api/games/random${qs}`);
    if (data.game) return { item: data.game, live: true };
  } catch {
    // Graceful standalone preview fallback
  }
  const pool = categoryId
    ? FALLBACK_GAMES.filter((g) => g.category_id === Number(categoryId))
    : FALLBACK_GAMES;
  return { item: pool[Math.floor(Math.random() * pool.length)] || FALLBACK_GAMES[0], live: false };
}

export async function getDiscoveries(group, category = null) {
  const params = new URLSearchParams();
  if (group) params.set('group', group);
  if (category) params.set('category', category);
  try {
    const data = await fetchJson(`/api/discoveries?${params.toString()}`);
    if (Array.isArray(data.discoveries)) return { items: data.discoveries, live: true };
  } catch {
    // Graceful standalone preview fallback
  }
  const base = group === 'experiment' ? FALLBACK_EXPERIMENTS : FALLBACK_EXPLORE;
  const items = category ? base.filter((i) => i.category === category) : base;
  return { items, live: false };
}

export async function getRandomDiscovery(group, category = null) {
  const params = new URLSearchParams();
  if (group) params.set('group', group);
  if (category) params.set('category', category);
  try {
    const data = await fetchJson(`/api/discoveries/random?${params.toString()}`);
    if (data.discovery) return { item: data.discovery, live: true };
  } catch {
    // Graceful standalone preview fallback
  }
  const base = group === 'experiment' ? FALLBACK_EXPERIMENTS : FALLBACK_EXPLORE;
  const pool = category ? base.filter((i) => i.category === category) : base;
  return { item: pool[Math.floor(Math.random() * pool.length)] || base[0], live: false };
}

export async function generateTopics(categoryId, count = 5) {
  try {
    const data = await fetchJson('/api/topics/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category_id: Number(categoryId), count }),
    });
    if (Array.isArray(data.topics)) {
      return { ...data, live: true };
    }
  } catch {
    // Fallback to curated topics filtered by category
  }
  const filtered = FALLBACK_TOPICS.filter((t) => t.category_id === Number(categoryId));
  return {
    topics: filtered.length ? filtered : FALLBACK_TOPICS.slice(0, count),
    source: 'curated',
    live: false,
  };
}

export async function getSurprise() {
  try {
    const data = await fetchJson('/api/surprise');
    if (data && data.title) return { ...data, live: true };
  } catch {
    // Graceful standalone preview fallback across all four worlds
  }
  const pool = [
    ...FALLBACK_GAMES.map((g) => ({
      kind: 'game',
      label: 'Play · Gaming Dimension',
      accent: 'play',
      title: g.name,
      description: g.description,
      category: g.category_name,
      url: g.url,
      external: true,
      action_text: 'Enter Game',
    })),
    ...FALLBACK_EXPERIMENTS.map((d) => ({
      kind: 'experiment',
      label: 'Experiment · Quantum Lab',
      accent: 'experiment',
      title: d.name,
      description: d.description,
      category: d.category,
      url: d.url,
      external: true,
      action_text: 'Launch Experiment',
    })),
    ...FALLBACK_EXPLORE.map((d) => ({
      kind: 'explore',
      label: 'Explore · Discovery Dimension',
      accent: 'explore',
      title: d.name,
      description: d.description,
      category: d.category,
      url: d.url,
      external: true,
      action_text: 'Visit Corner',
    })),
    ...FALLBACK_TOPICS.map((t) => ({
      kind: 'topic',
      label: 'Learn · Knowledge Kingdom',
      accent: 'learn',
      title: t.title,
      description: t.description,
      category: t.category_name,
      url: `/learning?category=${t.category_id}`,
      external: false,
      action_text: 'Open Realm',
    })),
  ];
  return { ...pool[Math.floor(Math.random() * pool.length)], live: false };
}
