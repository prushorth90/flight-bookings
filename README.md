# Flight Bookings

A production-oriented monorepo foundation for flight search and booking. The initial stack provides a React web shell, FastAPI service, PostgreSQL database, migration tooling, containerized local development, and a Spark workload module without committing to business-domain implementation yet.

## Repository layout

```text
frontend/             React, TypeScript, and Vite
backend/              Python FastAPI, SQLAlchemy 2, Pydantic, and Alembic
spark-jobs/           Scala and Apache Spark workloads
infrastructure/       Deployable infrastructure definitions
.github/workflows/    CI checks and container publishing
docker-compose.yml    Local application stack
```
