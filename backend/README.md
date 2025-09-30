Backend Sentiment Analysis API (Flask)

Quickstart

1) Create and activate a virtual environment (recommended)

Windows (PowerShell)
```
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

macOS/Linux (bash/zsh)
```
python3 -m venv .venv
source .venv/bin/activate
```

2) Install dependencies (from this backend directory)
```
pip install -r requirements.txt
```

Optional: To enable the Hugging Face transformers pipeline, install PyTorch CPU wheels (otherwise the app will automatically fall back to NLTK VADER):
```
pip install --index-url https://download.pytorch.org/whl/cpu torch torchvision torchaudio
```

3) Run the server (from this backend directory)
```
python app.py
```

The API will start on http://localhost:5000

Endpoint

- POST `/analyze`
  - Request JSON
    ```json
    { "comment": "string" }
    ```
  - Response JSON
    ```json
    { "sentiment": "Positive|Negative|Neutral", "confidence": 0.0 }
    ```

Examples

```
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{"comment":"I love this product, it works great!"}'
```

Notes

- The app prefers the transformers pipeline with `distilbert-base-uncased-finetuned-sst-2-english`.
- If transformers or an appropriate backend (e.g., PyTorch) is not available, it falls back to NLTK VADER automatically.
- Binary SST-2 outputs are mapped to Positive/Negative, with low-confidence predictions reported as Neutral.


