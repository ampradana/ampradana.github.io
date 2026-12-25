# 📌 Progress Log — Portfolio Website

Catatan progres untuk memudahkan melanjutkan proyek di sesi berikutnya.

---

## ✅ Status saat ini: LIVE 🎉 (deployed 2026-05-23)

Website lama (single-file `index.html`, vanilla HTML/CSS/JS) sudah dirombak total
menjadi proyek **Astro** dengan desain **minimalis & bersih** (gimmick terminal dihapus),
mengikuti benchmark <https://www.rezadwiputra.com/>.

Sudah **tayang di <https://ampradana.github.io>** via GitHub Actions (Pages source =
"GitHub Actions"). Diverifikasi live: HTTP 200, OG tags aktif, 8 logo Simple Icons,
section Clients tampil, situs lama tergantikan total, CV & foto reachable.
Setiap push ke `main` otomatis build & deploy.

---

## 🆕 Update 2026-05-23 (sesi 2) — CV ATS + foto bertema

- **Foto** `public/andika.jpg` diganti jadi **duotone indigo pekat** (sesuai tema situs;
  dipilih user dari beberapa varian). Foto warna asli di-backup ke `legacy/andika-original.jpg`
  (gitignored). Filename tetap → tidak perlu ubah kode hero/og.
- **CV ATS** dibuat dari sumber data yang sama (`src/data/site.ts`):
  - Halaman web `/cv` ([src/pages/cv.astro](src/pages/cv.astro)) — 1 kolom, teks polos, heading
    standar, tanpa foto/ikon/tabel → ATS-parseable. Urutan baca linear (diverifikasi pdftotext).
  - PDF `public/cv_andika.pdf` = print teks-asli dari `/cv` (A4, 2 halaman, tanpa header/footer cetak).
  - Regenerasi: `npm run cv:pdf` (butuh Chrome lokal; script `scripts/build-cv-pdf.sh`).
    CI tidak meregenerasi PDF — hanya menyajikan file yang sudah di-commit.
  - Data CV tambahan masuk ke `site.ts`: `cvSummary`, `cvSkills`, `languages`, `organizations`,
    `social.phone`, `social.website`.
- ⚠️ Catatan ATS: CV Canva lama itu 2-kolom (sidebar) → buruk untuk ATS. Versi baru sengaja 1 kolom.

---

## 🆕 Update 2026-05-23 (sesi 3) — Custom domain ampradana.my.id

Sisi repo/kode SUDAH dikerjakan:
- `public/CNAME` = `ampradana.my.id` (ikut ter-copy ke `dist/` saat build → domain tidak hilang tiap deploy).
- `astro.config.mjs` `site` → `https://ampradana.my.id` (canonical/OG ikut berubah, diverifikasi).
- `src/data/site.ts` `social.website` → `ampradana.my.id`; Footer & Base fallback ikut diupdate.

### Yang HARUS dilakukan user (di luar repo):

**1. DNS di registrar `.my.id`** — tambahkan untuk apex `ampradana.my.id`:

| Type | Host/Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |

(Opsional, supaya `www.ampradana.my.id` ikut jalan & redirect:
`CNAME  www  →  ampradana.github.io`.)

**2. GitHub** — Settings → Pages → Custom domain → isi `ampradana.my.id` → Save.
Tunggu DNS check hijau, lalu centang **Enforce HTTPS** (sertifikat Let's Encrypt auto, bisa
beberapa menit s/d ~24 jam).

### ⚠️ URUTAN PENTING (hindari downtime)
Set **DNS dulu** (langkah 1) → tunggu propagasi → baru set Custom domain di GitHub / push commit
yang berisi CNAME. Kalau custom domain diaktifkan sebelum DNS resolve, `ampradana.github.io` akan
redirect ke `ampradana.my.id` yang belum nyambung → situs seolah down sementara.

(Opsional keamanan: verifikasi domain di level akun via TXT `_github-pages-challenge-ampradana`
untuk cegah domain takeover — Settings → Pages → "Add a domain".)

