// @lovable.dev/vite-tanstack-config already includes tanstackStart, viteReact, tailwindcss, tsConfigPaths,
// cloudflare (build-only), the @ path alias and React/TanStack dedupe -- do NOT add them again here.
// Same build setup as the Bimal Auto Agency (Maruti) site, so the same hosting pipeline works.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Declared on its own so TypeScript accepts Nitro options the shared config's type doesn't list
// (compressPublicAssets, routeRules) -- Nitro itself supports them and they are applied at build time.
const nitro = {
  preset: "node-server",
  // Page speed: ship .gz/.br copies of JS, CSS, fonts and SVG so the server sends them compressed.
  compressPublicAssets: { gzip: true, brotli: true },
  // Browser caching. /assets files have a content hash in their name, so they can be cached for a year.
  // /img photos are named from their source URL: cache for a week (re-checked after that).
  routeRules: {
    "/assets/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
    "/img/**": {
      headers: { "cache-control": "public, max-age=604800, stale-while-revalidate=86400" },
    },
    "/brand/**": { headers: { "cache-control": "public, max-age=604800" } },
  },
};

export default defineConfig({
  nitro,
  vite: {
    build: {
      rollupOptions: {
        output: {
          // Merge tiny chunks (mostly one file per icon) into neighbours: fewer requests on mobile.
          experimentalMinChunkSize: 20000,
        },
      },
    },
  },
});
