# ramkumarp.in — Technical Reference

**Last updated:** 2026-12-25  
**Domain:** https://ramkumarp.in  
**Repository:** https://github.com/ramronnabyte/RamkumarPWebsite  
**Working directory:** `C:\RamkumarP Website\RamkumarP Website`

---

## 1. Tech Stack

| Layer | Technology |
|---|---|
| Build tool | Vite 5 |
| UI framework | React 18 |
| Styling | CSS Modules |
| Animation | Framer Motion v11.11.9 |
| Icons | lucide-react |
| Fonts | Google Fonts — Inter, Montserrat, Playfair Display |
| Hosting | Vercel (auto-deploy from GitHub `main`) |
| DNS | GoDaddy — ns53/ns54.domaincontrol.com |

---

## 2. GitHub Accounts

| Account | Role |
|---|---|
| `ramronnabyte` | Vercel project owner, repository owner |
| `pganapathiramkumar-cell` | Git commit author, professional identity |

Both are Ramkumar P's accounts. `pganapathiramkumar-cell` is used in the Person schema `sameAs`.

---

## 3. File Structure

```
public/
  robots.txt                          AI crawler config + sitemap refs
  sitemap.xml                         5 URLs with image entries
  image-sitemap.xml                   13 photo URLs (no deprecated fields)
  llms.txt                            AI/LLM profile summary
  llms-full.txt                       Extended LLM context
  d7f5312ff0734910a18948d0772c0596.txt  IndexNow key file
  og-image.png                        1200×630 social share image (Pillow-generated)
  ramkumar-p-profile-1x1.jpg          800×800 studio portrait (primary)
  ramkumar-p-profile-4x3.jpg          800×600 studio portrait (4:3 crop)
  ramkumar-p-profile-1x1.webp         WebP variant
  ramkumar-p-profile-4x3.webp         WebP variant
  ramkumar-p-iim-lucknow-cto.jpg      IIM Lucknow event photo
  ramkumar-p-iim-cto-group.jpg        IIM group photo
  ramkumar-p-belfast-uk-*.jpg         Belfast UK photos (2,3,4,5,6,7,11)
  ramkumar-p-pes-university.jpg       PES University photo
  ramkumar-p-amazon-bangalore.jpg     Amazon Bangalore photo
  ramkumar-p-sonata-software.jpg      Sonata Software photo
  ramkumar-p-pes-university.mp4       PES University video (carousel)
  [all above also in .webp format]
  hero-profile.png                    Legacy hero image (kept for reference)
  googlea4eccc8c0eb0a846.html         Google Search Console HTML verification

src/
  App.jsx                             SPA router
  components/
    Navbar.jsx                        Sticky nav; Frameworks = <a href="/frameworks">
    Hero.jsx                          Hero section — studio portrait primary image
    About.jsx                         Profile card — studio portrait, links, memberships
    PhotoCarousel.jsx                 9-slide carousel with blurred backdrop
    Expertise.jsx
    Experience.jsx
    AIShowcase.jsx
    Projects.jsx
    TechStack.jsx
    Education.jsx
    Certifications.jsx
    Research.jsx
    Leadership.jsx
    Contact.jsx
    Footer.jsx                        Crawlable links to /about /research /experience /frameworks
    SubPageNav.jsx                    Sticky nav for sub-pages (back button + title)
    ScrollProgress.jsx
  pages/
    AboutPage.jsx                     /about — updates title/canonical on mount
    ResearchPage.jsx                  /research
    ExperiencePage.jsx                /experience
    FrameworksPage.jsx                /frameworks — 69 CTO360 frameworks

index.html                            All SEO meta + consolidated @graph JSON-LD
vercel.json                           Per-route HTML rewrites (5 rules) + catch-all + HSTS
package.json
vite.config.js
```

---

## 4. Routing Architecture — Multi-Entry HTML + SPA

**Two-layer routing:**

- **Crawlers** (Googlebot, Bingbot, AI crawlers): Vercel serves a distinct HTML file per route. Each has its own canonical, title, og:url, and JSON-LD schema — 5 fully independent documents.
- **Browser** (in-app navigation): React SPA handles client-side routing via . Each page component's  updates title, meta description, and canonical on mount.

```js
// App.jsx — client-side routing (browser layer)
const getPage = (path) => {
  if (path.startsWith('/frameworks')) return 'frameworks';
  if (path.startsWith('/about'))      return 'about';
  if (path.startsWith('/research'))   return 'research';
  if (path.startsWith('/experience')) return 'experience';
  return 'home';
};

const goTo = (path) => {
  window.history.pushState({}, '', path);
  setPage(getPage(path));
  window.scrollTo(0, 0);
};
```

