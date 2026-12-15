# Libream Website Content & User Workflow Guide

This document explains in plain, easy-to-scan language what each core page of the **Libream** website communicates to visitors, how the interactive flows connect, and what every service covers.

---

## 1. Home Page (`/`) — What It Tells Visitors

The Home page introduces **Libream's two-pillar identity** cleanly and routes visitors straight to the right page without overwhelming them.

### Section-by-Section Breakdown
1. **Hero Statement (Full View Directly Below Navbar)**
   - **Message:** *"Software That Ships. Cloud Tools in the Making."*
   - **What it tells visitors:** Libream engineers production Next.js web platforms, cross-platform mobile apps, and automated cloud backends for businesses—while also building our own practical SaaS tools in-house.
   - **Actions:** `Scope a Build` (→ `/contact`) and `Explore Services` (→ `/services`).
2. **Full-Bleed Edge-to-Edge Video Showcase (Directly Below Hero)**
   - **What it tells visitors:** Pure, uninterrupted visual proof of modern web, mobile, and cloud software craft—no text boxes covering the video and zero left/right margins.
3. **Section 01 — "Two Engines, One Roof" (Expandable Split Stage)**
   - **Engine 01 — Client Builds:** Custom software engineering without agency handoff friction (Next.js, TypeScript, PostgreSQL, React Native, RBAC auth, billing, CI/CD). Links to `/services`.
   - **Engine 02 — In-House Lab:** Sub-second, lightweight cloud tools currently being built internally from real studio workflows. Links to `/our-lab`.
4. **Section 02 — "What Are You Building?" (Interactive Scenario Bar)**
   - Helps visitors self-identify their exact problem in one click:
     - **Launch an MVP fast** → Focused v1 SaaS (`4–6 Weeks`) → pre-fills `/contact`
     - **Replace messy spreadsheets** → Internal Ops & Client Portals (`3–5 Weeks`) → pre-fills `/contact`
     - **Add AI to our workflow** → Production AI & API Automation (`2–4 Weeks`) → pre-fills `/contact`
     - **Fix a slow existing app** → Performance Audit & Refactoring (`2–5 Weeks`) → pre-fills `/contact`
5. **Section 03 — Inside Libream (Kinetic Engineering Strip + Studio Photos)**
   - Shows real engineering practices in motion (`Weekly Demo Builds`, `Clean TypeScript & APIs`, `Zero-Downtime Deploys`, `Direct Builder Access`, `End-to-End CI/CD Pipelines`, `Automated Cloud Backups`) paired with authentic studio photography and direct CTAs to `/contact` and `/build-with-us`.

---

## 2. Why Us (`/why-us`) — What It Tells Visitors

The **Why Us** page answers the single biggest client fear: *"Will my developer disappear after handing over raw code, leaving me stuck with hosting, bugs, and deployment?"*

### Section-by-Section Breakdown
1. **Section 01 — The "Handoff Gap" Simulator (`Idea → Design → Code → Launch → Scale`)**
   - Visitors toggle between two real-world modes while an SVG gradient beam traces the 5 lifecycle stages:
     - **Typical Freelancer (`3 / 5 Stages Only`):** Stops at **Step 03 (Code)**. Shows the hidden handoff gap—raw unhosted repositories, minimal auth/security hardening, untested mobile layouts, and no post-launch monitoring or backup plan.
     - **Libream Standard (`5 / 5 Stages Active`):** Illuminates **Step 04 (Launch)** and **Step 05 (Scale)**—delivering zero-downtime CI/CD, RBAC & security hardening, indexed PostgreSQL queries, automated daily backups, error telemetry, and ongoing engineering iterations.
2. **Section 02 — Studio Craft & 4 Engineering Standards**
   - **01. Architecture Before Sprint One (`RFC & Schema First`):** Data models, API boundaries, and edge cases defined before sprint one.
   - **02. Design & Code in One Loop (`Shared Tokens`):** Designers and engineers build inside the same component system so shipped UI matches design.
   - **03. Observable, Boringly Reliable Stacks (`Type-Safe Core`):** Strict TypeScript, normalized SQL databases, and structured logging for easy long-term maintenance.
   - **04. Accountability Past Launch Day (`Post-Deploy Care`):** Active rollout monitoring, real-world speed tuning, and dependable post-launch evolution.

