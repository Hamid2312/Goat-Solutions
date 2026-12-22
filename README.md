# Goat Solutions

A clean, production-ready full-stack website built with **Next.js** (App Router, TypeScript, Tailwind CSS) and **FastAPI** (Python, Pydantic v2, SQLite persistence).

## Project Structure

```text
.
├── backend/
│   ├── app/
│   │   ├── config.py      # Environment-based settings
│   │   ├── data.py        # Service catalog data
│   │   ├── main.py        # FastAPI app, CORS, and routes
│   │   ├── schemas.py     # Pydantic request/response models
│   │   └── storage.py     # SQLite persistence layer
│   ├── tests/
│   │   └── test_api.py    # Automated API tests
│   ├── pyproject.toml     # Pytest & Ruff configuration
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── public/
    │   ├── brand/         # Official Goat Solutions SVG logos & symbols
    │   ├── icon-192.png
    │   └── icon-512.png
    ├── src/
    │   ├── app/           # Next.js App Router layout, icons, manifest & page
    │   ├── components/    # Modular UI components (including Logo.tsx)
    │   └── lib/           # Typed FastAPI client & site URL config
    ├── package.json
    ├── vercel.json        # Vercel Next.js build config
    └── .env.example
```

## Quick Start

### 1. Start the FastAPI Backend

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS / Linux:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

- API base URL: `http://127.0.0.1:8000`
- Interactive OpenAPI docs: `http://127.0.0.1:8000/docs`
- Health check: `http://127.0.0.1:8000/api/health`

Run backend tests:

```bash
cd backend
pytest -v
```

### 2. Start the Next.js Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | API metadata and doc links |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/services` | Returns the service catalog |
| `POST` | `/api/contact` | Validates and stores a contact inquiry |
| `POST` | `/api/newsletter` | Stores a newsletter subscriber (handles duplicates) |

## Environment Variables

### Backend (`backend/.env`)

- `ENVIRONMENT` — runtime environment name (default: `development`)
- `ALLOWED_ORIGINS` — comma-separated CORS origins (default: `http://localhost:3000,http://127.0.0.1:3000`)
- `DATABASE_PATH` — optional custom SQLite file path (default: `backend/data/goat_solutions.db`)

### Frontend (`frontend/.env.local`)

- `NEXT_PUBLIC_API_URL` — FastAPI base URL (default: `http://127.0.0.1:8000`)
- `NEXT_PUBLIC_SITE_URL` — production site URL used for Open Graph and JSON-LD metadata (default: `https://goatsolutions.dev`)

## Deploying on Vercel

Because this repository contains both `frontend/` (Next.js) and `backend/` (FastAPI), configure Vercel to build from `frontend`:

1. Open your project on Vercel → **Settings** → **General** → **Root Directory**.
2. Click **Edit**, enter `frontend`, and click **Save**.
3. Confirm **Framework Preset** is **Next.js** ([`frontend/vercel.json`](frontend/vercel.json) defines the framework, install, and build commands).
4. Optional: add environment variables under **Settings** → **Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` — your live Vercel or custom domain (e.g. `https://your-domain.com`)
   - `NEXT_PUBLIC_API_URL` — your deployed FastAPI backend URL
5. Click **Redeploy**.

## Verification

- Backend: `pytest -v` and `ruff check .` (inside `backend/`)
- Frontend: `npm run typecheck`, `npm run lint`, and `npm run build` (inside `frontend/`)
