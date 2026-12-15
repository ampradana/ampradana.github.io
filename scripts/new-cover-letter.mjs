#!/usr/bin/env node
// Start a new cover letter draft from the evergreen template.
// Refuses to overwrite an existing cover-letter.html so a draft-in-progress is never lost.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const TEMPLATE = path.join(ROOT, 'cover-letters', 'cover-letter.template.html');
const DRAFT = path.join(ROOT, 'cover-letters', 'cover-letter.html');

if (!fs.existsSync(TEMPLATE)) {
  console.error(`✗ Template missing: ${TEMPLATE}`);
  process.exit(1);
}

if (fs.existsSync(DRAFT)) {
  const today = new Date().toISOString().slice(0, 10);
  console.error('⚠ cover-letters/cover-letter.html already exists — refusing to overwrite.');
  console.error('  Archive (or delete) the current draft first, then re-run:');
  console.error(`    Move cover-letters/cover-letter.html -> cover-letters/archive/${today}-<company>-<role>.html`);
  console.error(`    Move cover-letters/cover_letter.pdf  -> cover-letters/archive/${today}-<company>-<role>.pdf`);
  process.exit(1);
}

fs.copyFileSync(TEMPLATE, DRAFT);
console.log('✓ New draft started at cover-letters/cover-letter.html');
console.log("  1. Replace the [BRACKETED] placeholders (search for '[' — 7 spots).");
console.log('  2. Render the PDF:  npm run cover:pdf');
console.log('  3. Upload cover-letters/cover_letter.pdf to the portal.');
