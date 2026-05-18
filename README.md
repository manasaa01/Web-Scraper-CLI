# 🚀 Web Scraper CLI

A full-stack browser automation and web scraping platform built using Python, FastAPI, Playwright, and React.

A web scraper is a tool that allows you to navigate a website through code, and in the process, capture information from the presented web pages.

As part of the last backend project of this list, you’ll be implementing your very own web scraper CLI tool. This tool will take input from the user with a list of preset commands, such as:

    show code: to list the HTML code of the current page.

    navigate: to open a new URL

    capture: this will return a subsection of the HTML of the current page using the CSS selector you specify.

    click on: this command will trigger a click on a particular HTML element using a CSS selector provided.

<img width="907" height="469" alt="image" src="https://github.com/user-attachments/assets/043cbbfb-efbe-41b5-9c66-d0537bd05184" />


---

# ✨ Features

## Core Features

- 🌐 Navigate to any website
- 📄 View full HTML source
- 🎯 Capture elements using CSS selectors
- 🖱️ Click buttons and links automatically
- 📝 Extract text content
- 📸 Take screenshots
- 🔄 Persistent browser sessions
- 💻 Interactive terminal interface
- 

# Project Structure

```text
web-scraper-cli/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   │
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── terminal/
│   │   ├── pages/
│   │   ├── api/
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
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

