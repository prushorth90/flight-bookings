# Flight Bookings

A production-oriented monorepo foundation for flight search and booking. The initial stack provides a React web shell, FastAPI service, PostgreSQL database, migration tooling, containerized local development, and a Spark workload module without committing to business-domain implementation yet.

## Repository layout

```text
frontend/             React, TypeScript, and Vite
backend/              FastAPI, SQLAlchemy 2, Pydantic, and Alembic
spark-jobs/           Scala and Apache Spark workloads
infrastructure/       Deployable infrastructure definitions
.github/workflows/    CI checks and container publishing
docker-compose.yml    Local application stack
```

## Run locally

Requirements: Docker Desktop with Docker Compose.

```bash
cp .env.example .env
docker compose up --build
```

Open:

- Web application: http://localhost:5173
- API documentation: http://localhost:8000/docs
- Health endpoint: http://localhost:8000/health

Stop the stack with `docker compose down`. Add `--volumes` to remove local PostgreSQL data as well.

## Configuration

The root `.env.example` documents local Compose settings. Compose defaults allow the stack to start without copying the file, while a local `.env` can override ports and credentials. Never use the example database password in a deployed environment.

Backend settings are read from environment variables by Pydantic Settings. The database URL uses SQLAlchemy's async `postgresql+asyncpg` driver.

## Development

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Backend (Python 3.12+):

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install --group dev .
uvicorn app.main:app --reload
```

Create a database migration after adding SQLAlchemy models:

```bash
cd backend
alembic revision --autogenerate -m "describe change"
alembic upgrade head
```

Spark jobs require Java 17 and sbt:

```bash
cd spark-jobs
sbt compile
```

## Automation

The CI workflow builds the frontend, lints and tests the backend, compiles Spark jobs, and builds both application containers. On pushes to `main`, the publish workflow publishes frontend and backend images to GitHub Container Registry under the repository namespace.