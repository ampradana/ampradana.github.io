#!/usr/bin/env node
// Cross-platform PDF renderer (Windows, Linux, macOS) using headless Chrome/Chromium/Edge.
// Usage: node scripts/render-pdf.mjs <cv|cover>
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const TARGETS = {
  cv: {
    buildFirst: true,
    input: path.join(ROOT, 'dist', 'cv', 'index.html'),
    output: path.join(ROOT, 'public', 'cv_andika.pdf'),
    label: 'public/cv_andika.pdf',
    profileDir: 'chrome-cv',
    noun: 'CV PDF',
  },
  cover: {
    buildFirst: false,
    input: path.join(ROOT, 'cover-letters', 'cover-letter.html'),
    output: path.join(ROOT, 'cover-letters', 'cover_letter.pdf'),
    label: 'cover-letters/cover_letter.pdf',
    profileDir: 'chrome-cover',
    noun: 'cover letter PDF',
  },
};

function findOnPath(names) {
  const pathDirs = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
  for (const name of names) {
    for (const dir of pathDirs) {
      const candidate = path.join(dir, name);
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return null;
}

function findBrowser() {
  if (process.env.CHROME_BIN && fs.existsSync(process.env.CHROME_BIN)) {
    return process.env.CHROME_BIN;
  }

  if (process.platform === 'win32') {
    const pf = process.env.ProgramFiles || 'C:\\Program Files';
    const pf86 = process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
    const localApp = process.env.LocalAppData || path.join(os.homedir(), 'AppData', 'Local');
    const candidates = [
      path.join(pf, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(pf86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(localApp, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(pf86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      path.join(pf, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      path.join(localApp, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    ];
    return candidates.find((p) => fs.existsSync(p)) || findOnPath(['chrome.exe', 'msedge.exe']);
  }

  if (process.platform === 'darwin') {
    const candidates = [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    ];
    return (
      candidates.find((p) => fs.existsSync(p)) ||
      findOnPath(['google-chrome', 'chromium', 'chromium-browser'])
    );
  }

  return findOnPath(['google-chrome', 'chromium', 'chromium-browser', 'microsoft-edge']);
}

function formatSize(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)}M`;
  return `${Math.max(1, Math.round(bytes / 1024))}K`;
}

function inspectPdf(pdfPath) {
  const details = [formatSize(fs.statSync(pdfPath).size)];

  const pdfinfo = spawnSync('pdfinfo', [pdfPath], { encoding: 'utf8' });
  if (pdfinfo.status === 0 && pdfinfo.stdout) {
    const match = pdfinfo.stdout.match(/Pages:\s+(\d+)/);
    if (match) {
      const pages = Number(match[1]);
      details.push(`${pages} page${pages === 1 ? '' : 's'}`);
    }
  }

  const pdftotext = spawnSync('pdftotext', [pdfPath, '-'], { encoding: 'utf8' });
  if (pdftotext.status === 0 && pdftotext.stdout) {
    const lines = pdftotext.stdout.split(/\r?\n/).filter((l) => l.trim().length > 0).length;
    details.push(`${lines} text lines`);
  }

  return details.join(', ');
}

const targetKey = process.argv[2];
const target = TARGETS[targetKey];
if (!target) {
  console.error(`Usage: node scripts/render-pdf.mjs <${Object.keys(TARGETS).join('|')}>`);
  process.exit(1);
}

if (target.buildFirst) {
  console.log('▶ Building site (generates dist/cv/index.html)…');
  const build = spawnSync('npm run build', {
    cwd: ROOT,
    stdio: 'inherit',
    shell: true,
  });
  if (build.status !== 0) process.exit(build.status ?? 1);
}

if (!fs.existsSync(target.input)) {
  console.error(`✗ Input HTML missing: ${target.input}`);
  process.exit(1);
}

const browser = findBrowser();
if (!browser) {
  console.error(
    '✗ No Chrome, Chromium, or Edge binary found. Install one or set CHROME_BIN to its executable path.'
  );
  process.exit(1);
}

const userDataDir = path.join(os.tmpdir(), target.profileDir);
console.log(`▶ Rendering ${target.noun} via ${path.basename(browser)}…`);

execFileSync(
  browser,
  [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--user-data-dir=${userDataDir}`,
    `--print-to-pdf=${target.output}`,
    pathToFileURL(target.input).href,
  ],
  { stdio: ['ignore', 'ignore', 'ignore'] }
);

if (!fs.existsSync(target.output)) {
  console.error(`✗ Failed to generate ${target.label}`);
  process.exit(1);
}

console.log(`✓ ${target.label} regenerated (${inspectPdf(target.output)})`);
