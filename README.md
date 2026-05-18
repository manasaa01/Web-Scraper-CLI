# Web Scraper CLI

Small end-to-end starter project for driving a Playwright browser from a terminal-style UI.

## Stack

- Backend: FastAPI + Playwright
- Frontend: React + Vite

## Project structure

```text
backend/
  app/
    main.py
    models/
    routes/
    services/
frontend/
  src/
README.md
```

## Backend setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python -m playwright install
uvicorn app.main:app --reload
```

Backend runs at `http://127.0.0.1:8000`.

## Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://127.0.0.1:5173`.

## API commands

Send `POST /api/execute` with a JSON body shaped like:

```json
{
  "session_id": "your-session-id",
  "command": "navigate",
  "url": "https://example.com",
  "selector": "h1",
  "timeout_ms": 30000
}
```

Supported commands:

- `navigate`
- `show`
- `capture`
- `click`
- `extract`
- `screenshot`

## Example terminal commands

- `navigate {"url":"https://example.com"}`
- `show`
- `extract {"selector":"h1"}`
- `click {"selector":"a"}`
- `capture {"selector":"body"}`
- `screenshot`

## Notes

- Each `session_id` maps to a persistent Playwright page.
- `reset` closes the page context for a session.
- Screenshots are returned as base64 PNG data.

