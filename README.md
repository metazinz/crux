# Crux

Find the right climbing partner — buddies to push your grade, learn from, or
just share the wall with, so every session grows you and your crew.

This is a TypeScript monorepo: one React Native app, one web surface, one API,
and a shared domain model used end-to-end.

## Layout

```
crux/
├─ apps/
│  ├─ mobile/   Expo + React Native (iOS / Android)      @crux/mobile
│  ├─ web/      Next.js + Tailwind (public/share surface) @crux/web
│  └─ api/      Fastify + TypeScript                      @crux/api
├─ packages/
│  └─ shared/   Zod domain schemas + inferred types       @crux/shared
├─ docker-compose.yml   Postgres+PostGIS + Redis
└─ .github/workflows/   CI
```

The domain model (`Climber`, `Session`, `Interest`, `Vouch`, `Gym`) lives once
in `@crux/shared` as Zod schemas; every app derives both its types and its
runtime validation from there.

## Prerequisites

- Node 24 (`nvm use` picks it up from `.nvmrc`)
- Docker (for Postgres+PostGIS and Redis)
- Xcode / Android SDK for running the mobile app on a simulator

## Setup

```bash
nvm use
npm install
npm run shared:build   # build @crux/shared once; other packages consume its output
```

## Run

```bash
# Data services (Postgres+PostGIS, Redis)
npm run db:up

# API — http://localhost:4000/health  (runs on an in-memory store until DATABASE_URL is set)
npm run api:dev

# Web — http://localhost:3000
npm run web:dev

# Mobile — Expo dev server (press i / a for iOS / Android)
npm run mobile:start
```

The API runs on an in-memory store by default so it boots with no database.
Point it at Postgres by setting `DATABASE_URL` (see `apps/api/.env.example`);
the schema in `apps/api/db/schema.sql` is applied automatically when the
docker-compose database first starts.

## Checks

```bash
npm run typecheck   # all workspaces
npm run lint
npm run build       # build all buildable workspaces
```

## Status

Scaffold only — everything boots, no product features yet. Next up: the climber
profile vertical slice (mobile → API → Postgres), then post-a-session and the
discover feed.
