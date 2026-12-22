"""Gemini AI integration with rich curated offline fallback."""

from __future__ import annotations

import json
import logging
import random
import re
from typing import Any

from flask import current_app

logger = logging.getLogger(__name__)


# Curated fallback topic bank used when GEMINI_API_KEY is missing or unreachable
_FALLBACK_TOPICS: dict[str, list[dict[str, str]]] = {
    "Mysteries": [
        {
            "title": "The Voynich Manuscript",
            "description": "A 15th-century illustrated codex written in an unknown script that cryptographers and linguists still cannot decode.",
        },
        {
            "title": "The Dyatlov Pass Incident",
            "description": "Why nine experienced hikers fled their tent into subzero Ural Mountain darkness in 1959 under baffling circumstances.",
        },
        {
            "title": "The Wow! Signal",
            "description": "A powerful 72-second narrowband radio signal detected in 1977 that matched predictions for an interstellar transmission—and never repeated.",
        },
        {
            "title": "The Taos Hum",
            "description": "A persistent low-frequency droning sound heard by a small fraction of residents in Taos, New Mexico, with no confirmed source.",
        },
        {
            "title": "The Mary Celeste",
            "description": "An ocean-worthy merchant ship found drifting empty in the Atlantic in 1872 with cargo intact and a missing crew.",
        },
        {
            "title": "The Disappearance of the Roanoke Colony",
            "description": "Over 100 settlers vanished from an island off North Carolina in 1590, leaving only the word 'CROATOAN' carved into a post.",
        },
    ],
    "Conspiracy Theories": [
        {
            "title": "The Dead Internet Theory",
            "description": "The unsettling idea that a growing fraction of online activity is now driven by bots rather than human beings.",
        },
        {
            "title": "The Simulation Hypothesis",
            "description": "Arguments from philosophers and physicists over whether our reality could be an extraordinarily detailed computation.",
        },
        {
            "title": "The Phantom Time Hypothesis",
            "description": "A quirky theory claiming 297 years of the Early Middle Ages were fabricated—and how astronomical records disprove it.",
        },
        {
            "title": "The Polybius Arcade Machine",
            "description": "The urban legend of a mysterious 1981 Portland arcade cabinet said to cause vivid nightmares and attract shadowy men in black.",
        },
        {
            "title": "Numbers Stations",
            "description": "Real shortwave radio broadcasts reading endless coded strings of digits—widely believed to send instructions to covert agents.",
        },
    ],
    "Technology": [
        {
            "title": "The First Computer Bug",
            "description": "How a real moth trapped inside a Harvard Mark II relay in 1947 cemented the word 'debugging' in computing history.",
        },
        {
            "title": "Zero-Knowledge Proofs",
            "description": "How cryptography lets you prove you know a secret without ever revealing a single clue about the secret itself.",
        },
        {
            "title": "The Y2K Bug",
            "description": "Why storing years as two digits nearly scrambled global infrastructure—and the quiet army of engineers who stopped it.",
        },
        {
            "title": "Project Loon",
            "description": "The ambitious attempt to beam internet access to remote corners of Earth using high-altitude solar-powered balloons.",
        },
        {
            "title": "The Story of Git",
            "description": "How Linus Torvalds built the version control system that powers modern software in less than two weeks after a licensing dispute.",
        },
    ],
    "Science": [
        {
            "title": "The Immortal Jellyfish",
            "description": "Turritopsis dohrnii can revert its adult cells back to an earlier polyp stage, effectively resetting its biological clock.",
        },
        {
            "title": "Quantum Entanglement",
            "description": "Two particles separated by vast distances can share correlated states in ways that baffled even Albert Einstein.",
        },
        {
            "title": "The Mpemba Effect",
            "description": "The strange, hotly debated observation that hot water can sometimes freeze faster than cold water under specific conditions.",
        },
        {
            "title": "Slime Mold Problem-Solving",
            "description": "A brainless single-celled organism once recreated an optimized layout of the Tokyo rail network using only oat flakes.",
        },
        {
            "title": "Tardigrade Cryptobiosis",
            "description": "Microscopic 'water bears' can dehydrate into a glass-like state to survive radiation, extreme cold, and the vacuum of space.",
        },
    ],
    "History": [
        {
            "title": "The Antikythera Mechanism",
            "description": "A 2,000-year-old bronze gearwork device pulled from a shipwreck that predicted eclipses and planetary motions.",
        },
        {
            "title": "The Great Emu War",
            "description": "In 1932, Australia deployed soldiers with machine guns to curb emu crop damage—and the emus famously came out ahead.",
        },
        {
            "title": "The Dancing Plague of 1518",
            "description": "Dozens of residents in Strasbourg began dancing uncontrollably in the streets for weeks—and historians still debate why.",
        },
        {
            "title": "The Library of Alexandria",
            "description": "How the legendary ancient center of scholarship actually declined gradually over centuries rather than burning in one dramatic night.",
        },
        {
            "title": "The Year Without a Summer",
            "description": "An 1815 volcanic eruption dimmed skies across the globe in 1816, triggering frost in June and inspiring the writing of Frankenstein.",
        },
    ],
    "Psychology": [
        {
            "title": "The Baader-Meinhof Phenomenon",
            "description": "Why a brand-new word or car model suddenly seems to appear everywhere the moment you first notice it.",
        },
        {
            "title": "The Mandela Effect",
            "description": "How large groups of unrelated people can vividly share identical false memories of famous events and logos.",
        },
        {
            "title": "The Spotlight Effect",
            "description": "Why we dramatically overestimate how closely strangers notice our outfits, mistakes, and awkward moments.",
        },
        {
            "title": "The Tetris Effect",
            "description": "How spending hours on a repetitive pattern-based activity rewires what you visualize when closing your eyes.",
        },
        {
            "title": "Capgras Delusion",
            "description": "A rare neurological condition where someone recognizes a loved one's face perfectly yet feels convinced they are an imposter.",
        },
    ],
    "Space & Cosmos": [
        {
            "title": "The Fermi Paradox",
            "description": "If the galaxy has billions of habitable planets, why have we not spotted a single unmistakable sign of alien life?",
        },
        {
            "title": "The Great Attractor",
            "description": "A mysterious gravitational anomaly pulling the Milky Way and thousands of nearby galaxies toward an obscured patch of space.",
        },
        {
            "title": "Bootes Void",
            "description": "An eerily empty sphere of space roughly 330 million light-years wide containing far fewer galaxies than expected.",
        },
        {
            "title": "The Pale Blue Dot",
            "description": "Voyager 1 turned its camera around from 6 billion kilometers away to capture Earth as a fragile speck suspended in a sunbeam.",
        },
        {
            "title": "Rogue Planets",
            "description": "Billions of orphaned worlds drifting silently through interstellar darkness without a star to orbit.",
        },
    ],
}


