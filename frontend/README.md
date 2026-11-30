# BankWise AI - Frontend

React chat UI for the BankWise AI backend (`chatbot/api.py`).
Stack: Vite + React (JavaScript), Tailwind CSS, react-markdown.

## Run

Terminal 1 (repo root, backend):

    uvicorn chatbot.api:app --reload

Terminal 2 (this folder):

    npm install
    npm run dev

Open http://localhost:5173

## Configuration

Copy `.env.example` to `.env` to change the backend address (default `http://localhost:8000`).
The backend must allow the frontend origin in `CORS_ORIGINS` (already includes localhost:5173).

## What it calls

- `POST /chat` with `{session_id, message}`: shows `answer`, `sources`, `disclaimers`, `suggestions`
- `POST /reset` when you press "New chat"
- `GET /health` once on load, to warn when the backend is down

The eligibility disclaimer comes in its own field (`disclaimers`), so it is shown in a separate notice box.

## Editing texts and ready questions

`src/constants.js`

## Build

    npm run build     # output in dist/