Cek propagasi: `dig +short ampradana.my.id` harus mengembalikan ke-4 IP `185.199.108–111.153`.

---

## 🆕 Update 2026-12-25 (sesi 2) — Redesign Tech Premium: Hero, Projects, Experience

- **Status Git: LIVE (deploy 2026-12-25, approved by user).** Backup versi sebelumnya (`a033928`) dibuat dulu sebelum push: branch `backup/2026-12-25-pre-tech-premium` + tag `backup-2026-12-25-pre-tech-premium` di remote, dan arsip lokal `D:\ampradana\backups\ampradana.github.io\ampradana.github.io-a033928-20261225-pre-tech-premium.zip`. Rollback bila perlu: push isi backup tersebut ke `main`.
- **Hero** tetap versi lama (foto bulat kecil) + deretan angka; versi foto besar ditolak user. **Skills** dikelompokkan (+ grup Monitoring: Prometheus, Grafana, Uptime Kuma; dibuat ringkas agar muat 1 layar). **HP** memakai menu bar bawah dan kartu proyek geser. **Projects** memakai studi kasus tanpa diagram (diagram arsitektur ditolak user). **Experience** menampilkan hasil dulu, detail bisa dibuka. Favicon `A.` vektor baru.
- Teks ringkas ada di field baru `src/data/site.ts`. Output `/cv` dan `public/cv_andika.pdf` tidak berubah (byte-identical), jadi PDF tidak di-regenerate.

---

## 🆕 Update 2026-12-25 — Carousel Clients, Redesign Education (PWA HP), Logo Sertifikasi & Shared Brain

- **Status Git: sudah di-commit (`a033928`)**: `Clients.astro`, `Education.astro`, `site.ts`, 3 logo sertifikasi di `src/assets/`, plus doc updates di bawah. Dev server lokal: `http://localhost:4321/`.
- **`src/components/Clients.astro`**: Infinite pure-CSS marquee kanan → kiri (`34s linear infinite`, 2 track `.group` + `aria-hidden="true"`, edge fade mask `7%`, pause saat hover, fallback grid pada `prefers-reduced-motion: reduce`).
- **`src/components/Education.astro`**: Redesign mobile-first (desktop `1.25fr 1fr`, tablet stacked + `1fr 1fr`, mobile full-width title + grouped ledger list), hapus emoji dekoratif, tampilkan `CompanyBadge` Telkom University, `Published Thesis` (`min-height: 44px`), `Languages`, `Honors & Certifications`, `Campus Leadership` (`organizations`). Fix kontras WCAG AA light mode (`#0f766e` untuk teks teal: `4.74:1`–`5.47:1`).
- **Logo Honors & Certifications** (`src/data/site.ts` + `Education.astro` via `CompanyBadge.astro`): `mtq-mahasiswa-nasional.webp`, `Odoo_Official_Logo.png`, `Informit_Primary_RGB_UPDATED.webp` (field `icon` tetap dipertahankan agar `cv.astro` tidak terpengaruh).
- **Shared Brain & Obsidian**: Knowledge note `D:\ampradana\_shared-brain\Knowledge\Personal Website (ampradana.my.id).md`, log sesi `2026-12-25 - Personal Website Redesign, Carousel, Foto & Multi-Akun Git.md`, `00 Shared Brain MOC.md`, `OMNIX-Vault`, dan `claude-memory` disinkronkan.
- **Pending sebelum commit & push**: Konfirmasi teks `org` MTQ (`MTQ Telkom University` vs logo *MTQ Mahasiswa Nasional XV UB-UM 2017*), opsional hapus `src/assets/bird_logo.webp`, lalu commit & push `ampradana.github.io` dan `omnix-hub`.

---

## 🆕 Update 2026-12-17 — Foto Profil Studio Navy (`502e163`, LIVE)

- `public/andika.jpg` diganti crop presisi (`750×900`, `107 KB`, berwarna) dari `andika_pp_casual_navy.jpeg` (backup lama di `legacy/`, gitignored) dan `vault/Profile Photo.md` diperbarui.

---