Each page component updates SEO tags on mount:
```js
useEffect(() => {
  const prevTitle = document.title;
  document.title = 'Ramkumar P — About | AI Architect, Enterprise AI, Bangalore';
  metaDesc?.setAttribute('content', '...');
  canon?.setAttribute('href', 'https://ramkumarp.in/about');
  return () => { /* restore on unmount */ };
}, []);
```

---

## 5. Vercel Configuration

```json
// vercel.json
{
  "rewrites": [
    { "source": "/about",      "destination": "/about.html" },
    { "source": "/research",   "destination": "/research.html" },
    { "source": "/experience", "destination": "/experience.html" },
    { "source": "/frameworks", "destination": "/frameworks.html" },
    { "source": "/(.*)",       "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Strict-Transport-Security",
          "value": "max-age=63072000; includeSubDomains; preload" }
      ]
    }
  ]
}
```

Domain: `ramkumarp.in` (apex preferred). `www.ramkumarp.in` redirects to apex.  
Vercel project linked to `ramronnabyte/RamkumarPWebsite` GitHub repo.  
Every push to `main` triggers auto-deploy (~30 seconds).

---

## 6. Photo Carousel

**File:** `src/components/PhotoCarousel.jsx`

9 slides: IIM Lucknow (×2), Belfast UK (×3), PES University + video, Amazon, Sonata Software.

**Blurred backdrop pattern** (solves mixed portrait/landscape orientations):
```jsx
<img src={item.src} className={styles.backdrop} aria-hidden="true" />
{/* backdrop: position:absolute, object-fit:cover, filter:blur(22px) brightness(0.6) */}
<img src={item.src} alt={item.alt} className={styles.media} />
{/* media: position:relative, object-fit:contain, width:100%, height:100% */}
```

Features: auto-advance 5s · touch swipe · keyboard arrows · dot nav · gold progress bar · AnimatePresence direction-aware transitions.

---

## 7. OG Image

**File:** `public/og-image.png` — 1200×630px, generated via Python + Pillow.

**Source photo:** `References/Photos/Confident Corporate Studio Portrait.png` (1254×1254)

**Layout:**
- Left panel (x=0–600): Navy #0B1F44, dot texture, gold left bar
- Right panel (x=600–1200): Studio portrait scaled to 630px height, 110px gradient blend
- Text: Ramkumar P (76pt Segoe UI Bold) + 3 credential lines (36pt bold) — all white
- URL: `ramkumarp.in` in gold at bottom

**Python generation script (run from project root):**
```python
from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1200, 630
NAVY = (11, 31, 68); GOLD = (212, 175, 55); WHITE = (255, 255, 255)
REFS   = r'References\Photos'
PUBLIC = r'public'

def fnt(size, bold=False):
    names = ['segoeuib.ttf','arialbd.ttf'] if bold else ['segoeui.ttf','arial.ttf']
    for n in names:
        try: return ImageFont.truetype(f'C:\\Windows\\Fonts\\{n}', size)
        except: pass

canvas = Image.new('RGBA', (W, H), (*NAVY, 255))
# ... photo composite, gradient blend, text layers ...
canvas.convert('RGB').save(os.path.join(PUBLIC, 'og-image.png'), 'PNG', optimize=True)
```

---

## 8. Structured Data — @graph Schema

