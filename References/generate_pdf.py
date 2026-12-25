"""
ramkumarp.in — Technical Reference Document
Comprehensive implementation record as of December 2026.
Run: python References/generate_pdf.py
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table,
                                TableStyle, HRFlowable, PageBreak, KeepTogether)
from reportlab.lib.enums import TA_CENTER, TA_LEFT
import os

OUT = r'C:\RamkumarP Website\RamkumarP Website\References\ramkumarp_technical_reference.pdf'
W   = 16.5 * cm   # usable width inside margins

# ── Palette ──────────────────────────────────────────────────────────────────
NAVY  = colors.HexColor('#0B1F44')
GOLD  = colors.HexColor('#D4AF37')
STEEL = colors.HexColor('#4A6FA5')
LIGHT = colors.HexColor('#F5F7FA')
CGRAY = colors.HexColor('#E8EDF3')
DGRAY = colors.HexColor('#333333')
MGRAY = colors.HexColor('#666666')
RED   = colors.HexColor('#DC2626')
GRN   = colors.HexColor('#16A34A')
AMB   = colors.HexColor('#D97706')
WHITE = colors.white

# ── Styles ───────────────────────────────────────────────────────────────────
H1   = ParagraphStyle('H1',   fontSize=14, textColor=NAVY,  fontName='Helvetica-Bold',
                               spaceAfter=4,  spaceBefore=16, leading=18)
H2   = ParagraphStyle('H2',   fontSize=10,  textColor=STEEL, fontName='Helvetica-Bold',
                               spaceAfter=3,  spaceBefore=10, leading=14)
H3   = ParagraphStyle('H3',   fontSize=9,   textColor=NAVY,  fontName='Helvetica-Bold',
                               spaceAfter=2,  spaceBefore=6,  leading=13)
BODY = ParagraphStyle('Body', fontSize=8.5, textColor=DGRAY, fontName='Helvetica',
                               spaceAfter=4,  leading=13)
NOTE = ParagraphStyle('Note', fontSize=7.5, textColor=MGRAY, fontName='Helvetica-Oblique',
                               spaceAfter=3,  leading=11)
CODE = ParagraphStyle('Code', fontSize=7,   textColor=colors.HexColor('#1a1a2e'),
                               fontName='Courier', spaceAfter=1, leading=10.5,
                               backColor=CGRAY, leftIndent=5)
TITLE= ParagraphStyle('Title',fontSize=24, textColor=WHITE, fontName='Helvetica-Bold',
                               leading=30, alignment=TA_CENTER, spaceAfter=4)
SUBT = ParagraphStyle('Sub',  fontSize=11, textColor=GOLD,  fontName='Helvetica-Bold',
                               alignment=TA_CENTER, spaceAfter=3)
META = ParagraphStyle('Meta', fontSize=8.5, textColor=colors.HexColor('#AAB8CC'),
                               fontName='Helvetica', alignment=TA_CENTER)
BADGE= ParagraphStyle('Badge',fontSize=7,  textColor=WHITE, fontName='Helvetica-Bold',
                               alignment=TA_CENTER)

doc = SimpleDocTemplate(OUT, pagesize=A4,
      leftMargin=2*cm, rightMargin=2*cm, topMargin=2*cm, bottomMargin=2*cm)

story = []

# ── Helpers ──────────────────────────────────────────────────────────────────
def rule(c=GOLD, t=1.2):
    return HRFlowable(width='100%', thickness=t, color=c, spaceAfter=5, spaceBefore=2)

def thin_rule():
    return HRFlowable(width='100%', thickness=0.5, color=CGRAY, spaceAfter=4, spaceBefore=2)

def section(title, number):
    story.append(Spacer(1, 0.1*cm))
    story.append(Paragraph(f'{number}. {title}', H1))
    story.append(rule())

def h2(text):
    story.append(Paragraph(text, H2))

def h3(text):
    story.append(Paragraph(text, H3))

def body(text):
    safe = text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    story.append(Paragraph(safe, BODY))

def note(text):
    safe = text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    story.append(Paragraph(safe, NOTE))

def code(text):
    for line in text.strip().split('\n'):
        safe = (line.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;')
                    .replace(' ','&nbsp;') or '&nbsp;')
        story.append(Paragraph(safe, CODE))

def gap(h=0.2):
    story.append(Spacer(1, h*cm))

def tbl(data, widths, header=True, stripe=True):
    t = Table(data, colWidths=widths)
    base = [
        ('FONTNAME',      (0,0),(-1,-1), 'Helvetica'),
        ('FONTSIZE',      (0,0),(-1,-1), 7.5),
        ('TEXTCOLOR',     (0,0),(-1,-1), DGRAY),
        ('GRID',          (0,0),(-1,-1), 0.3, colors.HexColor('#CBD5E1')),
        ('LEFTPADDING',   (0,0),(-1,-1), 6),
        ('RIGHTPADDING',  (0,0),(-1,-1), 6),
        ('TOPPADDING',    (0,0),(-1,-1), 4),
        ('BOTTOMPADDING', (0,0),(-1,-1), 4),
        ('VALIGN',        (0,0),(-1,-1), 'TOP'),
    ]
    if stripe:
        base.append(('ROWBACKGROUNDS',(0,1 if header else 0),(-1,-1), [WHITE, LIGHT]))
    if header:
        base += [
            ('BACKGROUND', (0,0),(-1,0), NAVY),
            ('TEXTCOLOR',  (0,0),(-1,0), WHITE),
            ('FONTNAME',   (0,0),(-1,0), 'Helvetica-Bold'),
            ('FONTSIZE',   (0,0),(-1,0), 8),
        ]
    t.setStyle(TableStyle(base))
    return t

def status_cell(text, s):
    color = GRN if s=='done' else AMB if s=='pending' else RED
    return Paragraph(f'<font color="#{color.hexval()[1:]}"><b>{text}</b></font>', BODY)

# ═══════════════════════════════════════════════════════════════════════════
# TITLE PAGE
# ═══════════════════════════════════════════════════════════════════════════
bg = Table([['']], colWidths=[W], rowHeights=[6*cm])
bg.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,-1), NAVY)]))
story.append(bg)
story.append(Spacer(1, -5.5*cm))
story.append(Paragraph('ramkumarp.in', TITLE))
story.append(Paragraph('Technical Reference Document', SUBT))
story.append(Paragraph('Complete SEO & AI Search Implementation Record', META))
story.append(Paragraph('ramkumarp.in  ·  github.com/ramronnabyte/RamkumarPWebsite', META))
story.append(Paragraph('Generated: 25 December 2026  ·  Version 2.0', META))
story.append(Spacer(1, 5*cm))
story.append(Paragraph('Ramkumar P — Enterprise AI Architect · AI Researcher · Bangalore, India',
    ParagraphStyle('byline', fontSize=10, textColor=NAVY, fontName='Helvetica-Bold',
                   alignment=TA_CENTER)))
story.append(rule())
gap(0.3)

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 1 — QUICK REFERENCE
# ═══════════════════════════════════════════════════════════════════════════
section('Quick Reference — Live URLs & Keys', 1)
story.append(tbl([
    ['Resource', 'Value'],
    ['Live website',       'https://ramkumarp.in'],
    ['GitHub repo',        'https://github.com/ramronnabyte/RamkumarPWebsite'],
    ['Professional GitHub','https://github.com/pganapathiramkumar-cell'],
    ['LinkedIn',           'https://www.linkedin.com/in/palaniram'],
    ['ORCID',              'https://orcid.org/0009-0006-9439-5067'],
    ['AI Platform',        'https://www.ramvector.com'],
    ['Zenodo paper 1',     'https://zenodo.org/records/19560631'],
    ['Zenodo paper 2',     'https://zenodo.org/records/19560252'],
    ['IndexNow key',       'd7f5312ff0734910a18948d0772c0596'],
    ['GTM container',      'GTM-T28PM32L'],
], [4*cm, 12.5*cm]))

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 2 — TECH STACK
# ═══════════════════════════════════════════════════════════════════════════
section('Tech Stack', 2)
story.append(tbl([
    ['Layer', 'Technology', 'Notes'],
    ['Build tool',    'Vite 5',                  'Multi-entry HTML build'],
    ['UI framework',  'React 18',                'Client-side rendering'],
    ['Styling',       'CSS Modules',             'Scoped per component'],
    ['Animation',     'Framer Motion v11.11.9',  'Hero, card animations'],
    ['Icons',         'lucide-react',            ''],
    ['Fonts',         'Inter, Montserrat, Playfair Display', 'Google Fonts CDN'],
    ['Hosting',       'Vercel',                  'Auto-deploy on push to main'],
    ['DNS',           'GoDaddy',                 'ns53/ns54.domaincontrol.com'],
    ['Images',        'Python + Pillow',         'OG image generation, WebP conversion'],
], [3.5*cm, 5*cm, 8*cm]))
gap()
story.append(tbl([
    ['GitHub Account',          'Role'],
    ['ramronnabyte',            'Vercel project owner, repository owner'],
    ['pganapathiramkumar-cell', 'Git commit author, professional identity (in schema sameAs)'],
], [5*cm, 11.5*cm]))
note('Both accounts belong to Ramkumar P. README.md documents the relationship.')

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 3 — ROUTE ARCHITECTURE
# ═══════════════════════════════════════════════════════════════════════════
section('Route Architecture — Multi-Entry HTML (P0 Fix)', 3)
body('Each route is served as a distinct HTML document. Google/Bing crawls 5 separate '
     'documents with unique canonical URLs, titles, descriptions and schemas — not a '
     'single shell. This was the highest-priority structural fix identified in SEO audits.')
gap(0.15)
story.append(tbl([
    ['URL Path', 'HTML File', 'useEffect (in-app nav)', 'Canonical'],
    ['/',             'index.html',       '— (static head)',    'https://ramkumarp.in/'],
    ['/about',        'about.html',       'AboutPage.jsx',      'https://ramkumarp.in/about'],
    ['/research',     'research.html',    'ResearchPage.jsx',   'https://ramkumarp.in/research'],
    ['/experience',   'experience.html',  'ExperiencePage.jsx', 'https://ramkumarp.in/experience'],
    ['/frameworks',   'frameworks.html',  'FrameworksPage.jsx', 'https://ramkumarp.in/frameworks'],
], [2.5*cm, 3.5*cm, 4*cm, 6.5*cm]))
gap()
h2('vite.config.js — Multi-entry build configuration')
code("""import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main:       resolve(__dirname, 'index.html'),
        about:      resolve(__dirname, 'about.html'),
        research:   resolve(__dirname, 'research.html'),
        experience: resolve(__dirname, 'experience.html'),
        frameworks: resolve(__dirname, 'frameworks.html'),
      },
    },
  },
});""")
gap()
h2('vercel.json — Route-specific rewrites')
code("""{
  "rewrites": [
    { "source": "/about",      "destination": "/about.html" },
    { "source": "/research",   "destination": "/research.html" },
    { "source": "/experience", "destination": "/experience.html" },
    { "source": "/frameworks", "destination": "/frameworks.html" },
    { "source": "/(.*)",       "destination": "/index.html" }
  ]
}""")

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 4 — SEO TITLES & META
# ═══════════════════════════════════════════════════════════════════════════
section('SEO Title Strategy', 4)
body('All titles follow the audit recommendation: "Ramkumar P" appears first on every page '
     'to maximise name disambiguation in search results. Each title is distinct and '
     'keyword-targeted to its specific content.')
gap(0.1)
story.append(tbl([
    ['Route', 'Title Tag', 'Primary Keyword'],
    ['/',           'Ramkumar P — AI Architect | Enterprise AI | Agentic AI',
                    'Ramkumar P AI Architect'],
    ['/about',      'Ramkumar P — About | AI Architect, Enterprise AI, Bangalore',
                    'Ramkumar P Bangalore'],
    ['/research',   'Ramkumar P — AI Research & Publications | ORCID Indexed',
                    'Ramkumar P research'],
    ['/experience', 'Ramkumar P — Professional Experience | 14+ Years Enterprise AI',
                    'Ramkumar P experience'],
    ['/frameworks', 'Ramkumar P — CTO360 Frameworks | 69 Enterprise AI Frameworks',
                    'Ramkumar P CTO360'],
], [2*cm, 9*cm, 5.5*cm]))

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 5 — STRUCTURED DATA
# ═══════════════════════════════════════════════════════════════════════════
story.append(PageBreak())
section('Structured Data — Schema.org Implementation', 5)
h2('index.html — consolidated @graph (homepage)')
story.append(tbl([
    ['Schema Type',    '@id / Location',              'Key Fields'],
    ['Person',         '/#person',
     'name, alternateName[5], jobTitle, worksFor, image[3 ImageObjects], address,'
     ' alumniOf[3], memberOf[3], knowsAbout[15], knowsLanguage, hasCredential[3],'
     ' identifier[ORCID+LinkedIn], sameAs[4]'],
    ['WebSite',        '/#website',                   'name, url, publisher via @id'],
    ['ProfilePage',    '/#profile',                   'mainEntity, image, isPartOf'],
    ['WebPage',        '/#webpage',                   'primaryImageOfPage (ImageObject 800x800), about, dateModified'],
    ['FAQPage',        '/ (homepage)',                '7 Q&As for AI engine structured content'],
    ['ScholarlyArticle','Zenodo record 19560631',     'Multi-modal GenAI React code generation'],
    ['ScholarlyArticle','Zenodo record 19560252',     'ECG deep learning classification'],
], [2.5*cm, 3.5*cm, 10.5*cm]))
gap()
h2('Sub-page schemas (in their own HTML files)')
story.append(tbl([
    ['File',               'Schema Type',    'Key Fields'],
    ['about.html',         'WebPage + Person (minimal)', 'canonical /about, primaryImageOfPage, about:#person'],
    ['research.html',      'WebPage + ScholarlyArticle x2', 'canonical /research, author:#person, Zenodo records'],
    ['experience.html',    'WebPage',        'canonical /experience, about:#person'],
    ['frameworks.html',    'CollectionPage', 'canonical /frameworks, author:#person, 69 frameworks'],
], [3*cm, 4.5*cm, 9*cm]))
gap()
h2('sameAs — verified identity profiles only')
story.append(tbl([
    ['Platform', 'URL', 'Note'],
    ['LinkedIn',  'https://www.linkedin.com/in/palaniram',       'www. prefix required for resolver'],
    ['GitHub',    'https://github.com/pganapathiramkumar-cell',  'Professional identity account'],
    ['ORCID',     'https://orcid.org/0009-0006-9439-5067',       'Academic identifier'],
    ['RamVector', 'https://www.ramvector.com',                    'AI platform'],
], [2.5*cm, 7.5*cm, 6.5*cm]))
note('Zenodo paper URLs removed from sameAs (papers belong in ScholarlyArticle author relationship). '
     'SearchAction removed (Google deprecated 2024). Twitter handles removed (unverified).')
gap()
h2('hasCredential (verified certifications only in schema)')
story.append(tbl([
    ['Credential', 'Issuer'],
    ['Microsoft Certified: Azure Solutions Architect Expert (AZ-305)', 'Microsoft'],
    ['Anthropic Certified — Claude AI', 'Anthropic'],
    ['Project Management Professional (PMP)', 'Project Management Institute'],
], [9.5*cm, 7*cm]))
note('Additional certifications in llms-full.txt should be verified before adding to schema.')

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 6 — GOOGLE IMAGES SEO
# ═══════════════════════════════════════════════════════════════════════════
section('Google Images SEO', 6)
story.append(tbl([
    ['Implementation', 'File', 'Detail'],
    ['<figure><figcaption> on hero portrait',
     'Hero.jsx',
     'Caption: "Ramkumar P — AI Architect and AI Researcher, Bangalore, India"'
     ' — visible below image, small text'],
    ['<figure><figcaption> on about avatar',
     'About.jsx',
     'Caption: "Ramkumar P, AI Architect, Bangalore" — visually hidden,'
     ' semantic context for crawlers'],
    ['Person schema image — ImageObject array',
     'index.html',
     '3 ImageObjects: 1x1 (800x800), 4x3 (800x600), og-image (1200x630),'
     ' each with width/height/caption'],
    ['primaryImageOfPage',
     'WebPage schema + about.html',
     'Points to ramkumar-p-profile-1x1.jpg (800x800)'],
    ['image sitemap',
     'image-sitemap.xml',
     '18 images on /, 2 on /about, 1 on /research — all files verified to exist'],
], [4.5*cm, 3.5*cm, 8.5*cm]))
gap()
h2('Image inventory — public/ directory')
story.append(tbl([
    ['Filename', 'Dimensions', 'Purpose'],
    ['ramkumar-p-profile-1x1.jpg',  '800x800',   'Primary portrait (studio)'],
    ['ramkumar-p-profile-1x1.webp', '800x800',   'WebP variant — ~51KB'],
    ['ramkumar-p-profile-4x3.jpg',  '800x600',   '4:3 crop for schema'],
    ['ramkumar-p-profile-4x3.webp', '800x600',   'WebP variant'],
    ['og-image.png',                '1200x630',  'OG social card (Python+Pillow)'],
    ['ramkumar-p-iim-lucknow-cto.jpg + .webp', '—', 'IIM Lucknow CTO Programme'],
    ['ramkumar-p-iim-lucknow-2.jpg + .webp',   '—', 'IIM Lucknow event'],
    ['ramkumar-p-iim-cto-group.jpg + .webp',   '—', 'IIM group photo'],
    ['ramkumar-p-iim-cto-group-2.jpg + .webp', '—', 'IIM group photo 2'],
    ['ramkumar-p-belfast-conference.jpg + .webp', '—', 'Belfast conference'],
    ['ramkumar-p-belfast-uk-2 through uk-11 (.jpg + .webp)', '—', '7 Belfast UK event photos'],
    ['ramkumar-p-pes-university.jpg + .webp',  '—', 'PES University'],
    ['ramkumar-p-amazon-bangalore.jpg + .webp','—', 'Amazon Bangalore'],
    ['ramkumar-p-sonata-software.jpg + .webp', '—', 'Sonata Software'],
], [7*cm, 2.5*cm, 7*cm]))

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 7 — OG IMAGE
# ═══════════════════════════════════════════════════════════════════════════
section('OG Image — Social Share Card', 7)
story.append(tbl([
    ['Property', 'Value'],
    ['File',          'public/og-image.png'],
    ['Dimensions',    '1200 x 630px (OG standard)'],
    ['Source photo',  'References/Photos/Confident Corporate Studio Portrait.png (1254x1254)'],
    ['Left panel',    'x=0-600: Navy #0B1F44, dot texture, 6px gold left bar'],
    ['Right panel',   'x=600-1200: Studio portrait (height=630, center-crop 600px wide)'],
    ['Gradient blend','110px wide at x=600 (Navy fades to portrait)'],
    ['Name text',     'Segoe UI Bold 76pt, white — "Ramkumar P"'],
    ['Credential lines','Segoe UI Bold 36pt, white — 3 lines: role, education, memberships'],
    ['URL text',      'Segoe UI Bold 18pt, gold #D4AF37 — "ramkumarp.in"'],
    ['File size',     '~460KB PNG'],
    ['Generator',     'References/generate_pdf.py (Python + Pillow)'],
], [4*cm, 12.5*cm]))

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 8 — ROBOTS.TXT
# ═══════════════════════════════════════════════════════════════════════════
section('robots.txt — AI Crawler Configuration', 8)
body('Key distinction: OAI-SearchBot (ChatGPT Search citations) ALLOWED. '
     'GPTBot (OpenAI model training) BLOCKED. These are two separate OpenAI crawlers '
     'with different purposes.')
gap(0.1)
story.append(tbl([
    ['User-agent',    'Directive', 'Purpose'],
    ['*',             'Allow: /',  'All crawlers — default allow'],
    ['Googlebot',     'Allow: /',  'Google Search & Images'],
    ['Bingbot',       'Allow: /',  'Bing Search & Copilot'],
    ['Applebot',      'Allow: /',  'Apple Search'],
    ['OAI-SearchBot', 'Allow: /',  'ChatGPT Search discovery — allowed'],
    ['GPTBot',        'Disallow: /','OpenAI model training — blocked'],
    ['PerplexityBot', 'Allow: /',  'Perplexity AI Search'],
    ['ClaudeBot',     'Allow: /',  'Claude AI Search'],
    ['anthropic-ai',  'Allow: /',  'Anthropic crawler'],
    ['CCBot',         'Allow: /',  'Common Crawl'],
    ['DeepSeekBot',   'Allow: /',  'DeepSeek AI'],
    ['MistralBot',    'Allow: /',  'Mistral AI'],
], [3.5*cm, 3.5*cm, 9.5*cm]))
note('Sitemap references: sitemap.xml and image-sitemap.xml both declared in robots.txt.')

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 9 — INDEXNOW
# ═══════════════════════════════════════════════════════════════════════════
section('IndexNow — Bing / Copilot Real-time URL Submission', 9)
story.append(tbl([
    ['Property', 'Value'],
    ['Key',           'd7f5312ff0734910a18948d0772c0596'],
    ['Key file',      'public/d7f5312ff0734910a18948d0772c0596.txt'],
    ['API endpoint',  'https://api.indexnow.org/indexnow (POST, JSON)'],
    ['Last response', '200 OK (25 Dec 2026)'],
    ['Bing activation','PENDING — Bing Webmaster Tools -> Settings -> IndexNow -> enter key'],
], [4*cm, 12.5*cm]))
gap()
h2('Submission script (Python)')
code("""import urllib.request, json
KEY = 'd7f5312ff0734910a18948d0772c0596'
payload = json.dumps({
    'host': 'ramkumarp.in', 'key': KEY,
    'keyLocation': f'https://ramkumarp.in/{KEY}.txt',
    'urlList': ['https://ramkumarp.in/', 'https://ramkumarp.in/about',
                'https://ramkumarp.in/research', 'https://ramkumarp.in/experience',
                'https://ramkumarp.in/frameworks']
}).encode('utf-8')
req = urllib.request.Request('https://api.indexnow.org/indexnow', data=payload,
      headers={'Content-Type': 'application/json'}, method='POST')