## 🆕 Update 2026-12-15 — Update Karir (WINGS Group), HKI Phase 1 & 2, 8+ Tahun, Skill Bird & Logo Perusahaan (`8f597a9`, LIVE)

- **Status Git**: Sudah di-commit & di-push ke `origin/main` (`8f597a9`); Git multi-akun Windows aktif via `~/.gitconfig` (`includeIf` → `~/.gitconfig-personal`).
- **Experience (`src/data/site.ts`)**:
  - Menambahkan **PT Sayap Mas Utama (WINGS Group)** (`Sr Odoo Implementation`, `Oct 2026 – Present`): implementasi **Odoo 20 Enterprise Edition** untuk transformasi sistem **sister company WINGS Group** (retail, omnichannel, supply chain), kolaborasi **SAP Business Partner (SAP ECC & SAP S/4HANA)**, kolaborasi tim **DevOps (CI/CD & AWS EKS/Kubernetes)**, serta koordinasi langsung dengan **Odoo Principal** (partner registration & rancangan implementasi).
  - Menambahkan **Freelance / Independent Consultant — PM, Business Analyst & Lead Architect** pada **PT Hutama Karya Infrastruktur** (`Apr 2026 – Present`, tulisan `(Tanya HKI)` sudah di-takeout dari nama perusahaan).
  - Menutup periode **PT Akasha Wira International, Tbk.** (`Mar 2021 – Oct 2026`).
- **Tanya HKI (`projects`)**: Kartu flagship diperbarui mencakup Phase 1 (live 29 Jul 2026) & Phase 2 (Des 2026 – Q1 2027), peran PM, Business Analyst & Lead Architect memimpin Odoo developer dan Bird workflow developer.
- **Technical Toolkit (`skills` & `cvSkills`)**: Menambahkan skill **Bird Workflow Development** (`app.bird.com`) memakai emblem hasil ekstrak [bird_logo.png](src/assets/bird_logo.png) (`108×108`, `#1B75FF`) + menambahkan **AWS EKS / Kubernetes** di skill Cloud & DevOps.
- **Experience & Clients Logos**: Menambahkan aset `*_logo.*` dari `src/assets/` melalui [CompanyBadge.astro](src/components/CompanyBadge.astro) ke `Experience` dan `Clients` (`WINGS Group` sengaja belum masuk `Clients` karena belum go-live produksi). `wings_logo.png` (`cover`) dan `fujicon_logo.png` (`586×504`) sudah di-crop ke emblem tengah; `src/assets/akasha.webp` lama sudah dihapus.
- **8+ Tahun & CV ATS**: Memperbarui `experienceYears` menjadi `8+`, Odoo `v10–v20`, `{profile.role}` di [cv.astro](src/pages/cv.astro), serta `@media print` agar [public/cv_andika.pdf](public/cv_andika.pdf) tetap **2 halaman A4** (`126K`, 50 baris teks via `pdftotext`).

- **Hero, About & `cvSummary` (`src/data/site.ts`)**:
  - `profile.role` diperbarui menjadi **`ERP Solution Architect & Odoo Technical Lead`**.
  - `profile.pitch` menerapkan **Versi 2** (ramah CTO & BOD: kepemimpinan end-to-end Odoo v10–v20, keselarasan strategi bisnis–engineering–DevOps, migrasi SAP ECC & S/4HANA ke platform terpadu untuk FMCG supply chain, DMS, omnichannel e-commerce, event & F&B POS, serta WhatsApp automation).
  - `about` dan `cvSummary` diselaraskan mencakup ownership arsitektur/tim dev/DevOps AWS EKS, business & functional mapping, serta modul FMCG hulu-ke-hilir + central kitchen + WhatsApp Meta chatbot.
- **Selesai**: `src/assets/akasha.webp` dihapus, sapaan `Hi, I'm Andika 👋` di `about` dihapus, dan seluruh perubahan di-push ke `origin/main` (`ampradana.github.io` `8f597a9`, `omnix-hub` `1b8b1fe`).

---

## 🆕 Update 2026-12-13 — Setup Windows, Script Lintas-OS & Onboarding AI Agent

