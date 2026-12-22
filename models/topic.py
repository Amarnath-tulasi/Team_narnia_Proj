"""Data access helpers for the `topics` table."""

from database.db import execute_db, query_db


class TopicModel:
    @staticmethod
    def get_all(category_id: int | None = None, limit: int | None = None):
        params: list = []
        where_sql = ""
        if category_id is not None:
            where_sql = "WHERE t.category_id = %s"
            params.append(category_id)

        limit_sql = ""
        if limit is not None:
            limit_sql = "LIMIT %s"
            params.append(int(limit))

        return query_db(
            f"""
            SELECT t.id, t.title, t.description, t.category_id, t.created_at,
                   c.name AS category_name
            FROM topics t
            LEFT JOIN categories c ON t.category_id = c.id
            {where_sql}
            ORDER BY t.id DESC
            {limit_sql}
            """,
            tuple(params),
        )

    @staticmethod
    def get_by_id(topic_id: int):
        return query_db(
            """
            SELECT t.id, t.title, t.description, t.category_id, t.created_at,
                   c.name AS category_name
            FROM topics t
            LEFT JOIN categories c ON t.category_id = c.id
            WHERE t.id = %s
            """,
            (topic_id,),
            one=True,
        )

    @staticmethod
    def get_by_title_and_category(title: str, category_id: int):
        return query_db(
            "SELECT id, title, description, category_id, created_at FROM topics "
            "WHERE LOWER(title) = LOWER(%s) AND category_id = %s",
            (title, category_id),
            one=True,
        )

    @staticmethod
    def create(title: str, description: str, category_id: int) -> int:
        existing = TopicModel.get_by_title_and_category(title, category_id)
        if existing:
            return int(existing["id"])
        return execute_db(
            "INSERT INTO topics (title, description, category_id) VALUES (%s, %s, %s)",
            (title, description, category_id),
        )

