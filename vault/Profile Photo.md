---
title: Profile Photo
tags: [area/asset, area/design]
---

# Profile Photo

## Current state

- **File served:** `public/andika.jpg` — **studio color portrait (navy overshirt on neutral grey backdrop)**, `750×900`, ~`107 KB`.
- Used as: hero photo (circular `128×128` crop with `object-position: top center`) **and** Open Graph preview image.
- Source original (backup): `legacy/andika-original.jpg` (from `andika_pp_casual_navy.jpeg`, `1856×2233`, gitignored).
- Previous B&W photo backup: `legacy/andika-bw-2026-05.jpg` (gitignored — git history also has it).

## Crop & optimization notes

Cropped from `1856×2233` (`(150, 40, 1706, 1907)`, 5:6 portrait ratio) and resized to `750×900` (`quality=88`) to:
- Remove the studio light edge in the top-left corner and the corner badge in the bottom-right.
- Frame the face, navy overshirt, and crossed arms centered inside the Hero's `128×128` circular `object-fit: cover; object-position: top center` mask.

## Why color studio portrait (2026-12-17 update)

Earlier B&W grayscale was chosen over an artificial indigo duotone that looked like a cut-out. The new studio portrait has a natural neutral-grey backdrop with a navy overshirt that complements both the dark (`#0b0d10`) and light (`#ffffff`) hero themes natively without color filters.

## When to swap

Replace `public/andika.jpg` directly (keeping the exact filename referenced by `profile.photo = '/andika.jpg'` in `src/data/site.ts`), verify `npm run build`, and commit `public/andika.jpg`.

Related: [[Design Decisions#Photo treatment]], [[Content Workflow]].
