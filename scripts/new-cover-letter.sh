#!/usr/bin/env bash
# Start a new cover letter draft from the evergreen template.
# Delegates to scripts/new-cover-letter.mjs so Windows, Linux, and macOS share one implementation.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
exec node "$ROOT/scripts/new-cover-letter.mjs"
