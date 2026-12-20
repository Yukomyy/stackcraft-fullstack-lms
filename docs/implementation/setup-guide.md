# Setup, Development, Testing & Deployment Guide

## 1. Prerequisites
- **Node.js `>= 22.13`** (verified on **Node `v26.13.1`** with native `node:sqlite`)
- **npm `>= 10`** (on Windows PowerShell with restricted execution policy, invoke via `npm.cmd`)

## 2. Local Setup (< 3 Commands)
```bash
cd "C:\Tugas Kuliah\fullstack-learning-platform"
npm.cmd install
npm.cmd run db:seed
npm.cmd run dev
```
Open `http://localhost:3005`.

> Note: Even if you skip `db:seed`, the app automatically creates `data/stackcraft.db`, applies `src/db/schema.ts`, and seeds the initial curriculum on first request.

## 3. Local Demo Accounts (Seeded SQLite DB)
- **Student:** `student@stackcraft.local` / `Student123!`
- **Instructor:** `instructor@stackcraft.local` / `Instructor123!`
- **Admin:** `admin@stackcraft.local` / `Admin123!`

## 4. Verification Commands
```bash
# Strict TypeScript check
npm.cmd run typecheck

# Automated DB, Auth, Security, Progress, Quiz, Project & CMS Importer tests
npm.cmd test

# Production build
npm.cmd run build

# Start production server on port 3005
npm.cmd run start
```

## 5. Production Deployment Notes
1. Copy `.env.example` to `.env` and set `NODE_ENV=production`, `APP_URL=https://your-domain.com`, and a persistent `DATABASE_PATH` volume (or migrate `src/db/client.ts` to PostgreSQL for multi-replica horizontal scaling).
2. Run behind **NGINX Reverse Proxy** with TLS/SSL (Certbot Let's Encrypt), passing `X-Forwarded-For` and `X-Forwarded-Proto`.
3. Schedule daily SQLite online backups (`VACUUM INTO`) or PostgreSQL `pg_dump` snapshots.
4. Change all seeded demo account passwords immediately before public internet exposure.
