# AGENTS.md — AI Agent Onboarding Guide (`ampradana.my.id`)

> Plug-and-play guide for any AI coding assistant (Antigravity, Claude Code, Codex, Cursor) resuming work on Andika Malraherawan Pradana's personal portfolio on Windows, Linux/Ubuntu, or macOS.

## 1. Project Identity

- **Repo**: `https://github.com/ampradana/ampradana.github.io` (public)
- **Live URL**: `https://ampradana.my.id` (`public/CNAME`, GitHub Pages via GitHub Actions)
- **Owner**: Andika Malraherawan Pradana — ERP Odoo Developer & Implementor (`andikamalraherawanpradana@gmail.com`)
- **Stack**: **Astro 5.x** (`^5.0.0`) static output (`dist/`), zero JS by default, CSS custom properties (`src/styles/global.css`), Simple Icons CDN (`cdn.simpleicons.org`), Google Fonts `Sora`.
- **Additional surfaces**:
  - `/cv` (`src/pages/cv.astro`) → ATS-friendly single-column résumé printed to `public/cv_andika.pdf`
  - `cover-letters/` → private job-specific ATS cover letter pipeline (committed for archive, **never** deployed)
  - `brand/` → LinkedIn banner source (`linkedin-banner.html` → `linkedin-banner.png`, 1584×396)
  - `vault/` → project Obsidian knowledge base (15+ cross-linked notes; start at `vault/README.md`)

## 2. Plug-and-Play Local Setup (Windows, Ubuntu/Linux, macOS)

### Prerequisites
1. **Node.js 18+** (`v20+` or `v24+` recommended).
   - *Legacy Ubuntu note*: if system Node is old (e.g. v10), prepend nvm Node 20:
     `export PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH"`
   - *Windows*: Node 24+ works directly in PowerShell, CMD, or Git Bash.
2. **Git** (on Windows, Git for Windows also provides `bash` and `pdftotext`).
3. **Google Chrome, Chromium, or Microsoft Edge** — required only for `npm run cv:pdf` and `npm run cover:pdf`.
   - `scripts/render-pdf.mjs` auto-detects Chrome/Edge/Chromium across Windows (`Program Files`, `Program Files (x86)`, `LocalAppData`, `PATH`), macOS (`/Applications/...`), and Linux (`PATH`).
   - Override binary location anytime with env var `CHROME_BIN=/path/to/chrome`.
4. **Optional PDF inspection tools**: `pdftotext` and `pdfinfo` (`poppler-utils` on Linux; `pdftotext` is bundled in Git for Windows `ucrt64/bin`).

### First-Time & Daily Commands
```bash
npm install         # install dependencies
npm run dev         # local dev server -> http://localhost:4321
npm run build       # static production build -> ./dist
npm run preview     # preview ./dist locally
npm run cv:pdf      # build /cv and regenerate public/cv_andika.pdf
npm run cover:new   # copy cover-letters/cover-letter.template.html -> cover-letter.html (safe guard)
npm run cover:pdf   # render cover-letters/cover-letter.html -> cover-letters/cover_letter.pdf
```

All `cv:pdf`, `cover:pdf`, and `cover:new` commands execute cross-platform Node scripts (`scripts/render-pdf.mjs` and `scripts/new-cover-letter.mjs`). The `.sh` files in `scripts/` are thin wrappers for bash compatibility.

## 3. Repository Map & Source of Truth

| Path | Role | Deployed? |
|---|---|---|
| `src/data/site.ts` | **Single source of truth** for all site & CV content | Rendered into `dist/` |
| `src/pages/index.astro` | Assembles 10 portfolio sections | Yes (`/index.html`) |
| `src/pages/cv.astro` | ATS single-column résumé (`/cv`) | Yes (`/cv/index.html`) |
| `src/layouts/Base.astro` | `<head>`, SEO/Open Graph, theme init, reveal observer | Yes |
| `src/components/*.astro` | `Nav`, `Hero`, `About`, `Skills`, `Experience`, `Projects`, `Clients`, `Education`, `Contact`, `Footer` | Yes |
| `src/styles/global.css` | Design tokens (dark default + light theme) & primitives | Yes |
| `public/` | Static root assets (`andika.jpg`, `cv_andika.pdf`, `CNAME`) | Yes (copied verbatim) |
| `scripts/` | Cross-platform PDF & cover-letter helpers (`.mjs` + `.sh` wrappers) | No |
| `cover-letters/` | Evergreen cover-letter template + active/archived HTML & PDF | No |
| `brand/` | LinkedIn banner HTML + PNG | No |
| `vault/` | Obsidian knowledge base for this site | No |
| `progres.md` | High-level chronological progress log | No |

