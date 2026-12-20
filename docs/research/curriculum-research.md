# Phase 2 — Global Educational Content & Curriculum Research

- **Research Date:** 2026-12-20
- **Purpose:** Synthesize industry-standard open curricula and official documentation to design an independent, dependency-ordered Fullstack Web Development curriculum for **StackCraft LMS** (suitable for learners studying 1–4 hours/day).

---

## 1. Comparative Synthesis of Global Curricula

| Reference Framework | Strengths | Gaps / Constraints | How StackCraft Adapts It |
|---|---|---|---|
| **KelasFullstack.id (12 categories, 104 courses)** | Clear Indonesian beginner progression; covers both PHP/Laravel & JS/Node ecosystems; strong practical project variety (REST API, Payment, HRIS, Deployment VPS/NGINX) | Mixes deprecated tech (`jQuery`, `Bootstrap 4`, `SASS`, `PHP 7`, `CI3`); omits **TypeScript** & **SQL in JS track**; minimal testing (`Selenium` only) | Preserve practical Indonesian pedagogy and dual-ecosystem choice (JS/TS + PHP/Laravel), modernize stack, remove deprecated bloat |
| **The Odin Project (TOP)** | Gold-standard dependency ordering (Foundations → Intermediate HTML/CSS → JS → React → Node/SQL); strong project-first reinforcement | CC BY-NC-SA restricts verbatim commercial copy; focuses primarily on JS/Ruby, not Laravel/Data/AI | Use dependency graph and project-milestone structure as architectural inspiration while writing 100% original Indonesian lessons |
| **freeCodeCamp** | Bite-sized interactive exercises, clear certification milestones, accessible web standards | Less emphasis on VPS/NGINX/Linux deployment and Indonesian engineering workflow | Adopt short-session lesson sizing (15–30 min per lesson) ideal for 1–4 hour daily self-study |
| **MDN Web Docs & web.dev** | Authoritative web platform fundamentals, accessibility, performance, modern CSS & HTTP specs | Reference-oriented rather than cohort/roadmap-paced | Link as primary verified external references per lesson with proper attribution |
| **roadmap.sh** | Clear visual dependency maps across Frontend, Backend, Fullstack, DevOps, AI | Content redistribution restricted (proprietary/source-available) | Reference only for high-level topic coverage checks; zero copied content |

---

## 2. Core Dependency Graph (Zero-to-Production)

```text
[Track 01: CS & Web Fundamentals]
        │
        ▼
[Track 02: HTML & Modern CSS / Tailwind] ──► [Track 10: UI/UX & Figma Handoff]
        │
        ▼
[Track 03: Modern JavaScript (ES6+, DOM, Async, Fetch)]
        │
        ├──► [Track 04: TypeScript] ──► [Track 05: Frontend (React & Next.js)]
        │                                         │
        ▼                                         ▼
[Track 06: Backend (Node/Express & PHP/Laravel)] ◄┴──► [Track 07: Database Engineering (SQL, PostgreSQL/MySQL, Redis)]
        │
        ▼
[Track 08: Software Engineering (Git, Clean Code, Testing)]
        │
        ▼
[Track 09: DevOps, Linux, Docker, CI/CD & OWASP Security]
        │
        ├──► [Track 11: Data Engineering & Analytics Foundations]
        ├──► [Track 12: AI-Assisted Development & RAG Engineering]
        └──► [Track 13: Capstone Fullstack Project Lab]
```

---

## 3. Pacing Calibration for 1–4 Hours/Day Self-Study
Because the learner explicitly noted studying **1 hour on busy days up to 4 hours on high-focus days**:
- Every **Lesson** is scoped to **15–25 minutes** (readable in a single 1-hour session alongside 1 exercise or quiz).
- Every **Module** groups 2–4 related lessons (~1–2 hours total) so daily progress feels tangible.
- Every **Track** culminates in a **Project Milestone** (concrete artifact for GitHub portfolio) instead of passive reading.
- Learners can pick a focused **Learning Path** (e.g., *Fullstack TypeScript & Next.js*, *Backend PHP & Laravel Mastery*, *Frontend Modern Engineer*, or *Complete Zero-to-Production Fullstack*) so they never feel overwhelmed by trying to study every track simultaneously.