print(urllib.request.urlopen(req, timeout=15).status)  # 200 = success""")
note('Run after every significant content update. IndexNow notifies Bing in real time '
     'but does not guarantee crawling, indexing or ranking.')

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 10 — AI SEARCH FILES
# ═══════════════════════════════════════════════════════════════════════════
story.append(PageBreak())
section('AI Search — llms.txt & FAQPage Schema', 10)
h2('llms.txt (public/llms.txt)')
body('Short, factual identity reference for AI engines. Served at https://ramkumarp.in/llms.txt. '
     'Contains: name disambiguation (all variants → one person), role, expertise areas, '
     'education, research, memberships, project summaries, online presence.')
gap(0.1)
h2('llms-full.txt (public/llms-full.txt)')
body('Complete AI-readable professional profile. Same structure as llms.txt but includes '
     'full framework library (all 69 CTO360 frameworks with categories), certifications, '
     'detailed project descriptions, education table.')
note('Note: Certifications in llms-full.txt should be verified. Remove any that are not held.')
gap()
h2('FAQPage schema (index.html)')
body('7 Q&As embedded as structured data. Note: Google FAQ rich results were deprecated '
     'May 2026. Schema retained because AI search engines (Perplexity, ChatGPT Search, Gemini) '
     'still extract and use structured Q&A content for direct answers.')
