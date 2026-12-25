---
title: Session Log
tags: [meta, area/architecture]
---

# Session Log

Chronological log of working sessions on this project. The per-commit detail
lives in `git log`; this is the narrative-level summary so future-me can pick up
without re-reading every diff. Add an entry at the end of each session.

> One-line status is also kept in repo `progres.md` (the more user-facing version
> with shell commands ready to copy).

---

## 2026-05-23 (Sat) — Astro migration & deploy live

**Goal:** rebuild the old single-file portfolio with a maintainable, minimalist
stack and get a custom domain live.

- Migrated single-file `index.html` (95 KB, vanilla) → **Astro 5.x** static site.
- Built components for Hero / About / Skills / Experience / Projects / **Clients**
  (new section) / Education / Contact / Footer.
- Fixed real mobile bug (nav menu disappeared on small screens).
- Added SEO + Open Graph + Twitter Card + canonical + SVG favicon.
- Extracted base64 photo → real file (`public/andika.jpg`).
- Replaced skill emojis with **Simple Icons** brand SVGs.
- Set up `.github/workflows/deploy.yml` (Pages on GitHub Actions).
- Switched Pages source from "branch" to "GitHub Actions" (one-time setting in repo UI).
- **Built ATS résumé** page (`/cv`) + PDF (`public/cv_andika.pdf`) via headless Chrome.
  Added `scripts/build-cv-pdf.sh` + `npm run cv:pdf`.
- Created `progres.md` running log.

Commits: `19ace1d`, `8addff9`.

## 2026-05-23 (cont) — Custom domain ampradana.my.id

- Added `public/CNAME`; pointed `astro.config.mjs` `site` and `social.website` to
  the new domain; updated Footer link + Base fallback URLs.
- Documented the DNS records (A + AAAA for apex) for the Rumahweb side.
- User did DNS + Settings → Pages → Custom domain (and accidentally pushed before
  DNS was set — turned out fine because DNS propagated quickly).
- Verified live: HTTPS via Let's Encrypt cert, redirect HTTP → HTTPS, `/cv` and
  `/cv_andika.pdf` reachable via the new domain.

Commit: `114be12`.

## 2026-05-23 (cont) — Photo iteration

- Generated 3 B&W variants + 2 indigo duotone variants of the profile photo.
- Picked the bold indigo duotone first, committed it.
- After seeing it live on the dark hero in a circular frame, it read as a fake
  replaced background → **reverted to neutral grayscale**.

Commits: `0c740bc` (B&W), the earlier duotone commit was within `8addff9`.

## 2026-05-23 (cont) — CV PDF sync with new domain

- Realized the PDF was generated before the domain change → still had `github.io`
  in the contact line.
- Re-ran `npm run cv:pdf`. Verified via `pdftotext` that the new PDF shows
  `ampradana.my.id`.

Commit: `23b1c79`.

## 2026-05-24 (Sun) — LinkedIn brand banner

- Created `brand/linkedin-banner.html` + rendered `brand/linkedin-banner.png`
  (1584 × 396) via headless Chrome.
- Iterated several times on positioning (content too high, then too low/cut off,
  then mostly fine but the **bottom 60 px came out solid dark** because the gradient
  was darker at the bottom AND headless Chrome was under-rendering height).
- Diagnosed pixel-by-pixel: confirmed `--headless=new` reserves ~68 px → adopted
  the **render-taller-then-crop** pattern. Documented in the HTML source comment
  + [[Troubleshooting]] + [[LinkedIn Banner]].
- Switched gradient to a horizontal (90deg) left→right so the right side stays
  bright the whole height (where the text lives), removing the "dark dead zone".
- Final: URL pill prominent, content fills banner, safe avatar zone preserved.

Commit: `153e43f`.

## 2026-06-13 (Sat) — Knowledge base / Obsidian vault

- Created this `vault/` folder with structured Markdown notes covering every
  major workflow and decision. Hooked into `[[wiki-links]]` for Obsidian.
