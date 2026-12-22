"""Routes for Interactive Game Discovery."""

from flask import Blueprint, jsonify, render_template, request

from models.category import CategoryModel
from models.game import GameModel
from services.recommendation_service import RecommendationService

games_bp = Blueprint("games", __name__)


@games_bp.route("/games")
def games_page():
    categories = CategoryModel.get_by_type("game")
    selected_category_id = request.args.get("category", type=int)
    selected_category = (
        CategoryModel.get_by_id(selected_category_id)
        if selected_category_id
        else None
    )
    games = GameModel.get_all(category_id=selected_category_id)
    return render_template(
        "games.html",
        categories=categories,
        selected_category=selected_category,
        games=games,
    )


@games_bp.route("/api/games")
def api_games():
    category_id = request.args.get("category", type=int)
    return jsonify({"games": GameModel.get_all(category_id=category_id)})


@games_bp.route("/api/games/random")
def api_random_game():
    category_id = request.args.get("category", type=int)
    game = RecommendationService.recommend_game(category_id=category_id)
    if not game:
        return jsonify({"error": "No games found for that category."}), 404
    return jsonify({"game": game})