story.append(tbl([
    ['Question', 'Answer summary'],
    ['Who is Ramkumar P?',
     'Full name, role at CSG, 14+ years experience, PhD researcher, AAAI/IEEE/ACM member'],
    ['What does Ramkumar P specialise in?',
     'Enterprise AI Architecture, Generative AI, Agentic AI, RAG, LLMs, AI governance'],
    ['Educational background?',
     'B.Tech IT (Anna), M.Tech DS&ML (PES), IIM Lucknow CTO Programme, PhD (AI) PES, DBA Walsh College'],
    ['Official website?',
     'https://ramkumarp.in — profile, research, experience, 69 enterprise frameworks'],
    ['Publications?',
     'Zenodo records 19560631, 19560252 — indexed on ORCID 0009-0006-9439-5067'],
    ['IEEE/ACM/AAAI member?',
     'Yes — professional member of all three organisations'],
    ['Contribution to Agentic AI?',
     'RamVector platform (Steer & Skill), LangGraph/AutoGen/CrewAI, TEDIF framework'],
], [5*cm, 11.5*cm]))

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 11 — SITEMAPS
# ═══════════════════════════════════════════════════════════════════════════
section('Sitemaps', 11)
h2('sitemap.xml — 5 URLs')
story.append(tbl([
    ['URL', 'Priority', 'lastmod', 'Images'],
    ['https://ramkumarp.in/',          '1.0', '2026-12-25', '5 images (portraits + OG + IIM)'],
    ['https://ramkumarp.in/about',     '0.9', '2026-12-25', '—'],
    ['https://ramkumarp.in/research',  '0.9', '2026-12-25', '—'],
    ['https://ramkumarp.in/experience','0.8', '2026-12-25', '—'],
    ['https://ramkumarp.in/frameworks','0.8', '2026-12-25', '—'],
], [6.5*cm, 1.5*cm, 2.5*cm, 6*cm]))
gap()
h2('image-sitemap.xml — distributed across pages')
story.append(tbl([
    ['Page URL', 'Images listed'],
    ['https://ramkumarp.in/',
     '18: profile-1x1, profile-4x3, og-image, iim-lucknow-cto, iim-lucknow-2,'
     ' iim-cto-group, iim-cto-group-2, belfast-conference, belfast-uk-2 through uk-11,'
     ' pes-university, amazon-bangalore, sonata-software'],
    ['https://ramkumarp.in/about',    'profile-1x1, profile-4x3'],
    ['https://ramkumarp.in/research', 'profile-1x1'],
], [4.5*cm, 12*cm]))
note('All listed image files verified to exist in public/ directory. '
     'No deprecated title/caption fields — URL-only format per current Google spec.')

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 12 — GTM & VERIFICATION
# ═══════════════════════════════════════════════════════════════════════════
section('Google Tag Manager & Verification', 12)
story.append(tbl([
    ['Tool / Platform', 'Status', 'Detail'],
    ['Google Tag Manager',       'Live',    'GTM-T28PM32L — script after <head>, noscript after <body>'],
    ['GA4 property in GTM',      'PENDING', 'Set up GA4 tag inside GTM container'],
    ['Google Search Console',    'Verified','HTML file + DNS TXT record in GoDaddy'],
    ['Bing Webmaster Tools',     'Verified',''],
    ['IndexNow (API)',           'Submitting','200 OK — awaiting Bing dashboard activation'],
    ['Google Rich Results Test', 'Use after schema changes', 'search.google.com/test/rich-results'],
    ['Schema.org Validator',     'Use to validate', 'validator.schema.org'],
    ['PageSpeed Insights',       'Monitor', 'pagespeed.web.dev'],
    ['opengraph.xyz',            'Use to preview OG card', '1200x630 social card preview'],
], [4.5*cm, 2.5*cm, 9.5*cm]))

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 13 — BRAND & FONTS
# ═══════════════════════════════════════════════════════════════════════════
section('Brand Colours & Typography', 13)
story.append(tbl([
    ['CSS Variable', 'Hex',      'RGB',           'Usage'],
    ['--navy',       '#0B1F44',  'rgb(11,31,68)',  'Primary BG, navbar, OG image left panel'],
    ['--gold',       '#D4AF37',  'rgb(212,175,55)','Accents, highlights, OG text, progress'],
    ['--bg-base',    '#F5F7FA',  'rgb(245,247,250)','Page background'],
], [3*cm, 2.5*cm, 3.5*cm, 7.5*cm]))
gap()
story.append(tbl([
    ['Font family',       'Weights loaded',              'Primary use'],
    ['Montserrat',        '600, 700, 800, 900',          'Headings, section labels, navbar'],
    ['Playfair Display',  '700, 800, 700i, 800i, 900i',  'Hero name, decorative headings'],
    ['Inter',             '300–900',                     'Body text, UI elements, tables'],
], [3.5*cm, 5*cm, 8*cm]))

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 14 — SEO AUDIT SCORE HISTORY
# ═══════════════════════════════════════════════════════════════════════════
story.append(PageBreak())
section('SEO Audit Score History', 14)
body('Scores from independent third-party audits (not Google Search Console data). '
     'Scores represent implementation quality assessment, not measured search rankings.')
