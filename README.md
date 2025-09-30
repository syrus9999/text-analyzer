# TextAnalyzer

TextAnalyzer is a small full‑stack app for quick sentiment analysis of short text. The React frontend offers a modern dark UI with animations and a modal, while the Flask backend exposes a simple `/analyze` API that returns Positive, Negative, or Neutral with a confidence score.

## Features

- React single‑page app (Home, About, How To Use, Using Modal, Team, Contact)
- Dark theme with toggle (persisted) and smooth animations (Framer Motion)
- Reusable modal component for results
- Flask API with Transformers → VADER fallback
- Vite dev proxy for seamless local development

## Project Structure

```
C:\cursor editor
├─ backend
│  ├─ app.py               # Flask app with /analyze
│  ├─ requirements.txt     # Backend dependencies
│  └─ venv/                # Python virtual environment
└─ frontend
   ├─ index.html
   ├─ vite.config.js       # Dev proxy /api → http://localhost:5000
   ├─ package.json
   └─ src
      ├─ components
      │  ├─ Layout.jsx     # Header/nav/footer + theme toggle
      │  ├─ Modal.jsx
      │  └─ ThemeToggle.jsx
      ├─ lib/api.js        # analyzeComment() helper
      ├─ pages             # Home, About, HowToUse, UsingModal, Team, Contact
      ├─ App.jsx           # Routes
      ├─ App.css           # App styles
      ├─ index.css         # Theme tokens and global styles
      └─ main.jsx          # React root + BrowserRouter
```

## Prerequisites

- Node.js 18+ (20+ recommended)
- Python 3.11+

## Getting Started (Windows PowerShell)

1) Backend – start Flask API on port 5000

```powershell
cd "C:\cursor editor\backend"
# Activate venv if not active
. .\venv\Scripts\Activate.ps1
# Install dependencies
pip install -r requirements.txt
# Run the API
python .\app.py
```

2) Frontend – start Vite dev server

```powershell
cd "C:\cursor editor\frontend"
npm install
npm run dev
```

Open the URL shown by Vite (usually `http://localhost:5173`). The frontend calls the backend via the dev proxy: it POSTs to `/api/analyze`, which proxies to `http://localhost:5000/analyze`.

## API

- POST `/analyze`
  - Request body (JSON):
    ```json
    { "comment": "I love this app!" }
    ```
  - Response (JSON):
    ```json
    { "sentiment": "Positive", "confidence": 0.98 }
    ```
  - Errors:
    - 400: invalid/missing `comment`
    - 413: comment too long (>5000 chars)
    - 415: wrong content type
    - 500: internal server error

## How Sentiment Works

- Primary: Hugging Face Transformers pipeline (`distilbert-base-uncased-finetuned-sst-2-english`).
- Fallback: NLTK VADER (downloads `vader_lexicon` on first use if missing).
- Output mapping: model scores → Positive/Negative; low confidence mapped to Neutral.

## Configuration

- Dev proxy: `frontend/vite.config.js` maps `/api` → `http://localhost:5000` (with path rewrite).
- Theme: CSS variables in `frontend/src/index.css` (`--bg`, `--text`, `--panel`, `--border`). Toggle persisted in `localStorage`.

## Troubleshooting

- 500 (Internal Server Error) from `/api/analyze`:
  - Ensure backend is running on port 5000.
  - Check backend console for the traceback.
  - If offline, VADER lexicon may not download automatically. Pre‑download in Python:
    ```python
    import nltk
    nltk.download('vader_lexicon')
    ```
  - Try a direct call to verify:
    ```powershell
    Invoke-RestMethod -Uri http://localhost:5000/analyze -Method Post -Body (@{comment='I love this app!'} | ConvertTo-Json) -ContentType application/json
    ```

- Dev proxy not working:
  - Confirm the frontend calls `/api/analyze` (not `/analyze`).
  - Restart `npm run dev` after editing `vite.config.js`.

- JSX parse error in About page:
  - We render the API example via a string constant to avoid JSX brace parsing issues.

## Build & Preview

```powershell
cd "C:\cursor editor\frontend"
npm run build
npm run preview
```

`frontend/dist/` contains the production build. If deploying the frontend separately from the API, configure the base URL for the API (replace the dev proxy with your deployment URL) and ensure CORS/Reverse Proxy is set up.

## Deployment Notes

- Backend: Deploy on any WSGI‑capable host (e.g., Gunicorn/Waitress behind Nginx/IIS). If using Transformers, ensure model/cache availability or rely on VADER fallback.
- Frontend: Deploy static output (`frontend/dist`) to any static host (Vercel/Netlify/S3+CloudFront). Point `/api` to your backend origin via reverse proxy or environment configuration.

## Credits

- Frontend: React, Vite, Framer Motion
- Backend: Flask, Transformers (SST‑2), NLTK VADER

---

For feature requests (batch analysis, CSV upload, additional languages/models), open an issue or reach out and we can extend the app.
