# SMART Medical Library & HRIS — v3.0 (real working platform)

Zero-dependency Node app: HTTP server + SQLite database + real accounts. Needs **Node 22.5+** only.

## Run
    npm start        # then open http://localhost:3000

The first account you create becomes the **System Administrator**. Everyone else picks a workplace role at sign-up; the admin can change roles under *My workplace*.

## What is real now
- Sign up / sign in / sign out: scrypt-hashed passwords, HttpOnly SameSite cookie sessions (7 days), login rate-limiting.
- SQLite database (`data/hris.db`, created automatically): proposals, support tickets, events, registrations, abstracts, onboarding requests, audit log.
- Server-enforced roles: proposals move Draft > Submitted > Institutional review > Ethics review > Funding review > Approved, each step allowed only for the right role.
- Support desk: users file requests; Library staff work the queue and set status.
- CMREMS events: create, register (unique token), abstracts, attendance verification.
- Institution onboarding queue for Admin/Governance; user and audit views for Admin.
- 13 role workplaces with dashboards, 20 modules, research cycle, library services, roadmap, live charts.

## Deploy
Needs a Node host (Render, Railway, Fly.io, VPS), not Cloudflare Pages static hosting. Set `PORT` and `NODE_ENV=production`, serve over HTTPS, attach a persistent disk (paid plan) mounted at `/var/data` and set `DATA_DIR=/var/data`. Free plans wipe the database on every restart.

## Not done yet
Email verification and password reset, MFA, file uploads, notifications, the Organisation-structure and Governance pages, and legal/ethics/privacy review. Do not store identifiable patient data.
