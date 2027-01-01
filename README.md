# DevSecOps Secure Software Delivery Platform

A delivery pipeline that enforces security before and during deployment, built around [kamlnskll/mern-blog](https://github.com/kamlnskll/mern-blog) (original application by its author; see the [assessment](docs/01-application-assessment.md) for what was changed).

Status: application hardened and tested. Containers, pipeline, Vault and Kubernetes are still to come; see the [plan](docs/PLAN.md).

## Run locally

Needs Node 24 and a MongoDB instance.

```bash
cd api && cp .env.example .env   # fill in the values
npm ci && npm run seed:admin && npm run dev
```

```bash
cd client && npm ci && npm run dev   # http://localhost:3000
```

Tests: `cd api && npm test`.