Single `<script type="application/ld+json">` in `index.html`:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://ramkumarp.in/#person",
      "name": "Ramkumar P",
      "alternateName": ["Ganapathi Ramkumar Palanivelu", "Ramkumar Palanivel", ...],
      "jobTitle": "AI Architect",
      "worksFor": { "@type": "Organization", "name": "Creative Synergies Group" },
      "image": [
        { "@type": "ImageObject", "url": "https://ramkumarp.in/ramkumar-p-profile-1x1.jpg",
          "width": 800, "height": 800, "caption": "Ramkumar P — AI Architect and AI Researcher, Bangalore, India" },
        { "@type": "ImageObject", "url": "https://ramkumarp.in/ramkumar-p-profile-4x3.jpg",
          "width": 800, "height": 600, "caption": "Ramkumar P, Enterprise AI Architect at Creative Synergies Group" },
        { "@type": "ImageObject", "url": "https://ramkumarp.in/og-image.png",
          "width": 1200, "height": 630, "caption": "Ramkumar P — AI Architect | AI Researcher | Technology Leader" }
      ],
      "alumniOf": ["PES University", "IIM Lucknow", "Anna University"],
      "memberOf": ["AAAI", "IEEE", "ACM"],
      "sameAs": [
        "https://www.linkedin.com/in/palaniram",
        "https://github.com/pganapathiramkumar-cell",
        "https://orcid.org/0009-0006-9439-5067",
        "https://www.ramvector.com"
      ]
    },
    { "@type": "WebSite",    "@id": "https://ramkumarp.in/#website",  ... },
    { "@type": "ProfilePage","@id": "https://ramkumarp.in/#profile",
      "image": "https://ramkumarp.in/ramkumar-p-profile-1x1.jpg" },
    { "@type": "WebPage",    "@id": "https://ramkumarp.in/#webpage",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ramkumarp.in/ramkumar-p-profile-1x1.jpg",
        "width": 800, "height": 800
      }
    }
  ]
}
```

Also includes separate scripts: `ScholarlyArticle` (×2 Zenodo papers), `CollectionPage` (/frameworks).

---

## 9. SEO Meta Tags (index.html)

```html
<title>Ramkumar P — AI Architect | Enterprise AI | Agentic AI</title>
<meta name="description" content="..." />
<meta name="keywords" content="Ramkumar P, Ramkumar Palanivel, ..." />
<link rel="canonical" href="https://ramkumarp.in/" />

<!-- Open Graph -->
<meta property="og:type"          content="website" />
<meta property="og:url"           content="https://ramkumarp.in/" />
<meta property="og:image"         content="https://ramkumarp.in/og-image.png" />
<meta property="og:image:width"   content="1200" />
<meta property="og:image:height"  content="630" />

<!-- Twitter / X -->
<meta name="twitter:card"  content="summary_large_image" />
<meta name="twitter:image" content="https://ramkumarp.in/og-image.png" />

<!-- Preload -->
<link rel="preload" as="image" href="/ramkumar-p-profile-1x1.jpg" fetchpriority="high" />
```

---

## 10. Google Tag Manager

**Container ID:** `GTM-T28PM32L`

```html
<!-- After <head> -->
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-T28PM32L"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());</script>

<!-- After <body> -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T28PM32L"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
```

Verified working in GTM Preview mode.

---

## 11. robots.txt — AI Crawler Configuration

```
User-agent: *           → Allow: /
User-agent: Googlebot   → Allow: /
User-agent: Bingbot     → Allow: /
User-agent: OAI-SearchBot → Allow: /   # ChatGPT Search discovery
User-agent: GPTBot      → Disallow: /  # OpenAI training — blocked
User-agent: PerplexityBot → Allow: /
User-agent: ClaudeBot   → Allow: /
User-agent: anthropic-ai → Allow: /
User-agent: DeepSeekBot → Allow: /
User-agent: MistralBot  → Allow: /

Sitemap: https://ramkumarp.in/sitemap.xml
Sitemap: https://ramkumarp.in/image-sitemap.xml
```

**Key distinction:** OAI-SearchBot (ChatGPT Search citations) is separate from GPTBot (model training). Both are OpenAI crawlers but different purposes.

---

## 12. IndexNow

**Key:** `d7f5312ff0734910a18948d0772c0596`  
**Key file:** `public/d7f5312ff0734910a18948d0772c0596.txt`  
**Verification URL:** `https://ramkumarp.in/d7f5312ff0734910a18948d0772c0596.txt`

Submit updated URLs via API:
```python
import urllib.request, json

KEY = 'd7f5312ff0734910a18948d0772c0596'
payload = json.dumps({
    'host': 'ramkumarp.in',
    'key': KEY,
    'keyLocation': f'https://ramkumarp.in/{KEY}.txt',
    'urlList': [
        'https://ramkumarp.in/',
        'https://ramkumarp.in/about',
        'https://ramkumarp.in/research',
        'https://ramkumarp.in/experience',
        'https://ramkumarp.in/frameworks',
    ]
}).encode('utf-8')

req = urllib.request.Request(
    'https://api.indexnow.org/indexnow',
    data=payload,
    headers={'Content-Type': 'application/json; charset=utf-8'},
    method='POST'
)
r = urllib.request.urlopen(req, timeout=10)
print(r.status)  # 202 Accepted = success
```

**Action required:** Activate in Bing Webmaster Tools → Settings → IndexNow → enter key `d7f5312ff0734910a18948d0772c0596`.

