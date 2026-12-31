"""Routes for Knowledge Exploration (Gemini AI + curated topic bank)."""

from flask import Blueprint, abort, jsonify, redirect, render_template, request, url_for

from models.category import CategoryModel
from models.topic import TopicModel
from services.ai_service import AIService
from services.recommendation_service import RecommendationService

learning_bp = Blueprint("learning", __name__)


@learning_bp.route("/learning")
def learning_page():
    categories = CategoryModel.get_by_type("learning")
    recent_topics = TopicModel.get_all(limit=6)
    return render_template(
        "learning.html",
        categories=categories,
        recent_topics=recent_topics,
    )


@learning_bp.route("/topics")
def topics_page():
    categories = CategoryModel.get_by_type("learning")
    category_id = request.args.get("category", type=int)
    should_generate = request.args.get("generate", "0") == "1"

    selected_category = (
        CategoryModel.get_by_id(category_id)
        if category_id
        else (categories[0] if categories else None)
    )
    if not selected_category:
        return render_template(
            "topics.html",
            categories=categories,
            selected_category=None,
            topics=[],
            source="curated",
            generated=False,
        )

    source = "database"
    generated = False
    if should_generate:
        suggestions, source = AIService.generate_topics(selected_category["name"], count=5)
        topics = []
        for item in suggestions:
            topic_id = TopicModel.create(
                title=item["title"],
                description=item["description"],
                category_id=selected_category["id"],
            )
            saved = TopicModel.get_by_id(topic_id)
            if saved:
                topics.append(saved)
        generated = True
    else:
        topics = TopicModel.get_all(category_id=selected_category["id"])
        # If no topics exist for this category yet, generate a starter batch automatically.
        if not topics:
            suggestions, source = AIService.generate_topics(selected_category["name"], count=5)
            for item in suggestions:
                topic_id = TopicModel.create(
                    title=item["title"],
                    description=item["description"],
                    category_id=selected_category["id"],
                )
                saved = TopicModel.get_by_id(topic_id)
                if saved:
                    topics.append(saved)
            generated = True

    return render_template(
        "topics.html",
        categories=categories,
        selected_category=selected_category,
        topics=topics,
        source=source,
        generated=generated,
    )


@learning_bp.route("/topics/random")
def random_topic():
    category_id = request.args.get("category", type=int)
    topic = RecommendationService.recommend_topic(category_id=category_id)
    if not topic:
        return redirect(url_for("learning.learning_page"))
    return redirect(url_for("learning.topic_details", topic_id=topic["id"]))


def _article(topic_id: int):
    topic = TopicModel.get_by_id(topic_id)
    if not topic:
        return None

    category_name = topic.get("category_name") or "General Curiosity"
    details = AIService.generate_topic_details(
        title=topic["title"],
        category_name=category_name,
        teaser=topic.get("description") or "",
    )
    related_topics = [
        t
        for t in TopicModel.get_all(category_id=topic["category_id"], limit=5)
        if t["id"] != topic["id"]
    ][:3]

    return {"topic": topic, "details": details, "related_topics": related_topics}


@learning_bp.route("/topics/<int:topic_id>")
def topic_details(topic_id: int):
    article = _article(topic_id)
    if not article:
        abort(404)
    return render_template("topic_details.html", **article)


@learning_bp.route("/api/topics/<int:topic_id>")
def api_topic_details(topic_id: int):
    article = _article(topic_id)
    if not article:
        return jsonify(error="Topic not found"), 404
    return jsonify(article)


@learning_bp.route("/api/topics/random")
def api_random_topic():
    topic = RecommendationService.recommend_topic(request.args.get("category", type=int))
    if not topic:
        return jsonify(error="No topics available"), 404
    return jsonify(id=topic["id"])


@learning_bp.route("/api/topics/generate", methods=["POST"])
def api_generate_topics():
    payload = request.get_json(silent=True) or {}
    category_id = payload.get("category_id")
    try:
        count = max(1, min(int(payload.get("count", 5)), 8))
    except (TypeError, ValueError):
        count = 5

    category = CategoryModel.get_by_id(int(category_id)) if category_id else None
    if not category:
        return jsonify({"error": "Valid category_id is required."}), 400

    suggestions, source = AIService.generate_topics(category["name"], count=count)
    saved_topics = []
    for item in suggestions:
        topic_id = TopicModel.create(
            title=item["title"],
            description=item["description"],
            category_id=category["id"],
        )
        saved = TopicModel.get_by_id(topic_id)
        if saved:
            saved_topics.append(saved)

    return jsonify(
        {
            "category": category,
            "source": source,
            "topics": saved_topics,
        }
    )

