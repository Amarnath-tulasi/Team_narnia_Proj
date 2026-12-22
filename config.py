import os
from dotenv import load_dotenv

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))


class Config:
    # Configurable branding so the project name can be changed effortlessly
    APP_NAME = os.getenv("APP_NAME", "The Curiosity Machine")
    APP_TAGLINE = os.getenv("APP_TAGLINE", "A little curiosity goes a long way.")

    # Flask settings
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key-change-me")
    DEBUG = os.getenv("FLASK_ENV", "development").lower() == "development"
    PORT = int(os.getenv("PORT", "5000"))

    # MySQL settings
    DB_HOST = os.getenv("DB_HOST", "localhost")
    DB_PORT = int(os.getenv("DB_PORT", "3306"))
    DB_USER = os.getenv("DB_USER", "root")
    DB_PASSWORD = os.getenv("DB_PASSWORD", "")
    DB_NAME = os.getenv("DB_NAME", "curiosity_machine")

    # Graceful fallback to local SQLite seeded with identical schema when MySQL is offline
    DB_ALLOW_FALLBACK = os.getenv("DB_ALLOW_FALLBACK", "true").lower() in ("1", "true", "yes")
    SQLITE_FALLBACK_PATH = os.getenv(
        "SQLITE_FALLBACK_PATH",
        os.path.join(BASE_DIR, "database", "fallback.db"),
    )

    # Gemini API settings
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
    GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash").strip()


class TestConfig(Config):
    TESTING = True
    DEBUG = False
    DB_ALLOW_FALLBACK = True
    SQLITE_FALLBACK_PATH = ":memory:"
    GEMINI_API_KEY = ""