---

## 13. Sitemaps

**sitemap.xml** — 5 URLs, studio portrait images listed first:
```xml
<url>
  <loc>https://ramkumarp.in/</loc>
  <priority>1.0</priority>
  <lastmod>2026-12-24</lastmod>
  <image:image><image:loc>https://ramkumarp.in/ramkumar-p-profile-1x1.jpg</image:loc></image:image>
  ...
</url>
```

**image-sitemap.xml** — 21 images (18 on homepage, 2 on /about, 1 on /research).  
Note: `<image:title>` and `<image:caption>` fields removed — deprecated by Google per current spec. Use only `<image:loc>`.

---

## 14. AI Discoverability Files

**`public/llms.txt`** — machine-readable identity summary for AI/LLM crawlers  
**`public/llms-full.txt`** — extended profile with expertise, publications, frameworks

Format follows the emerging `llms.txt` standard for AI search engines.

---

## 15. Image SEO — Key Rules

| Rule | Implementation |
|---|---|
| SEO filenames | `ramkumar-p-[descriptor].jpg` |
| Dual formats | JPEG (quality 85–88) + WebP (quality 82–85, method 6) |
| Alt text | Descriptive: "Ramkumar P – Enterprise AI Architect and AI Researcher, Bangalore, India" |
| Primary portrait | `loading="eager" fetchpriority="high"` on both Hero and About |
| Person schema images | 3 aspect ratios: 1:1 (800×800), 4:3 (800×600), 16:9 OG (1200×630) |
| primaryImageOfPage | WebPage schema → 1:1 studio portrait |

**Generate WebP from JPEG (Pillow):**
```python
from PIL import Image
img = Image.open('ramkumar-p-profile-1x1.jpg')
img.save('ramkumar-p-profile-1x1.webp', 'WEBP', quality=85, method=6)
```

---

## 16. DNS — GoDaddy

**Nameservers:** ns53.domaincontrol.com, ns54.domaincontrol.com  
**Vercel domain status:** Valid Configuration (both apex and www)  
**Google Search Console verification:** TXT record added in GoDaddy DNS  
**Google HTML verification file:** `public/googlea4eccc8c0eb0a846.html`

---

## 17. Brand Colors & Fonts

```css
--navy:   #0B1F44   /* primary background, navbar */
--gold:   #D4AF37   /* accents, highlights */
--bg-base:#F5F7FA   /* page background */
```

**Fonts (Google Fonts):**
- Headings: Montserrat (600–900), Playfair Display (700–900 italic)
- Body: Inter (300–900)

---

## 18. Verification & Monitoring

| Tool | URL | Status |
|---|---|---|
| Google Search Console | search.google.com/search-console | Verified, sitemap submitted |
| Bing Webmaster Tools | bing.com/webmasters | Verified |
| GTM Preview | tagmanager.google.com | Verified working |
| Rich Results Test | search.google.com/test/rich-results | Use after schema changes |
| PageSpeed Insights | pagespeed.web.dev | Check after major changes |
| OpenGraph preview | opengraph.xyz | Test OG image rendering |

---

## 19. External Identity — sameAs Links

| Platform | URL | Status |
|---|---|---|
| LinkedIn | linkedin.com/in/palaniram | In schema |
| GitHub (professional) | github.com/pganapathiramkumar-cell | In schema |
| ORCID | orcid.org/0009-0006-9439-5067 | In schema |
| RamVector | www.ramvector.com | In schema |
| Zenodo paper 1 | zenodo.org/records/19560631 | ScholarlyArticle (not sameAs) |
| Zenodo paper 2 | zenodo.org/records/19560252 | ScholarlyArticle (not sameAs) |
| Google Scholar | — | **Pending: set up profile** |
| ACM DL | — | **Pending: verify profile URL** |
| IEEE Xplore | — | **Pending: verify profile URL** |

---

## 20. Pending / Next Steps

| Item | Priority | Notes |
|---|---|---|
| Google Scholar profile | High | Create → add URL to sameAs |
| ACM/IEEE profile URLs | Medium | Verify exact URLs, update schema |
| Activate IndexNow in Bing | Medium | Bing Webmaster Tools → Settings → IndexNow |
| GA4 property in GTM | Medium | Set up GA4 tag inside GTM |
| /achievements page | Low | Certifications, memberships, awards |
| Individual research paper pages | Low | Dedicated pages for each Zenodo publication |
