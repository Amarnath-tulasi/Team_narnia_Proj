"""Randomized category-based recommendation engine."""

from __future__ import annotations

import random
from typing import Any

from flask import url_for

from models.game import DiscoveryModel, GameModel
from models.topic import TopicModel


class RecommendationService:
    @staticmethod
    def recommend_game(category_id: int | None = None) -> dict[str, Any] | None:
        games = GameModel.get_all(category_id=category_id)
        if not games:
            return None
        return random.choice(games)

    @staticmethod
    def recommend_discovery(group: str | None = None, category: str | None = None) -> dict[str, Any] | None:
        items = DiscoveryModel.get_all(category=category, group=group)
        if not items:
            return None
        return random.choice(items)

    @staticmethod
    def recommend_topic(category_id: int | None = None) -> dict[str, Any] | None:
        topics = TopicModel.get_all(category_id=category_id)
        if not topics:
            return None
        return random.choice(topics)

    @staticmethod
    def surprise_me() -> dict[str, Any]:
        """Pick a random activity across games, experiments, explorations, and topics."""
        pool: list[dict[str, Any]] = []

        for g in GameModel.get_all():
            pool.append(
                {
                    "kind": "game",
                    "label": "Play Games",
                    "accent": "blue",
                    "title": g["name"],
                    "description": g["description"],
                    "category": g.get("category_name") or "Browser Game",
                    "url": g["url"],
                    "external": True,
                    "action_text": "Play Now",
                    "back_url": url_for("games.games_page"),
                }
            )

        for d in DiscoveryModel.get_all(group="experiment"):
            pool.append(
                {
                    "kind": "experiment",
                    "label": "Experiment",
                    "accent": "purple",
                    "title": d["name"],
                    "description": d["description"],
                    "category": d.get("category") or "Experiment",
                    "url": d["url"],
                    "external": True,
                    "action_text": "Launch Experiment",
                    "back_url": url_for("discovery.experiments_page"),
                }
            )

        for d in DiscoveryModel.get_all(group="explore"):
            pool.append(
                {
                    "kind": "explore",
                    "label": "Explore",
                    "accent": "bronze",
                    "title": d["name"],
                    "description": d["description"],
                    "category": d.get("category") or "Web Discovery",
                    "url": d["url"],
                    "external": True,
                    "action_text": "Visit Website",
                    "back_url": url_for("discovery.explore_page"),
                }
            )

        for t in TopicModel.get_all():
            pool.append(
                {
                    "kind": "topic",
                    "label": "Learn Something",
                    "accent": "green",
                    "title": t["title"],
                    "description": t["description"],
                    "category": t.get("category_name") or "Knowledge",
                    "url": url_for("learning.topic_details", topic_id=t["id"]),
                    "external": False,
                    "action_text": "Explore Topic",
                    "back_url": url_for("learning.learning_page"),
                }
            )

        if not pool:
            return {
                "kind": "fallback",
                "label": "Explore",
                "accent": "blue",
                "title": "Nothing seeded yet",
                "description": "Add games, discoveries, or topics to start receiving random recommendations.",
                "category": "Platform",
                "url": url_for("main.index"),
                "external": False,
                "action_text": "Back Home",
                "back_url": url_for("main.index"),
            }

        return random.choice(pool)

