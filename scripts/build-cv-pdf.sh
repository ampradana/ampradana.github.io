#!/usr/bin/env bash
# Regenerate the ATS résumé PDF (public/cv_andika.pdf) from src/pages/cv.astro.
# Delegates to scripts/render-pdf.mjs so Windows, Linux, and macOS share one implementation.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
exec node "$ROOT/scripts/render-pdf.mjs" cv
