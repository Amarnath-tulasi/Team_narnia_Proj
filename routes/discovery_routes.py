"""Routes for Experiment (creative tools & simulations) and Explore (unusual web)."""

from flask import Blueprint, jsonify, render_template, request

from models.game import DiscoveryModel
from services.recommendation_service import RecommendationService

discovery_bp = Blueprint("discovery", __name__)


def _render_discovery_group(group: str):
    selected_sub = request.args.get("category", "").strip() or None
    categories = DiscoveryModel.get_categories(group=group)
    items = DiscoveryModel.get_all(category=selected_sub, group=group)

    if group == "experiment":
        meta = {
            "group": "experiment",
            "title": "Experiment",
            "subtitle": "Creative tools, simulations, and unusual interactive experiments.",
            "badge": "Interactive Lab",
            "accent": "purple",
            "cta": "Launch Experiment",
            "random_label": "Pick Random Experiment",
            "page_endpoint": "discovery.experiments_page",
        }
    else:
        meta = {
            "group": "explore",
            "title": "Explore the Internet",
            "subtitle": "Discover strange, beautiful, and unexpected corners of the web.",
            "badge": "Web Curiosities",
            "accent": "bronze",
            "cta": "Visit Website",
            "random_label": "Pick Random Corner",
            "page_endpoint": "discovery.explore_page",
        }

    return render_template(
        "discoveries.html",
        meta=meta,
        categories=categories,
        selected_category=selected_sub,
        items=items,
    )


@discovery_bp.route("/experiments")
def experiments_page():
    return _render_discovery_group("experiment")


@discovery_bp.route("/explore")
def explore_page():
    return _render_discovery_group("explore")


@discovery_bp.route("/api/discoveries")
def api_discoveries():
    group = request.args.get("group")
    category = request.args.get("category")
    return jsonify({"discoveries": DiscoveryModel.get_all(category=category, group=group)})


@discovery_bp.route("/api/discoveries/random")
def api_random_discovery():
    group = request.args.get("group")
    category = request.args.get("category")
    item = RecommendationService.recommend_discovery(group=group, category=category)
    if not item:
        return jsonify({"error": "No discoveries found for that filter."}), 404
    return jsonify({"discovery": item})