gap(0.1)
story.append(tbl([
    ['Dimension',                  'Audit 1\n(pre-fixes)', 'Audit 2\n(post-route fix)', 'Current\n(Dec 25)'],
    ['Technical SEO',              '70',  '80',  '82'],
    ['Route-level SEO',            '40',  '82',  '85'],
    ['Entity schema',              '80',  '85',  '87'],
    ['Google Images',              '65',  '75',  '78'],
    ['AI-readable content',        '82',  '84',  '85'],
    ['OpenAI crawler readiness',   '90',  '90',  '90'],
    ['Bing / Copilot',             '75',  '78',  '80'],
    ['External authority',         '50',  '52',  '54'],
    ['Content accuracy assurance', '55',  '65',  '70'],
    ['Overall',                    '68',  '80',  '82'],
], [5*cm, 3*cm, 3*cm, 3*cm]))
note('Target: 85+. Remaining gap is external authority (Google Scholar, published articles, '
     'LinkedIn optimisation) — these cannot be delivered as code changes.')

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 15 — IMPLEMENTATION CHANGELOG
# ═══════════════════════════════════════════════════════════════════════════
section('Implementation Changelog (Dec 2026)', 15)
story.append(tbl([
    ['Change', 'Files', 'Status'],
    ['Separate HTML file per route (P0 route-level SEO)',
     'about/research/experience/frameworks.html, vite.config.js, vercel.json', 'Done'],
    ['SEO titles — Ramkumar P first on all sub-pages',
     'All HTML files + page useEffect components', 'Done'],
    ['FrameworksPage SEO useEffect + footer typo fix',
     'FrameworksPage.jsx', 'Done'],
    ['figure/figcaption on Hero portrait (visible caption)',
     'Hero.jsx, Hero.module.css', 'Done'],
    ['figure/figcaption on About avatar (visually hidden)',
     'About.jsx, About.module.css', 'Done'],
    ['Person schema image → ImageObject array with captions',
     'index.html', 'Done'],
    ['FAQPage schema (7 Q&As for AI engines)',
     'index.html', 'Done'],
    ['hasCredential, identifier, knowsLanguage added to Person',
     'index.html', 'Done'],
    ['sameAs: Zenodo removed, LinkedIn fixed to www.',
     'index.html', 'Done'],
    ['SearchAction removed (Google deprecated 2024)',
     'index.html', 'Done'],
    ['twitter:site/creator placeholder removed',
     'index.html', 'Done'],
    ['Sub-page WebPage schemas in own HTML files',
     'about/research/experience/frameworks.html', 'Done'],
    ['Preload: hero-profile.png → ramkumar-p-profile-4x3.jpg',
     'index.html', 'Done'],
    ['image-sitemap: 5 missing Belfast photos added, /about + /research entries',
     'image-sitemap.xml', 'Done'],
    ['README.md with full identity context (GitHub/Google backlink)',
     'README.md', 'Done'],
    ['Peer-reviewed language removed from Research meta',
     'ResearchPage.jsx, research.html', 'Done'],
    ['R. P. Ganapathi removed from name variants',
     'llms-full.txt', 'Done'],
    ['Activate IndexNow in Bing Webmaster Tools',
     'User action required', 'PENDING'],
    ['Google Scholar profile + sameAs URL',
     'User action required', 'PENDING'],
    ['X/Twitter handle verified + restore twitter:creator',
     'index.html (after verification)', 'PENDING'],
    ['GA4 property in GTM-T28PM32L',
     'User action in GTM UI', 'PENDING'],
    ['ACM DL + IEEE Xplore profile URLs in sameAs',
     'index.html (after verification)', 'PENDING'],
    ['ramvector.com backlink to ramkumarp.in',
     'ramvector.com codebase', 'PENDING'],
    ['External article (Medium/Dev.to/LinkedIn) for name authority',
     'External platform', 'PENDING'],
], [5.5*cm, 5*cm, 2.5*cm]))

