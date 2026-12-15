---
title: Environment Setup
tags: [area/architecture, status/gotcha]
---

# Environment Setup

Plug-and-play setup across **Windows**, **Ubuntu/Linux**, and **macOS**.

## Node.js (18+ required)

- **Windows / macOS / modern Linux:** install Node.js 18+ (verified on Windows with **Node v24.21.0 / npm 11.19.0**). Commands run directly in PowerShell, CMD, Git Bash, or Terminal.
- **Legacy Ubuntu machine (`dika`):** system Node is **v10.19.0 / npm 6** (too old for Astro). Use Node 20 via nvm by prepending it to `PATH`:

```bash
export PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH"
```

## External tools used

| Tool | Purpose | Required by |
|---|---|---|
| Google Chrome / Chromium / MS Edge | Render `/cv` → PDF, cover letter → PDF, banner → PNG | [[CV (ATS) Workflow]], [[Cover Letter Workflow]], [[LinkedIn Banner]] |
| `pdftotext` (poppler-utils / Git for Windows) | Verify ATS reading order of generated PDFs | [[CV (ATS) Workflow]], [[Cover Letter Workflow]] |
| `convert` (ImageMagick, optional) | Photo edits, crop banner output | [[Profile Photo]], [[LinkedIn Banner]] |
| `dig`, `openssl` (optional) | Verify DNS & TLS cert | [[Custom Domain]] |
| `git` | Source control & push to trigger Pages deploy | [[Deployment]] |

### Browser auto-detection for PDF scripts

`scripts/render-pdf.mjs` automatically locates Chrome/Chromium/Edge on Windows (`Program Files`, `Program Files (x86)`, `LocalAppData`, `PATH`), macOS (`/Applications/...`), and Linux (`PATH`). Override anytime by setting `CHROME_BIN`:

```bash
# Linux/macOS
CHROME_BIN=/path/to/chrome npm run cv:pdf

# Windows PowerShell
$env:CHROME_BIN="C:\Program Files\Google\Chrome\Application\chrome.exe"; npm run cv:pdf
```

## Daily commands

```bash
npm install        # once after cloning
npm run dev        # local dev → http://localhost:4321
npm run build      # production build → ./dist
npm run preview    # serve dist locally
npm run cv:pdf     # rebuild /cv and print public/cv_andika.pdf
npm run cover:new  # start a new draft from cover-letters/cover-letter.template.html
npm run cover:pdf  # print cover-letters/cover-letter.html → cover-letters/cover_letter.pdf
```

See [[Content Workflow]] for the full edit → deploy loop and `AGENTS.md` at repo root for AI agent onboarding.
