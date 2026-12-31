import os
import sys

import pytest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app import create_app
from config import TestConfig


@pytest.fixture
def client():
    app = create_app(TestConfig)
    with app.test_client() as test_client:
        yield test_client


def test_homepage_renders_all_four_activities(client):
    res = client.get("/")
    assert res.status_code == 200
    body = res.data.decode("utf-8")
    assert "BORED?" in body
    assert "Play Games" in body
    assert "Learn Something" in body
    assert "Experiment" in body
    assert "Explore" in body


def test_games_page_and_category_filter(client):
    res = client.get("/games")
    assert res.status_code == 200
    assert b"2048" in res.data

    filtered = client.get("/games?category=1")
    assert filtered.status_code == 200
    assert b"Puzzle &amp; Logic" in filtered.data


def test_random_game_api(client):
    res = client.get("/api/games/random")
    assert res.status_code == 200
    data = res.get_json()
    assert "game" in data
    assert data["game"]["url"].startswith("https://")

    empty = client.get("/api/games/random?category=9999")
    assert empty.status_code == 404


def test_experiments_and_explore_pages(client):
    exp = client.get("/experiments")
    assert exp.status_code == 200
    assert b"Sandspiel" in exp.data

    explore = client.get("/explore")
    assert explore.status_code == 200
    assert b"Radio Garden" in explore.data


def test_random_discovery_api(client):
    res = client.get("/api/discoveries/random?group=experiment")
    assert res.status_code == 200
    data = res.get_json()
    assert data["discovery"]["url"].startswith("https://")


def test_learning_topics_and_detail_flow(client):
    learning = client.get("/learning")
    assert learning.status_code == 200
    assert b"Mysteries" in learning.data

    topics = client.get("/topics?category=6")
    assert topics.status_code == 200
    assert b"The Voynich Manuscript" in topics.data

    details = client.get("/topics/1")
    assert details.status_code == 200
    assert b"Key Facts" in details.data
    assert b"Why It Matters" in details.data


def test_topic_reader_api(client):
    response = client.get("/api/topics/2")
    assert response.status_code == 200
    article = response.get_json()
    assert article["topic"]["title"] == "The Dyatlov Pass Incident"
    assert article["details"]["key_facts"]
    assert "GEMINI_API_KEY" not in article["details"]["overview"]
    assert all(t["id"] != 2 for t in article["related_topics"])
    assert client.get("/api/topics/999999").status_code == 404
    random_id = client.get("/api/topics/random?category=6").get_json()["id"]
    assert client.get(f"/api/topics/{random_id}").get_json()["topic"]["category_id"] == 6


def test_generate_topics_api(client):
    res = client.post("/api/topics/generate", json={"category_id": 8, "count": 4})
    assert res.status_code == 200
    data = res.get_json()
    assert data["source"] in ("gemini", "curated")
    assert len(data["topics"]) == 4

    bad = client.post("/api/topics/generate", json={"category_id": 9999})
    assert bad.status_code == 400


def test_surprise_and_status_apis(client):
    surprise = client.get("/api/surprise")
    assert surprise.status_code == 200
    s_data = surprise.get_json()
    assert s_data["kind"] in ("game", "experiment", "explore", "topic")
    assert s_data["url"]

    status = client.get("/api/status")
    assert status.status_code == 200
    assert status.get_json()["database"] == "sqlite-test"


def test_branding_config_override(monkeypatch):
    class CustomConfig(TestConfig):
        APP_NAME = "WonderBox"

    app = create_app(CustomConfig)
    with app.test_client() as client:
        res = client.get("/")
        assert res.status_code == 200
        assert b"WonderBox" in res.data


def test_404_page(client):
    res = client.get("/definitely-not-a-page")
    assert res.status_code == 404
    assert b"404" in res.data
