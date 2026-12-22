"""Database connection layer supporting MySQL (primary) with SQLite fallback."""

from __future__ import annotations

import logging
import os
import sqlite3
from typing import Any

from flask import current_app, g

from database.seed_data import CATEGORIES, DISCOVERIES, GAMES, TOPICS

logger = logging.getLogger(__name__)

_shared_memory_conn: sqlite3.Connection | None = None
_active_backend: str = "uninitialized"


def _connect_mysql(cfg: Any):
    import mysql.connector

    return mysql.connector.connect(
        host=cfg["DB_HOST"],
        port=cfg["DB_PORT"],
        user=cfg["DB_USER"],
        password=cfg["DB_PASSWORD"],
        database=cfg["DB_NAME"],
        connection_timeout=3,
    )


def _ensure_sqlite_schema_and_seed(conn: sqlite3.Connection) -> None:
    cur = conn.cursor()
    cur.executescript(
        """
        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category_type TEXT NOT NULL,
            description TEXT
        );

        CREATE TABLE IF NOT EXISTS games (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            url TEXT NOT NULL,
            description TEXT,
            image_url TEXT,
            category_id INTEGER,
            verified INTEGER DEFAULT 0,
            FOREIGN KEY (category_id) REFERENCES categories(id)
        );

        CREATE TABLE IF NOT EXISTS topics (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            category_id INTEGER,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (category_id) REFERENCES categories(id)
        );

        CREATE TABLE IF NOT EXISTS discoveries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            url TEXT NOT NULL,
            description TEXT,
            category TEXT,
            image_url TEXT,
            verified INTEGER DEFAULT 0
        );
        """
    )

    cur.execute("SELECT COUNT(*) FROM categories")
    if cur.fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO categories (id, name, category_type, description) VALUES (?, ?, ?, ?)",
            CATEGORIES,
        )
    cur.execute("SELECT COUNT(*) FROM games")
    if cur.fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO games (id, name, url, description, image_url, category_id, verified) VALUES (?, ?, ?, ?, ?, ?, ?)",
            GAMES,
        )
    cur.execute("SELECT COUNT(*) FROM discoveries")
    if cur.fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO discoveries (id, name, url, description, category, image_url, verified) VALUES (?, ?, ?, ?, ?, ?, ?)",
            DISCOVERIES,
        )
    cur.execute("SELECT COUNT(*) FROM topics")
    if cur.fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO topics (id, title, description, category_id) VALUES (?, ?, ?, ?)",
            TOPICS,
        )
    conn.commit()


def _connect_sqlite(path: str) -> sqlite3.Connection:
    global _shared_memory_conn
    if path == ":memory:":
        if _shared_memory_conn is None:
            _shared_memory_conn = sqlite3.connect(":memory:", check_same_thread=False)
            _shared_memory_conn.row_factory = sqlite3.Row
            _ensure_sqlite_schema_and_seed(_shared_memory_conn)
        return _shared_memory_conn

    os.makedirs(os.path.dirname(path), exist_ok=True)
    conn = sqlite3.connect(path, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    _ensure_sqlite_schema_and_seed(conn)
    return conn


def get_db_connection():
    """Return a per-request DB connection and record which backend is active."""
    global _active_backend
    if "db_conn" in g and g.db_conn is not None:
        return g.db_conn, g.db_backend

    cfg = current_app.config
    # In explicit test mode using :memory:, go directly to SQLite without hitting MySQL.
    if cfg.get("TESTING") and cfg.get("SQLITE_FALLBACK_PATH") == ":memory:":
        conn = _connect_sqlite(":memory:")
        g.db_conn = conn
        g.db_backend = "sqlite-test"
        _active_backend = "sqlite-test"
        return conn, g.db_backend

    try:
        conn = _connect_mysql(cfg)
        g.db_conn = conn
        g.db_backend = "mysql"
        _active_backend = "mysql"
        return conn, g.db_backend
    except Exception as exc:
        if not cfg.get("DB_ALLOW_FALLBACK", True):
            logger.error("MySQL connection failed and fallback is disabled: %s", exc)
            raise
        logger.warning(
            "MySQL unavailable (%s). Using seeded local SQLite fallback at %s",
            exc,
            cfg.get("SQLITE_FALLBACK_PATH"),
        )
        conn = _connect_sqlite(cfg["SQLITE_FALLBACK_PATH"])
        g.db_conn = conn
        g.db_backend = "sqlite-fallback"
        _active_backend = "sqlite-fallback"
        return conn, g.db_backend


def close_db(error=None) -> None:
    conn = g.pop("db_conn", None)
    backend = g.pop("db_backend", None)
    if conn is not None and backend != "sqlite-test":
        try:
            conn.close()
        except Exception:
            pass


def get_db_backend() -> str:
    return getattr(g, "db_backend", _active_backend)


def init_db(app) -> None:
    """Register teardown handler and warm up database connection."""
    app.teardown_appcontext(close_db)
    with app.app_context():
        try:
            _, backend = get_db_connection()
            logger.info("Database initialized using backend: %s", backend)
        except Exception as exc:
            logger.error("Database initialization failed: %s", exc)


def _adapt_sql(query: str, backend: str) -> str:
    if backend == "mysql":
        return query
    return query.replace("%s", "?")


def query_db(query: str, params: tuple = (), one: bool = False):
    conn, backend = get_db_connection()
    sql = _adapt_sql(query, backend)
    if backend == "mysql":
        cur = conn.cursor(dictionary=True)
        try:
            cur.execute(sql, params)
            rows = cur.fetchall()
            result = rows[0] if (one and rows) else (None if one else rows)
            return result
        finally:
            cur.close()
    else:
        cur = conn.cursor()
        try:
            cur.execute(sql, params)
            rows = [dict(r) for r in cur.fetchall()]
            return rows[0] if (one and rows) else (None if one else rows)
        finally:
            cur.close()


def execute_db(query: str, params: tuple = ()) -> int:
    conn, backend = get_db_connection()
    sql = _adapt_sql(query, backend)
    cur = conn.cursor()
    try:
        cur.execute(sql, params)
        conn.commit()
        return int(cur.lastrowid or 0)
    finally:
        cur.close()

