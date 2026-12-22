"""Data access helpers for the `categories` table."""

from database.db import query_db


class CategoryModel:
    @staticmethod
    def get_all():
        return query_db(
            "SELECT id, name, category_type, description FROM categories ORDER BY id ASC"
        )

    @staticmethod
    def get_by_type(category_type: str):
        return query_db(
            "SELECT id, name, category_type, description FROM categories "
            "WHERE category_type = %s ORDER BY id ASC",
            (category_type,),
        )

    @staticmethod
    def get_by_id(category_id: int):
        return query_db(
            "SELECT id, name, category_type, description FROM categories WHERE id = %s",
            (category_id,),
            one=True,
        )

    @staticmethod
    def get_by_name(name: str, category_type: str | None = None):
        if category_type:
            return query_db(
                "SELECT id, name, category_type, description FROM categories "
                "WHERE LOWER(name) = LOWER(%s) AND category_type = %s",
                (name, category_type),
                one=True,
            )
        return query_db(
            "SELECT id, name, category_type, description FROM categories "
            "WHERE LOWER(name) = LOWER(%s)",
            (name,),
            one=True,
        )