# ═══════════════════════════════════════════════════════════════════════════
# SECTION 16 — PENDING USER ACTIONS
# ═══════════════════════════════════════════════════════════════════════════
section('Pending User Actions (Cannot Be Done in Code)', 16)
body('The following items require direct access to external platforms or account credentials. '
     'They are the highest-impact remaining items for search authority.')
gap(0.1)
story.append(tbl([
    ['Action', 'Platform', 'Impact', 'Priority'],
    ['Bing IndexNow activation',
     'Bing Webmaster Tools -> Settings -> IndexNow -> key d7f5312ff0734910a18948d0772c0596',
     'Bing/Copilot trust submissions', 'P0'],
    ['Google Scholar profile',
     'scholar.google.com -> create profile',
     'Academic entity signal, Knowledge Graph', 'P1'],
    ['Verify X/Twitter handle',
     'Confirm handle, then add twitter:site/creator to index.html',
     'X/Twitter card enrichment', 'P1'],
    ['GA4 tag in GTM',
     'GTM-T28PM32L -> new tag -> GA4 configuration',
     'Traffic measurement', 'P1'],
    ['LinkedIn optimisation',
     'Title = "AI Architect", URL = /palaniram, website = ramkumarp.in',
     '#1 sameAs signal for entity resolver', 'P1'],
    ['Certifications audit',
     'Verify CSM, Google Cloud Prof DE, CKAD in llms-full.txt against certificates held',
     'Accuracy / trust', 'P1'],
    ['ACM DL + IEEE Xplore URLs',
     'Verify exact profile URLs -> add to sameAs in index.html',
     'Professional membership signal', 'P2'],
    ['ramvector.com backlink',
     'Add footer/about link: "Built by Ramkumar P (ramkumarp.in)"',
     'Cross-domain entity signal', 'P2'],
    ['One external article',
     'Medium/Dev.to/LinkedIn — "Agentic AI Architecture" with Ramkumar P byline + ramkumarp.in link',
     'External citation for name disambiguation', 'P2'],
    ['Submit updated sitemaps',
     'Google Search Console -> Sitemaps -> resubmit after Dec 2026 changes',
     'Crawl freshness', 'P2'],
], [3.5*cm, 5.5*cm, 3.5*cm, 1.5*cm]))

# BUILD
doc.build(story)
size = os.path.getsize(OUT) // 1024
print(f'PDF generated: {size}KB -> {OUT}')