def _strip_json_fences(raw_text: str) -> str:
    cleaned = raw_text.strip()
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    return cleaned.strip()


class AIService:
    @staticmethod
    def is_gemini_configured() -> bool:
        try:
            key = (current_app.config.get("GEMINI_API_KEY") or "").strip()
            return bool(key)
        except RuntimeError:
            return False

    @staticmethod
    def _call_gemini(prompt: str) -> str | None:
        api_key = (current_app.config.get("GEMINI_API_KEY") or "").strip()
        model_name = (current_app.config.get("GEMINI_MODEL") or "gemini-2.5-flash").strip()
        if not api_key:
            return None

        try:
            from google import genai

            client = genai.Client(api_key=api_key)
            response = client.models.generate_content(
                model=model_name,
                contents=prompt,
            )
            text = getattr(response, "text", None)
            if text:
                return text
        except Exception as exc:
            logger.warning("Gemini API call failed; falling back to curated content: %s", exc)
        return None

    @staticmethod
    def generate_topics(category_name: str, count: int = 5) -> tuple[list[dict[str, str]], str]:
        """Return (list of {title, description}, source_label) for a learning category."""
        prompt = (
            f"Generate {count} genuinely fascinating, surprising, and accurate topics "
            f"in the category '{category_name}' for a curiosity discovery platform. "
            "Respond ONLY with a valid JSON array where each element has two keys: "
            '"title" (concise, intriguing, max 8 words) and "description" (1-2 engaging sentences, max 35 words). '
            "Do not include markdown code fences or extra commentary."
        )

        raw = AIService._call_gemini(prompt)
        if raw:
            try:
                parsed = json.loads(_strip_json_fences(raw))
                if isinstance(parsed, list):
                    valid = [
                        {
                            "title": str(item.get("title", "")).strip(),
                            "description": str(item.get("description", "")).strip(),
                        }
                        for item in parsed
                        if isinstance(item, dict) and item.get("title") and item.get("description")
                    ]
                    if valid:
                        return valid[:count], "gemini"
            except Exception as exc:
                logger.warning("Could not parse Gemini JSON response: %s", exc)

        # Curated offline fallback
        pool = list(_FALLBACK_TOPICS.get(category_name, []))
        if not pool:
            # Mix across all pools if category is custom
            for items in _FALLBACK_TOPICS.values():
                pool.extend(items)
        random.shuffle(pool)
        return pool[:count], "curated"

    @staticmethod
    def generate_topic_details(title: str, category_name: str, teaser: str = "") -> dict[str, Any]:
        """Return structured deep-dive explanation for a selected topic."""
        prompt = (
            f"Write an engaging, well-structured rabbit-hole explainer about '{title}' "
            f"(category: {category_name}). "
            f"Context: {teaser}\n\n"
            "Respond ONLY with a valid JSON object containing these exact keys:\n"
            '- "hook": 1-2 sentence intriguing opening line\n'
            '- "overview": 2-3 clear paragraphs separated by \\n\\n\n'
            '- "key_facts": array of 4 concise, memorable bullet facts (strings)\n'
            '- "why_it_matters": 1 short paragraph explaining the broader takeaway\n'
            '- "further_questions": array of 3 curiosity-sparking follow-up questions to explore next\n'
            "Stay factually grounded (for conspiracy theories or mysteries, present them objectively "
            "and distinguish known evidence from speculation). No markdown code fences."
        )

        raw = AIService._call_gemini(prompt)
        if raw:
            try:
                parsed = json.loads(_strip_json_fences(raw))
                if isinstance(parsed, dict) and parsed.get("overview"):
                    parsed["source"] = "gemini"
                    return parsed
            except Exception as exc:
                logger.warning("Could not parse Gemini detail JSON: %s", exc)

        # Curated offline structured explainer
        clean_teaser = teaser.strip() or f"{title} is one of the standout rabbit holes inside {category_name}."
        return {
            "hook": clean_teaser,
            "overview": (
                f"{title} captures the imagination because it sits right at the edge of what feels familiar. "
                f"Within {category_name.lower()}, few stories spark as many 'wait—how is that even possible?' moments.\n\n"
                f"When researchers, enthusiasts, and historians dig into {title}, they typically examine the gap "
                "between first impressions and verifiable evidence. That contrast—between intuition, documented facts, "
                "and unanswered questions—is exactly what makes it such a rewarding rabbit hole to explore.\n\n"
                "To unlock full AI-generated deep dives tailored dynamically to any topic, add your GEMINI_API_KEY "
                "to the project's .env file and refresh this page."
            ),
            "key_facts": [
                f"Categorized under {category_name}, making it a popular gateway into deeper curiosity threads.",
                "Combines surprising observations with debates among experts, skeptics, and storytellers.",
                "Shows how careful evidence-checking often reveals layers stranger than the original myth.",
                "Connects naturally to neighboring fields—from science and technology to human perception.",
            ],
            "why_it_matters": (
                f"Exploring subjects like {title} trains the habit of asking sharper questions. "
                "Even when an answer isn't completely settled, understanding what we know—and how we know it—"
                "makes the world far more interesting to navigate."
            ),
            "further_questions": [
                f"What is the strongest verified evidence behind {title}?",
                f"How did public understanding of {title} evolve over time?",
                f"What lesser-known event or concept in {category_name} connects directly to this?",
            ],
            "source": "curated",
        }

