# Hosting notes: page speed

The app already does the heavy lifting:

- **Photos** are served as small WebP copies from `/img/` (800 px and 1600 px) instead of the original
  Ashok Leyland JPEGs. Regenerate with `npm run images` (runs automatically in `npm run data:refresh`).
- **JS, CSS and fonts** are pre-compressed at build time (`.br` and `.gz` next to each file in
  `.output/public/assets/`). The Node server sends the compressed copy automatically.
- **Cache headers** are set by the app (see `vite.config.ts` → `routeRules`):
  - `/assets/*`: `public, max-age=31536000, immutable` (file names contain a content hash)
  - `/img/*`: `public, max-age=604800, stale-while-revalidate=86400`
  - `/brand/*`: `public, max-age=604800`
- **Fonts** are self-hosted (no Google Fonts request).

## One thing the server in front must do: compress the HTML pages

The Node server does not compress the HTML it renders (a page is ~175 KB raw, ~23 KB gzipped). If nginx sits in
front of the app, turn on gzip for proxied responses:

```nginx
gzip on;
gzip_proxied any;
gzip_comp_level 5;
gzip_min_length 1024;
gzip_types text/html text/plain text/css application/javascript application/json image/svg+xml;
```

Keep any existing `Cache-Control` headers the app sends (don't override them for `/assets/` or `/img/`).

Also recommended: serve over HTTP/2 (`listen 443 ssl http2;`) and redirect `www` ↔ non-`www` to one canonical host.
