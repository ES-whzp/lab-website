# Wang Lab — Academic Homepage & Lab Website

A pure-static English academic website for **Wang Lab** (China Pharmaceutical University), built with **Astro + TypeScript + Markdown** and hosted on GitHub Pages (`https://wangzhp.com`). No backend server, database, or paid APIs; zero runtime dependencies beyond Astro and type-checking tools (with privacy-friendly Umami Cloud analytics loaded only in production builds).

---

## Directory Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages build & deployment workflow
├── materials/                     # Local source materials (not published to the site)
├── public/                        # Static assets (WebP images, paper PDFs, favicon, etc.)
│   ├── favicon.svg
│   ├── images/
│   │   ├── profile/               # Hero artwork (TheEternalGame.webp), PI portrait (pi-2.webp), CPU emblem (cpu-emblem.webp)
│   │   └── research/              # Research direction ink-wash schematics (direction-1/2/3.webp)
│   └── papers/                    # Paper PDFs (optional; add only when copyright permits)
├── scripts/
│   └── check-links.mjs            # Post-build internal link, asset path, and anchor checker
├── src/
│   ├── config/site.ts             # Site-level technical config (selfNames bolding, theme color #063190)
│   ├── content.config.ts          # Zod schemas for Markdown Content Collections
│   ├── content/                   # [Routine updates here] All site content in Markdown
│   │   ├── profile/en.md          # PI/lab profile, homepage Research Vision, Education & Appointments
│   │   ├── settings/contact.md    # Contact page intro, email, mailing address, and academic profile URLs
│   │   ├── research/              # _intro.md (section intro) + en/ (3 research directions)
│   │   ├── publications/          # _intro.md (section intro) + one .md file per publication
│   │   ├── team/                  # _intro.md (section intro) + _template.md + one .md file per member
│   │   ├── news/                  # _intro.md (section intro) + _template.md + en/ (news articles)
│   │   └── join/en.md             # Open positions, application details (apply), and Requirements
│   ├── i18n/                      # Fixed UI strings (ui.ts) and path helpers (utils.ts)
│   ├── layouts/BaseLayout.astro   # Base layout (SEO meta, strict production CSP, JSON-LD, Umami Cloud)
│   ├── components/                # Shared components (Liquid Glass Header, Footer, PublicationItem, NewsList, etc.)
│   ├── pages/                     # Page routes, sitemap.xml.ts, robots.txt.ts
│   └── styles/global.css          # Global stylesheet (white surface, CPU blue #063190, Liquid Glass nav/buttons)
├── astro.config.mjs               # Astro configuration
├── package.json
└── AGENTS.md                      # Maintenance and AI collaboration guidelines
```

---

## Routine Content Updates (No Template Edits Needed)

### 1. Edit Section Intros

- **Research**: edit `intro` in `src/content/research/_intro.md`
- **Publications**: edit `intro` in `src/content/publications/_intro.md` (leave empty `""` to omit the subtitle)
- **Team**: edit `intro` in `src/content/team/_intro.md`
- **News**: edit `intro` in `src/content/news/_intro.md`
- **Join Us** (also synced to the homepage bottom CTA banner): edit `summary` in `src/content/join/en.md`
- **Contact**: edit `intro` in `src/content/settings/contact.md`

### 2. Add a Publication

Create a new `.md` file in `src/content/publications/` (e.g., `2027-nature-xxx.md`):

```markdown
---
title: "Paper title with *italic species name*"
authors: "Zhipeng Wang*, Coauthor A#, Coauthor B#"
year: 2027
date: 2027-03-15
venue: "Nature"
volume: "600"
issue: "1"
pages: "100-110"
doi: "10.1038/xxxxxx"
type: journal                  # journal / chapter / preprint / conference / patent
featured: true                 # Set true to list in Selected Publications
contributions: [corresponding] # Optional: first / co-first / corresponding / co-corresponding
pdf: ""                        # e.g., /papers/2027-xxx.pdf or an external URL
code: ""                       # GitHub repository URL
figure: ""                     # e.g., /images/publications/2027-xxx.webp
summary_en: ""                 # Optional one-sentence summary
---
```

> Tip: Trailing `#` (co-first author) and `*` (corresponding author) markers on author names render automatically as superscripts, and names matching `selfNames` in `src/config/site.ts` are bolded automatically.

### 3. Add a Team Member

Copy `src/content/team/_template.md`, remove the leading underscore from the filename (e.g., `2027-san-zhang.md`), and fill in the English name, `role` (`pi` / `postdoc` / `phd` / `master` / `undergrad` / `staff` / `alumni`), title, research interests, and photo path.

- **Empty role groups hidden automatically**: roles with zero members (such as `Postdoctoral Fellows` or `Alumni`) are omitted from the Team page until at least one member with that role is added.
- **Alumni**: set `role: alumni` and fill in `graduated` and `destination_en`.

### 4. Add a News Item

Copy `src/content/news/_template.md` into `src/content/news/en/` and rename it (e.g., `2027-05-grant.md`). Set `draft: true` to keep an entry unpublished while editing.

### 5. Optimize Images

For fast loading domestically and internationally, convert new display images to compressed **WebP** (~1200px wide for hero and research schematics, ~480×640px `3:4` portraits for members, and compressed WebP for emblems) before placing them in `public/images/profile/` or `public/images/research/`.

---

## Local Development & Preview

Requires **Node.js >= 22.12.0** (Node 22 LTS or Node 24 LTS recommended).

```bash
# 1. Install dependencies (after cloning or pulling changes)
npm install

# 2. Start local dev server (HMR enabled; bound to 127.0.0.1 only)
npm run dev
# Visit http://127.0.0.1:4321

# 3. Run full verification (TypeScript & schema check + static build + internal link check)
npm run verify

# 4. Preview the production build locally
npm run preview
# Visit http://127.0.0.1:4321
```

---

## Deployment (GitHub Pages)

Automated deployment is configured in `.github/workflows/deploy.yml`. Do **not** push to the public repository without explicit confirmation. When ready to publish:

```bash
git add -A
git commit -m "Update website content"
git push
```

Pushing to `main` triggers GitHub Actions to run `npm run check`, `npm run build`, and `npm run check:links`, then deploys the static output to `https://wangzhp.com/`.