- Added `vault/.obsidian/` and `vault/.trash/` to `.gitignore` (so notes are
  committed, but per-machine UI state isn't).

Commit: `80c0a6b`.

## 2026-06-22 (Mon) — Cover letter pipeline + first application (WINGS)

- Researched 2026 ATS cover letter best practices (Resumeway, WhatIsACoverLetter,
  MS Word, Enhancv) and codified them in [[Cover Letter Workflow]].
- Built a reusable cover letter pipeline that mirrors the CV pipeline but stays
  **outside the deployed site** (private, job-specific):
  `cover-letters/cover-letter.html` → `scripts/build-cover-letter-pdf.sh`
  → `cover-letters/cover_letter.pdf`, plus `npm run cover:pdf`.
- Wrote first cover letter targeting **PT Sayap Mas Utama (WINGS Group)** for
  the **Odoo Developer Supervisor** role (hiring manager: Ms. Allychia
  Nanalingdita Thea Putri). One page, ~370 words, Arial 10.5pt, single column,
  contact info in body (ATS-safe). Verified via `pdftotext` reading order.
- Narrative: FMCG-to-FMCG transition (Akasha Wira → WINGS), Odoo v10–v18
  depth, quantified DMS impact (500+ users, ~70% reporting ↓, ~40% stockout ↓),
  team-lead + functional-analyst angle.

Commit: `50d486f`.

## 2026-06-23 (Tue) — Evergreen cover-letter template

- Added `cover-letters/cover-letter.template.html` — an evergreen template with
  the sender block, paras 2 + 3, and sign-off all kept verbatim, and clearly
  marked `[BRACKETED]` placeholders only at the 7 spots that change per
  application (date, recipient ×3 lines, greeting, role, company, "why this
  company"). Self-documenting via a comment block at the top.
- Added `scripts/new-cover-letter.sh` + `npm run cover:new` — copies the template
  to `cover-letter.html` for a fresh draft, with a **safety guard** that refuses
  to overwrite a draft already in progress (so the active WINGS letter wasn't lost).
- Updated [[Cover Letter Workflow]] with the new 3-command flow:
  `cover:new` → edit placeholders → `cover:pdf` → upload.

Commit: `507ff96`.

## 2026-09-05 (Sat) — Projects & Clients refresh (OMNIX + Tanya HKI)

- Merged duplicated Olie's / ESB cards into one flagship **OMNIX — Olie's Restaurant POS & ERP** card (`featured: true`), adding HQ-centric architecture, central kitchen manufacturing, kiosk/KDS, GrabFood, Xendit & BRI EDC, and IT Team Leader role.
- Added **Tanya HKI — WhatsApp Vendor Chatbot** (`featured: true`, go-live 2026-07-29) as a solo project.
- Updated Clients (spelled out Akasha Wira International, added Hutama Karya Infrastruktur), added WhatsApp Business API skill card, and updated CV integration skills + Akasha experience bullet/impact.

Commit: `ddceab8`.

## 2026-12-13 (Sun) — Windows setup, cross-platform scripts & AI onboarding docs

- Cloned repo onto Windows workstation (`D:\ampradana\omnix-hub\ampradana.github.io`, Node `v24.21.0`, Chrome + Git Bash + `pdftotext`).
- Replaced Ubuntu-only Chrome/path logic in `scripts/*.sh` with shared Node scripts (`scripts/render-pdf.mjs` and `scripts/new-cover-letter.mjs`); kept `.sh` files as thin bash wrappers and updated `package.json` (`cv:pdf`, `cover:pdf`, `cover:new`).
- Verified `npm run build`, `npm run cv:pdf`, `npm run cover:pdf`, `npm run cover:new`, and `bash scripts/build-cv-pdf.sh` on Windows.
- Regenerated `public/cv_andika.pdf` (`113K`, 29 text lines via `pdftotext`) so the downloadable PDF now includes the `ddceab8` OMNIX & WhatsApp API updates.
- Added `AGENTS.md` and `CLAUDE.md` at repo root for plug-and-play AI agent onboarding across Windows/Linux/macOS, and updated `vault/` + `omnix-hub` Obsidian/memory notes.

Commit: `33cdc3a`.

## 2026-12-15 (Tue) — Career refresh, Tanya HKI Phase 1 & 2, Company Logos & Hero Positioning

- Updated `src/data/site.ts`:
  - Positioned Hero & CV headline as **ERP Solution Architect & Odoo Technical Lead** with executive CTO/BOD pitch covering Odoo v10–v20 transformations, SAP ECC & S/4HANA migrations, FMCG supply chain, DMS, omnichannel e-commerce, event & F&B POS, central kitchen, and WhatsApp automation.
  - Added **PT Sayap Mas Utama (WINGS Group)** (`Sr Odoo Implementation`, `Oct 2026 – Present`) highlighting Odoo 20 Enterprise Edition sister-company transformation, SAP Business Partner (SAP ECC & S/4HANA) collaboration, DevOps CI/CD + AWS EKS, and Odoo Principal coordination.
  - Closed **PT Akasha Wira International, Tbk.** (`Mar 2021 – Oct 2026`).
  - Added **Freelance / Independent Consultant** (`PT Hutama Karya Infrastruktur`, `Apr 2026 – Present`) to `experience` so it appears on both web and `/cv`.
  - Updated **Tanya HKI** flagship project card to cover Phase 1 (live Jul 2026) and Phase 2 (Dec 2026 – Q1 2027) as Project Manager, Business Analyst & Lead Architect leading an Odoo dev and Bird workflow dev.
  - Added **Bird Workflow Development** skill (`src/assets/bird_logo.png`) and **AWS EKS / Kubernetes**, and updated experience years to `8+` across `profile`, `cvSummary`, `about`, and `About.astro` (`v10–v20`).
- Added company logo images (`*_logo.*`) from `src/assets/` via shared `src/components/CompanyBadge.astro` into both `Experience.astro` and `Clients.astro` (WINGS intentionally excluded from `Clients` until production go-live; cropped `wings_logo.png` and `fujicon_logo.png` to center emblems).
- Fixed `src/pages/cv.astro` to use `{profile.role}` and tuned `@media print` so the expanded résumé stays cleanly at 2 pages A4 (`public/cv_andika.pdf`).

Commit: `8f597a9` (`omnix-hub` `1b8b1fe`).

## 2026-12-17 (Thu) — Studio navy profile photo

- Replaced `public/andika.jpg` with a cropped color studio portrait (`750×900`, `107 KB`) from `andika_pp_casual_navy.jpeg`, removing the top-left light edge and bottom-right corner mark. Backed up old B&W and source images under gitignored `legacy/`.
- Updated `vault/Profile Photo.md`.

Commit: `502e163`.

## 2026-12-24 / 2026-12-25 — Clients carousel, Education redesign, certification logos & Shared Brain

- Converted `src/components/Clients.astro` to a pure-CSS right-to-left infinite marquee carousel (`34s linear infinite`, pause on hover, edge fade mask, `aria-hidden="true"` clone, grid fallback on `prefers-reduced-motion: reduce`).
- Redesigned `src/components/Education.astro` mobile-first (desktop `1.25fr 1fr`, tablet stacked + `1fr 1fr`, mobile full-width title + grouped ledger list) removing decorative emojis and adding `CompanyBadge` Telkom logo, `Published Thesis` (`min-height: 44px`), `Languages`, `Campus Leadership`, and WCAG AA `#0f766e` light-mode teal contrast fix.
- Wired `mtq-mahasiswa-nasional.webp`, `Odoo_Official_Logo.png`, and `Informit_Primary_RGB_UPDATED.webp` into `certifications` (`src/data/site.ts`) via `CompanyBadge.astro`, preserving `icon` for `cv.astro`.
- Updated `AGENTS.md`, `progres.md`, `D:\ampradana\_shared-brain\`, `OMNIX-Vault`, and `claude-memory`.

Commit: `a033928`.

## 2026-12-25 (Fri) — Tech premium redesign: Hero, Projects, Experience

- **Hero**: a two-column version with a large portrait was tried and **rejected by the user** (photo too big, not tech-lead enough). Restored the centered layout and kept only the `heroStats` strip, with a one-time count-up.
- **Skills**: grouped panels; icon and name only on phones. A full-width Monitoring group (Prometheus, Grafana, Uptime Kuma) was added at the user's request.
- **Phone UX**: nav links are a bottom dock with active section, reading progress bar, and swipeable "More projects".
- **Motion**: ease-out reveal and stagger inspired by tentang.helico.id; its looping decorations were left out on purpose.
- **Projects**: OMNIX and Tanya HKI are full-width case studies (problem, solution, result, key numbers). An architecture diagram was tried and **rejected by the user**. The other five are compact cards.
- **Experience**: summary and results first. Responsibilities sit in a native `<details>`.
- New web-only fields in `src/data/site.ts`; `/cv` output is unchanged, so the PDF was not regenerated.

- **Favicon**: vector `A.` badge in `public/favicon.svg`.
- **De-duplication**: hero stat is now 9+ years total work experience (user-provided); repeated facts removed across sections.

- Production approved by the user on 2026-12-25. Previous production (`a033928`) backed up first: remote branch `backup/2026-12-25-pre-tech-premium`, tag `backup-2026-12-25-pre-tech-premium`, and local ZIP at `D:\ampradana\backups\ampradana.github.io\ampradana.github.io-a033928-20261225-pre-tech-premium.zip`.
