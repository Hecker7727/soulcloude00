# SoulCloude Unified Site (M1 in progress)

This project consolidates three open-source websites into one unified SoulCloude site:

- game-website → base style, sections, and GSAP animations
- v43-tier3-team-29 → 3D “Team & Tech” tour
- Scroll-It → scroll-based journey narrative

See:
- UNIFIED_WEBSITE_PLAN.md — overall site plan
- INTEGRATION_MAP.md — concrete mapping to use 100% of all three projects

## Milestones
- M1 (current): Rebrand game-website into unified site scaffolding (Nav, Hero, About, Features, Story, Contact, Footer) with routing skeleton.
- M2: Integrate Scroll-It as Home section and /demos/scroll-journey route.
- M3: Integrate v43-tier3-team-29 as /team 3D tour (lazy-loaded).
- M4: Content polish (copy), SEO, analytics.
- M5: QA & Launch.

## Scripts
- npm run dev — local dev
- npm run build — production build
- npm run preview — preview build

## Deployment

Two options:

1) Cloudflare Workers + [assets] (configured)
- Requires Wrangler 4.33+
- From this folder:
  - npm install
  - wrangler deploy
- Wrangler will build (via [build] command) and upload ./dist as assets. The Worker in workers-site/index.js serves them with SPA fallback.

2) Cloudflare Pages (simplest for static sites)
- npm install && npm run build
- wrangler pages deploy dist --project-name unified-site

If deploy fails, try:
- Set WRANGLER_LOG=debug and rerun to see detailed output
- wrangler whoami to verify auth
- wrangler version to confirm >= 4.33

## Notes
- Demos are lazy-loaded to keep core pages fast.
- Keep attributions for any reused assets (see Credits section when added).
