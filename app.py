"""Application factory and entry point for the digital discovery platform."""

from flask import Flask, render_template

from config import Config
from database.db import get_db_backend, init_db
from routes import discovery_bp, games_bp, learning_bp, main_bp
from services.ai_service import AIService


def create_app(config_class=Config) -> Flask:
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize database layer (MySQL primary, SQLite seeded fallback if enabled)
    init_db(app)

    # Register blueprints
    app.register_blueprint(main_bp)
    app.register_blueprint(games_bp)
    app.register_blueprint(learning_bp)
    app.register_blueprint(discovery_bp)

    # Global template variables (keeps project branding editable in one place)
    @app.context_processor
    def inject_globals():
        return {
            "app_name": app.config["APP_NAME"],
            "app_tagline": app.config["APP_TAGLINE"],
            "db_backend": get_db_backend(),
            "ai_enabled": AIService.is_gemini_configured(),
        }

    @app.errorhandler(404)
    def not_found(error):
        return render_template("base.html", not_found=True), 404

    return app


app = create_app()


if __name__ == "__main__":
    app.run(debug=app.config["DEBUG"], port=app.config["PORT"])