## 4. Non-Negotiable Rules for AI Agents

1. **Edit content in `src/data/site.ts`**, not directly inside `.astro` markup.
2. **Keep `/cv` ATS-safe**: `src/pages/cv.astro` must remain single-column, plain text, no photos, no icons, no layout tables.
3. **Sync the PDF after CV/profile/experience/skills edits**:
   - CI (`.github/workflows/deploy.yml`) runs `npm run build` only and serves the committed `public/cv_andika.pdf` without headless Chrome.
   - Always run `npm run cv:pdf`, verify reading order with `pdftotext public/cv_andika.pdf -`, and commit `public/cv_andika.pdf` together with `src/data/site.ts`.
4. **Never commit/deploy secrets or private cover-letter edits recklessly**: `cover-letters/` is outside `public/` and `src/pages/`, so Astro never deploys it, but it IS tracked in this public GitHub repo — confirm with the user before committing job-specific cover letters.
5. **Preserve `public/CNAME` (`ampradana.my.id`)** and `astro.config.mjs` `site: 'https://ampradana.my.id'`.
6. **Keep docs & `vault/` updated**: update `vault/Session Log.md` and `progres.md` after meaningful changes.

## 5. Known Technical Gaps & Backlog (Snapshot 2026-12-25)

### Minor Hardcoded Spots (outside `src/data/site.ts`)
- `src/components/About.astro`: stats `v10–v20`, `7+`, `FMCG & Retail` are hardcoded in the component (`profile.experienceYears` is read from `site.ts`).
- `src/layouts/Base.astro` (line 32): `<meta name="keywords">` is hardcoded.

### Recent Work (deployed 2026-12-25)
- Redesign of `Projects.astro` (case studies, no diagram), `Experience.astro` (summary first), `Skills.astro` (grouped + Monitoring: Prometheus/Grafana/Uptime Kuma, compact 1-screen), `Nav.astro` (phone bottom dock). `Hero.astro` keeps the centered layout and adds a stats strip. New vector favicon `public/favicon.svg`.
- `src/data/site.ts`: web-only fields `heroStats` (9+ years total experience), `skillGroups`, `summary`, `caseStudy`, `highlights`, `seoDescription` (not read by `/cv`; `/cv` output unchanged).
- Rollback for this deploy: branch/tag `backup/2026-12-25-pre-tech-premium` / `backup-2026-12-25-pre-tech-premium` at `a033928`, plus local ZIP in `D:\ampradana\backups\ampradana.github.io\`.
- Cross-vault brain: `D:\ampradana\_shared-brain\Knowledge\Personal Website (ampradana.my.id).md`.

### Open Roadmap Ideas (`vault/Roadmap.md`)
- `/blog` powered by Astro content collections
- Custom 1200×630 Open Graph preview image (currently reuses `public/andika.jpg`)
- `@astrojs/sitemap` + `robots.txt`
- Add **PT Sayap Mas Utama (WINGS Group)** to `clients` once a production rollout goes live.
- Confirm MTQ `org` text (`MTQ Telkom University` vs logo text *MTQ Mahasiswa Nasional XV UB-UM 2017*).
- Deliberately excluded: analytics/tracking scripts, backend contact forms, SSR/Next.js migration.

## 6. Verification Checklist Before Push

```bash
npm run build                         # expect: 2 page(s) built (/cv/index.html, /index.html)
npm run cv:pdf                        # if CV-related data in src/data/site.ts changed
pdftotext public/cv_andika.pdf -      # verify linear reading order & ampradana.my.id contact line
git status -s
```

Push to `main` triggers `.github/workflows/deploy.yml` (`withastro/action@v3` → `actions/deploy-pages@v4`) and publishes to `https://ampradana.my.id` in ~1–2 minutes.