---

## 3. Services (`/services`) — All 6 Offerings & Interactive Estimator

The **Services** page gives technical and non-technical buyers complete clarity on what Libream builds, how it is architected under the hood, and roughly how long it takes.

### Interactive `01–06` Service Blueprints
Each service includes a **Business Outcomes ↔ Technical Architecture X-Ray** toggle (`Frontend & UI`, `Auth & Security`, `Database & APIs`, `Cloud & CI/CD`) and a direct `Scope This Track →` link to `/contact`:

| # | Service | What It Covers | Typical Timeline | Ideal For |
|---|---|---|---|---|
| **01** | **SaaS Products & MVPs** | Multi-tenant subscription web apps with RBAC auth, Stripe/Razorpay billing, customer dashboards, and admin controls. | `4 – 8 weeks` | Founders launching a commercial v1 SaaS or new cloud product. |
| **02** | **Internal Ops & Custom Portals** | Fast server-paginated tables, approval queues, branded client portals, audit trails, and PDF/CSV exports replacing messy spreadsheets. | `3 – 6 weeks` | Operations, finance, and service teams outgrowing spreadsheets or generic CRMs. |
| **03** | **AI Workflows & API Automation** | Bi-directional CRM/ERP/payment webhook syncs, structured AI document extraction/triage, background queues with retries, and rate-limit guards. | `2 – 4 weeks` | Teams losing hours each week to manual data entry or disconnected software. |
| **04** | **Cross-Platform Mobile Apps** | Unified React Native / Expo iOS & Android apps with native gestures, offline caching, push notifications, and App Store / Play Store submission. | `6 – 10 weeks` | Businesses putting bookings, field tools, or consumer apps on phones. |
| **05** | **App Rescue & Speed Upgrades** | Codebase, Core Web Vitals, and SQL query audits; incremental refactoring behind feature flags; security patching with zero downtime. | `2 – 5 weeks` | Teams stuck with a slow app, recurring bugs, or a stalled previous build. |
| **06** | **Dedicated Product Squad** | Ongoing monthly product design, full-stack/mobile engineering, weekly release trains, security patching, and uptime oversight. | `Ongoing monthly` | Funded startups and businesses with a live platform evolving every week. |

### Interactive Sprint Estimator
- Visitors toggle required modules:
  - **Web App** (`+2–3 wk`)
  - **Mobile App** (`+3–5 wk`)
  - **Payments** (`+1 wk`)
  - **AI / API** (`+1–2 wk`)
  - **Admin Panel** (`+1–2 wk`)
- Calculates a live rolling-number duration (`Weeks` & `Sprints`) and sprint-by-sprint roadmap.
- Clicking **`Send This Scope →`** routes straight to `/contact` with the matched service, timeline, and module breakdown pre-filled automatically.

---

## 4. End-to-End Multi-Page User Flow

```text
/ (Home)
 ├── Hero CTAs ──────────────────────────────► /contact (Scope a Build)
 ├── Two Engines Split ──────────────────────► /services  |  /our-lab
 ├── "What Are You Building?" Scenarios ─────► /contact?scenario=... (Auto-filled)
 └── Studio Strip ───────────────────────────► /why-us    |  /build-with-us

/why-us        ──► Compares Freelancer drop-off vs. Libream Launch & Scale ──► /contact
/services      ──► Inspects 01–06 Blueprints & Sprint Estimator ────────────► /contact?service=...&features=...
/our-lab       ──► Previews Upcoming Cloud Tools (Blueprint Lens) ──────────► Private Beta Waitlist
/process       ──► Scroll-Driven 01. Plan → 04. Launch Sticky Deck ─────────► /contact
/build-notes   ──► Filterable Notes + Slide-Over Drawer (1-Min TL;DR) ──────► /contact
/build-with-us ──► "Your Stack" Matcher Dock + Structured Candidate Form ───► Reference Receipt (LIB-ENG-XXXX)
/contact       ──► One-Tap Scoping Studio + Live Scope Preview Sidebar ─────► Proposal Receipt (LIB-SCP-XXXX)
```
