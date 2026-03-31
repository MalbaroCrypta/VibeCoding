# VibeCoding Commerce

Production-grade e-commerce starter with **Next.js (frontend)** and **FastAPI (backend)**.

## Stack
- Frontend: Next.js 15, React 19, Tailwind CSS, Framer Motion
- Backend: FastAPI, SQLAlchemy, PostgreSQL, Redis, JWT
- Payments: Stripe, PayPal, Crypto (BTC/ETH) adapter-ready
- Infra: Docker Compose (app + Postgres + Redis)

## Quick start

```bash
docker compose up --build
```

Frontend: http://localhost:3000  
Backend docs: http://localhost:8000/docs

## Local development

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Features
- Product catalog with filters and search
- Product page with gallery and buy flow
- Animated cart + checkout
- JWT auth and account page
- Recommendations endpoint (category + popularity)
- Admin endpoints for products/orders/users
- Redis-backed response cache
- SEO metadata + sitemap/robots

## Environment
Copy `.env.example` to `.env` in both `frontend/` and `backend/` and fill secrets.
