# OpsCrew AI DevOps Hub (`opscrew-hub.github.io`)

High-converting, SEO-engineered Astro static site for the **OpsCrew** GitHub organization (`opscrew-hub.github.io`), focused on organic search authority for **AI DevOps**, dedicated technical topic hubs, and production architecture case studies.

## Local Development

```bash
pnpm install
pnpm dev       # Start local dev server
pnpm build     # Type-check + build static site & sitemap into dist/
pnpm preview   # Preview production build locally
```

## Site Architecture

- `/` — Flagship **AI DevOps** pillar landing page with dual conversion funnel (Hosted Dashboard Free Signup + Pricing + one-click CLI copy), 6-step pipeline overview, interactive ROI/Cloud Savings calculator, comparison matrix, and `FAQPage` structured data.
- `/hubs/` & `/hubs/[slug]/` — 6 dedicated SEO topic hubs powered by Astro Content Collections (`src/content/hubs/*.md`) with `TechArticle`, `BreadcrumbList`, and `FAQPage` JSON-LD schemas.
- `/case-studies/` & `/case-studies/[slug]/` — 4 architecture case studies (`src/content/case-studies/*.md`) with quantitative before/after tables, stack badges, and reproducible CLI snippets.
- `/sitemap-index.xml` & `/robots.txt` — Automatically generated at build time.

## Deploying to GitHub Pages

1. Create the public repository **`opscrew-hub/opscrew-hub.github.io`** (or attach a custom domain by updating `site` in `astro.config.mjs` and adding `public/CNAME`).
2. Push this directory to the `main` branch.
3. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
4. `.github/workflows/deploy.yml` builds and publishes the site automatically on every push to `main`.
