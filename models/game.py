"""Data access helpers for the `games` and `discoveries` tables."""

from database.db import execute_db, query_db
from database.seed_data import EXPERIMENT_CATEGORIES, EXPLORE_CATEGORIES


class GameModel:
    @staticmethod
    def get_all(category_id: int | None = None, verified_only: bool = False):
        clauses = []
        params: list = []

        if category_id is not None:
            clauses.append("g.category_id = %s")
            params.append(category_id)
        if verified_only:
            clauses.append("g.verified = 1")

        where_sql = f"WHERE {' AND '.join(clauses)}" if clauses else ""
        return query_db(
            f"""
            SELECT g.id, g.name, g.url, g.description, g.image_url,
                   g.category_id, g.verified,
                   c.name AS category_name
            FROM games g
            LEFT JOIN categories c ON g.category_id = c.id
            {where_sql}
            ORDER BY g.id ASC
            """,
            tuple(params),
        )

    @staticmethod
    def get_by_id(game_id: int):
        return query_db(
            """
            SELECT g.id, g.name, g.url, g.description, g.image_url,
                   g.category_id, g.verified,
                   c.name AS category_name
            FROM games g
            LEFT JOIN categories c ON g.category_id = c.id
            WHERE g.id = %s
            """,
            (game_id,),
            one=True,
        )

    @staticmethod
    def create(name: str, url: str, description: str, category_id: int, image_url: str = "", verified: bool = False) -> int:
        return execute_db(
            "INSERT INTO games (name, url, description, image_url, category_id, verified) "
            "VALUES (%s, %s, %s, %s, %s, %s)",
            (name, url, description, image_url, category_id, 1 if verified else 0),
        )


class DiscoveryModel:
    @staticmethod
    def get_all(category: str | None = None, group: str | None = None):
        rows = query_db(
            "SELECT id, name, url, description, category, image_url, verified "
            "FROM discoveries ORDER BY id ASC"
        )
        if group == "experiment":
            rows = [r for r in rows if r.get("category") in EXPERIMENT_CATEGORIES]
        elif group == "explore":
            rows = [r for r in rows if r.get("category") in EXPLORE_CATEGORIES]

        if category:
            cat_lower = category.strip().lower()
            rows = [r for r in rows if (r.get("category") or "").lower() == cat_lower]
        return rows

    @staticmethod
    def get_categories(group: str | None = None) -> list[str]:
        rows = DiscoveryModel.get_all(group=group)
        seen = []
        for row in rows:
            cat = row.get("category")
            if cat and cat not in seen:
                seen.append(cat)
        return seen

    @staticmethod
    def get_by_id(discovery_id: int):
        return query_db(
            "SELECT id, name, url, description, category, image_url, verified "
            "FROM discoveries WHERE id = %s",
            (discovery_id,),
            one=True,
        )

    @staticmethod
    def create(name: str, url: str, description: str, category: str, image_url: str = "", verified: bool = False) -> int:
        return execute_db(
            "INSERT INTO discoveries (name, url, description, category, image_url, verified) "
            "VALUES (%s, %s, %s, %s, %s, %s)",
            (name, url, description, category, image_url, 1 if verified else 0),
        )

