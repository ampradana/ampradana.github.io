#!/usr/bin/env bash
# Render cover-letters/cover-letter.html → cover-letters/cover_letter.pdf via headless Chrome.
# Delegates to scripts/render-pdf.mjs so Windows, Linux, and macOS share one implementation.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
exec node "$ROOT/scripts/render-pdf.mjs" cover
