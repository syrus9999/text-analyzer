import json
import logging
from typing import Dict, Optional, Tuple

from flask import Flask, jsonify, request


class SentimentAnalyzer:
    """Sentiment analyzer that prefers Hugging Face transformers and falls back to NLTK VADER.

    Public method:
      - analyze(comment: str) -> Tuple[str, float]
    """

    def __init__(self) -> None:
        self._transformers_pipeline = None  # type: ignore[var-annotated]
        self._initialize_transformers()
        if self._transformers_pipeline is None:
            self._initialize_vader()

    def _initialize_transformers(self) -> None:
        try:
            # Lazy import so environments without transformers/torch can still run with VADER
            from transformers import pipeline  # type: ignore

            self._transformers_pipeline = pipeline(
                "sentiment-analysis",
                model="distilbert-base-uncased-finetuned-sst-2-english",
            )
            logging.info("Loaded transformers sentiment pipeline (SST-2 model).")
        except Exception as exc:  # noqa: BLE001 - broad to allow graceful fallback
            logging.warning("Transformers pipeline unavailable, falling back to VADER: %s", exc)
            self._transformers_pipeline = None

    def _initialize_vader(self) -> None:
        # NLTK VADER setup
        try:
            import nltk  # type: ignore
            from nltk.sentiment import SentimentIntensityAnalyzer  # type: ignore

            try:
                # Ensure lexicon is present
                nltk.data.find("sentiment/vader_lexicon.zip")
            except LookupError:
                nltk.download("vader_lexicon")

            self._vader = SentimentIntensityAnalyzer()  # type: ignore[attr-defined]
            logging.info("Loaded NLTK VADER sentiment analyzer.")
        except Exception as exc:  # noqa: BLE001
            logging.error("Failed to initialize any sentiment analyzer: %s", exc)
            raise

    def analyze(self, comment: str) -> Tuple[str, float]:
        """Return (sentiment_label, confidence) with confidence in [0, 1]."""
        if self._transformers_pipeline is not None:
            return self._analyze_with_transformers(comment)
        return self._analyze_with_vader(comment)

    @staticmethod
    def _map_binary_to_trinary(label: str, score: float, neutral_threshold: float = 0.6) -> Tuple[str, float]:
        """Map binary SST-2 output to Positive/Negative/Neutral with a simple rule.

        If model confidence (score) is below neutral_threshold for the predicted class,
        return Neutral. Confidence is mapped so that low-confidence predictions approach 0,
        high-confidence approach 1.
        """
        normalized_score = max(0.0, min(1.0, float(score)))
        if label.upper() not in {"POSITIVE", "NEGATIVE"}:
            # Unexpected label; treat as neutral with low confidence
            return "Neutral", 0.5

        if normalized_score < neutral_threshold:
            # Compute a low confidence for neutral around 0.5, decreasing as it nears 0.5
            confidence = max(0.0, 1.0 - abs(0.5 - normalized_score) * 2.0)
            return "Neutral", round(confidence, 4)

        mapped_label = "Positive" if label.upper() == "POSITIVE" else "Negative"
        return mapped_label, round(normalized_score, 4)

    def _analyze_with_transformers(self, comment: str) -> Tuple[str, float]:
        assert self._transformers_pipeline is not None
        result = self._transformers_pipeline(comment, truncation=True)
        # result is typically a list like: [{"label": "POSITIVE", "score": 0.99}]
        if isinstance(result, list) and result:
            item = result[0]
        else:
            item = result

        label = str(item.get("label", "")).upper()
        score = float(item.get("score", 0.0))
        return self._map_binary_to_trinary(label, score)

    def _analyze_with_vader(self, comment: str) -> Tuple[str, float]:
        from nltk.sentiment import SentimentIntensityAnalyzer  # type: ignore

        # Initialize if missing (should be set in __init__, but keep robust)
        if not hasattr(self, "_vader") or self._vader is None:
            self._initialize_vader()
        sia: SentimentIntensityAnalyzer = self._vader  # type: ignore[assignment]
        scores: Dict[str, float] = sia.polarity_scores(comment)
        compound = float(scores.get("compound", 0.0))

        if compound >= 0.05:
            return "Positive", round(min(1.0, abs(compound)), 4)
        if compound <= -0.05:
            return "Negative", round(min(1.0, abs(compound)), 4)
        return "Neutral", round(1.0 - abs(compound), 4)


def create_app() -> Flask:
    app = Flask(__name__)
    analyzer = SentimentAnalyzer()

    @app.route("/analyze", methods=["POST"])
    def analyze_route():
        # Validate JSON
        if not request.is_json:
            return jsonify({"error": "Invalid content type. Expected application/json."}), 415
        try:
            payload = request.get_json(silent=False)
        except Exception:
            return jsonify({"error": "Malformed JSON body."}), 400

        if not isinstance(payload, dict):
            return jsonify({"error": "JSON body must be an object."}), 400

        comment = payload.get("comment")
        if not isinstance(comment, str):
            return jsonify({"error": "Field 'comment' must be a string."}), 400

        comment_text = comment.strip()
        if len(comment_text) == 0:
            return jsonify({"error": "Field 'comment' cannot be empty."}), 400
        if len(comment_text) > 5000:
            return jsonify({"error": "Field 'comment' exceeds 5000 characters."}), 413

        try:
            sentiment, confidence = analyzer.analyze(comment_text)
            response = {"sentiment": sentiment, "confidence": float(confidence)}
            return jsonify(response), 200
        except Exception as exc:  # noqa: BLE001
            logging.exception("Unexpected error during analysis: %s", exc)
            return jsonify({"error": "Internal server error."}), 500

    return app


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s: %(message)s")
    app = create_app()
    # Bind to 0.0.0.0 for container/VM friendliness
    app.run(host="0.0.0.0", port=5000)



