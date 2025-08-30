# Deploy via Cloudflare Pages (Git)

## Repo structure
- Monorepo root (this directory) contains multiple projects.
- The Pages site lives at `soulcloude-website/unified-site`.

## Cloudflare Pages (Git-connected) settings
- Root directory (project path): `soulcloude-website/unified-site`
- Build command: `npm ci --legacy-peer-deps && npm run build`
- Output directory: `dist`
- Environment variables:
  - `NODE_VERSION=20`
  - `NPM_FLAGS=--legacy-peer-deps`

## SPA routing
- `public/_redirects` contains `/* /index.html 200` so client-side routes work.

## Optional: caching headers
Add `public/_headers` with:
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: no-cache
```

## LFS note
Large binaries (videos, models) are tracked via Git LFS. Install LFS:
- `git lfs install`
- On first clone, run `git lfs pull` after `git clone`.