- Script PDF & cover letter diubah ke Node lintas-OS ([scripts/render-pdf.mjs](scripts/render-pdf.mjs) & [scripts/new-cover-letter.mjs](scripts/new-cover-letter.mjs)), agar `npm run cv:pdf`, `npm run cover:pdf`, dan `npm run cover:new` langsung jalan di Windows (Chrome/Edge), Ubuntu, dan macOS. Wrapper `.sh` dipertahankan.
- Environment Windows terverifikasi penuh (Node `v24.21.0`, `npm run build`, `npm run cv:pdf`, `pdftotext`).
- `public/cv_andika.pdf` di-regenerate agar sinkron dengan pembaruan OMNIX & Tanya HKI (commit `ddceab8`).
- Ditambahkan `AGENTS.md` dan `CLAUDE.md` di root repo agar agent AI lain dapat langsung plug-and-play memahami konteks, aturan edit, dan backlog.

---

## 🧱 Tech stack baru

- **Astro 5.x** — output statis murni (zero JS by default), deploy ke GitHub Pages via GitHub Actions.
- CSS custom properties (dark/light theme, default dark, no-flash).
- Konten terpusat di **`src/data/site.ts`** (edit teks di sini, bukan di markup).
- Ikon brand: Simple Icons CDN (`cdn.simpleicons.org`) + inline SVG untuk social.
- Font: Google Fonts — Sora.

## 📁 Struktur penting

```
src/data/site.ts          ← SEMUA konten (profile, skills, experience, projects, clients, education)
src/layouts/Base.astro    ← <head>, SEO/Open Graph, theme init, fonts, reveal observer
src/components/*.astro     ← Nav, Hero, About, Skills, Experience, Projects, Clients, Education, Contact, Footer
src/styles/global.css      ← design tokens + primitives
src/pages/index.astro      ← perakitan halaman
.github/workflows/deploy.yml ← build + deploy ke Pages
public/                    ← andika.jpg, cv_andika.pdf (disajikan di root)
legacy/index.legacy.html   ← backup site lama (gitignored)
```

---

## ⚙️ Cara menjalankan (PENTING: Node)

Node sistem = v10 (terlalu tua). **WAJIB pakai Node 20 dari nvm**:

```bash
export PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH"
npm install
npm run dev      # http://localhost:4321
npm run build    # → ./dist
npm run preview
```

---

## ⚠️ Langkah manual SEKALI (deploy)

Pages harus dipindah dari "deploy from branch" ke Actions:
**Settings → Pages → Build and deployment → Source → "GitHub Actions"**.
Setelah itu setiap push ke `main` otomatis build & publish ke ampradana.github.io.

> Catatan: root `index.html` lama sudah dihapus. Kalau Pages MASIH "deploy from branch"
> saat push, situs bisa 404 sebentar sampai Source dipindah ke GitHub Actions
> (lalu re-run workflow bila perlu).

---

## 🎯 Selesai di sesi ini

- [x] Migrasi vanilla → Astro (komponen + data file terpisah)
- [x] Desain minimalis, hapus terminal card, palet netral 1 aksen, dark/light no-flash
- [x] Fix mobile (hamburger menu — bug lama: menu hilang di HP)
- [x] Tambah SEO + Open Graph + Twitter card + canonical + favicon SVG
- [x] Foto base64 50KB → file terpisah di public/
- [x] Ikon emoji → logo brand asli (Simple Icons)
- [x] Section baru: Clients & Collaborations
- [x] GitHub Actions workflow untuk Pages
- [x] README diperbarui

## 🔭 Ide lanjutan (belum dikerjakan)

- [ ] Tambah halaman **Blog** (Astro content collections / Markdown) — seperti referensi.
- [ ] Custom domain (mis. andikapradana.com) bila diinginkan.
- [ ] Logo client asli (saat ini pakai monogram tekstual).
- [ ] OG image khusus (saat ini pakai foto profil).
- [ ] Animasi marquee untuk Clients (opsional, sengaja dibuat statis demi minimalis).
