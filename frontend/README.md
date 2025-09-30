# TextAnalyzer Frontend

TextAnalyzer is a React + Vite single‑page app that connects to a Flask backend for sentiment analysis. It features a dark theme, animated UI, and a reusable modal.

## Scripts

- `npm run dev` – start Vite dev server
- `npm run build` – production build
- `npm run preview` – preview production build

## Pages

- Home – overview and quick CTAs
- About – model details and API example
- How To Use – steps and tips
- Using Modal – live demo that calls the backend
- Team – team members
- Contact – simple form (client‑side)

## Dev Proxy

Requests to `/api/*` are proxied to `http://localhost:5000/*` (see `vite.config.js`). The Using Modal page posts to `/api/analyze`.

## Styling

- Global theme tokens in `src/index.css` (`--bg`, `--text`, `--panel`, `--border`)
- App styles in `src/App.css` (layout, hero, modal, team, contact)
- Dark/Light toggle persisted in `localStorage`

## Troubleshooting

- 500 from `/api/analyze`: ensure backend is running, check backend logs. If offline and VADER lexicon is missing, run in Python:
  ```python
  import nltk; nltk.download('vader_lexicon')
  ```
- JSX parse errors in About: we render the API example via a string constant to avoid JSX brace parsing.
