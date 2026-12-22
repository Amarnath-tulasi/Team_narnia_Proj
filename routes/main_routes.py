"""Main routes: Homepage, Surprise Me randomizer, and platform status."""

from flask import Blueprint, jsonify, render_template

from database.db import get_db_backend
from models.game import DiscoveryModel, GameModel
from models.topic import TopicModel
from services.ai_service import AIService
from services.recommendation_service import RecommendationService

main_bp = Blueprint("main", __name__)


@main_bp.route("/")
def index():
    counts = {
        "games": len(GameModel.get_all()),
        "experiments": len(DiscoveryModel.get_all(group="experiment")),
        "explore": len(DiscoveryModel.get_all(group="explore")),
        "topics": len(TopicModel.get_all()),
    }
    return render_template("index.html", counts=counts)


@main_bp.route("/api/surprise")
def api_surprise():
    return jsonify(RecommendationService.surprise_me())


@main_bp.route("/api/status")
def api_status():
    return jsonify(
        {
            "database": get_db_backend(),
            "gemini_configured": AIService.is_gemini_configured(),
        }
    )

