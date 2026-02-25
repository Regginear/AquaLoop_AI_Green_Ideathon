# AquaLoop — AI Water Intelligence Platform

Modern full‑stack app to simulate and optimize data‑center cooling for 60%+ freshwater reduction.

## Tech Stack
- Frontend: Next.js (App Router), Tailwind CSS, Framer Motion, Chart.js, Three.js
- Backend: FastAPI (Python 3.11), SQLAlchemy, JWT auth
- DB: PostgreSQL (defaults to SQLite if `DATABASE_URL` is unset)
- Containers: Dockerfiles + `infra/docker-compose.yml`

## Run Locally (dev)
### Backend
```
cd api
python -m venv .venv
.\.venv\Scripts\Activate.ps1   # or source .venv/bin/activate
pip install -r requirements.txt
$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/aqualoop"   # omit for SQLite
$env:AQUALOOP_SECRET="supersecretchange"
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Frontend
```
cd frontend
npm install
$env:NEXT_PUBLIC_API_BASE="http://localhost:8000"
npm run dev
```
Open http://localhost:3000

## Run with Docker Compose
```
cd infra
docker compose up --build
```
Services:
- Frontend: http://localhost:3000
- API: http://localhost:8000
- Postgres: localhost:5432 (user/pass: postgres/postgres, db: aqualoop)

## Main User Flow
1) Sign up / log in
2) Create a Scenario (location, climate, load, cooling & water source, size, peak hours)
3) Run “AI Optimization” to generate analysis (water consumption, reduction %, efficiency, recommendations)
4) Explore What‑ifs in Simulation Lab
5) Download PDF reports (Sustainability / Water Efficiency)
6) Monitor Alerts; Admins can view users and simulations

## Notes
- Data persists in Postgres when `DATABASE_URL` is set; otherwise a local `aqualoop.db` SQLite file is used.
- CORS is open for local dev; tighten for production.
- Reports save to `data/reports/` on the API container/host.
