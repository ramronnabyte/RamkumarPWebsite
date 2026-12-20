# Media Registry — ramkumarp.in

> Complete record of all photos and video assets: source files, public deployment names, sizes, and usage.

---

## Source Folder

`C:\RamkumarP Website\RamkumarP Website\References\Photos`

---

## Photo Assets — Full Inventory

### IIM Lucknow CTO Programme (4 photos)

| Source File | Public JPEG | Public WebP | Size (JPEG/WebP) | Dimensions |
|---|---|---|---|---|
| `IIM_Lucknow_CTO1.jpeg` | `ramkumar-p-iim-lucknow-cto.jpg` | `ramkumar-p-iim-lucknow-cto.webp` | 116 KB / 68 KB | 675×900 |
| `IIM_Lucknow2.jpeg` | `ramkumar-p-iim-lucknow-2.jpg` | `ramkumar-p-iim-lucknow-2.webp` | 93 KB / 59 KB | 506×900 |
| `IIM_Lucknow_CTO_Group_photo.jpeg` | `ramkumar-p-iim-cto-group.jpg` | `ramkumar-p-iim-cto-group.webp` | 290 KB / 222 KB | 1200×900 |
| `IIM_Lucknow_CTO_Group_photo2.jpeg` | `ramkumar-p-iim-cto-group-2.jpg` | `ramkumar-p-iim-cto-group-2.webp` | 179 KB / 120 KB | 1200×675 |

**Used on site:** `ramkumar-p-iim-lucknow-cto.jpg` — About section profile avatar (`src/components/About.jsx`)

---

### Belfast, UK — International Conference (8 photos)

| Source File | Public JPEG | Public WebP | Size (JPEG/WebP) | Dimensions |
|---|---|---|---|---|
| `Belfast_UK.jpeg` | `ramkumar-p-belfast-conference.jpg` | `ramkumar-p-belfast-conference.webp` | 91 KB / 58 KB | 483×1000 |
| `Belfast_UK2.jpeg` | `ramkumar-p-belfast-uk-2.jpg` | `ramkumar-p-belfast-uk-2.webp` | 161 KB / 109 KB | 1000×735 |
| `Belfast_UK3.jpeg` | `ramkumar-p-belfast-uk-3.jpg` | `ramkumar-p-belfast-uk-3.webp` | 151 KB / 94 KB | 750×1000 |
| `Belfast_UK4.jpeg` | `ramkumar-p-belfast-uk-4.jpg` | `ramkumar-p-belfast-uk-4.webp` | 113 KB / 60 KB | 750×1000 |
| `Belfast_UK5.jpeg` | `ramkumar-p-belfast-uk-5.jpg` | `ramkumar-p-belfast-uk-5.webp` | 196 KB / 141 KB | 750×1000 |
| `Belfast_UK6.jpeg` | `ramkumar-p-belfast-uk-6.jpg` | `ramkumar-p-belfast-uk-6.webp` | 325 KB / 296 KB | 750×1000 |
| `Belfast_UK7.jpeg` | `ramkumar-p-belfast-uk-7.jpg` | `ramkumar-p-belfast-uk-7.webp` | 169 KB / 111 KB | 750×1000 |
| `Belfast_UK11.jpeg` | `ramkumar-p-belfast-uk-11.jpg` | `ramkumar-p-belfast-uk-11.webp` | 219 KB / 161 KB | 750×1000 |

---

### Education (1 photo)

| Source File | Public JPEG | Public WebP | Size (JPEG/WebP) | Dimensions |
|---|---|---|---|---|
| `Mtech_PES.jpeg` | `ramkumar-p-pes-university.jpg` | `ramkumar-p-pes-university.webp` | 151 KB / 104 KB | 900×675 |

---

### Professional / Employer (2 photos)

| Source File | Public JPEG | Public WebP | Size (JPEG/WebP) | Dimensions |
|---|---|---|---|---|
| `amazon_bangalore.jpeg` | `ramkumar-p-amazon-bangalore.jpg` | `ramkumar-p-amazon-bangalore.webp` | 176 KB / 129 KB | 900×675 |
| `Sonata_Software.jpeg` | `ramkumar-p-sonata-software.jpg` | `ramkumar-p-sonata-software.webp` | 94 KB / 53 KB | 675×900 |

---

### Hero / Profile (pre-existing, not from source folder)

| File | Type | Size | Dimensions | Notes |
|---|---|---|---|---|
| `hero-profile.png` | PNG (original) | — | 540×900 | Used in Hero section (`src/components/Hero.jsx`) |
| `ramkumar-p-profile.webp` | WebP (converted) | — | 540×900 | WebP version of hero-profile.png |

---

## Video Asset

| Source File | Status | Notes |
|---|---|---|
| `Mtech_Pes.mp4` | **Not deployed** | Video not added to `public/` — requires a decision on where/how to embed it on the site |

**To use this video:** copy to `public/ramkumar-p-pes-university.mp4` and add a `<video>` element to the Education section.

---

## Summary

| Category | Source Files | JPEG deployed | WebP deployed |
|---|---|---|---|
| IIM Lucknow | 4 | 4 | 4 |
| Belfast UK | 8 | 8 | 8 |
| PES University | 1 | 1 | 1 |
| Amazon Bangalore | 1 | 1 | 1 |
| Sonata Software | 1 | 1 | 1 |
| Hero (pre-existing) | 1 PNG | — | 1 |
| **Total photos** | **16** | **15** | **15** |
| **Video** | 1 | — | — |

---

## Public URL Pattern

All deployed photos are served from:
```
https://ramkumarp.in/<filename>
```

Example:
```
https://ramkumarp.in/ramkumar-p-iim-lucknow-cto.jpg
https://ramkumarp.in/ramkumar-p-iim-lucknow-cto.webp
```

---

## Image SEO Files

| File | Purpose |
|---|---|
| `public/image-sitemap.xml` | Google Image Search sitemap (all 17 photos) |
| `public/sitemap.xml` | Main sitemap (includes image namespace for homepage photos) |

Both sitemaps are referenced in `public/robots.txt`.

---

## Processing Settings

All photos were resized and converted using Python + Pillow:

- **Max long side:** 900–1200 px depending on category (group/landscape photos get 1200 px)
- **JPEG quality:** 85, `optimize=True`
- **WebP quality:** 82, `method=6`
- **Colour mode:** All converted to RGB before saving

---

## Alt Text Reference

| Public Filename | Alt Text (used on site) |
|---|---|
| `ramkumar-p-iim-lucknow-cto.jpg` | "Ramkumar P — AI Architect at IIM Lucknow CTO Programme" |
| `hero-profile.png` | "Ramkumar P at IIM Lucknow CTO Programme" |

All other photos are currently in `public/` for image SEO (sitemaps, structured data) but not yet embedded in page components. Use the filenames and alt texts from the tables above when adding them to the site.

---

*Last updated: 2026-12-20*
