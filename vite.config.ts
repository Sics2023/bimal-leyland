// @lovable.dev/vite-tanstack-config already includes tanstackStart, viteReact, tailwindcss, tsConfigPaths,
// cloudflare (build-only), the @ path alias and React/TanStack dedupe -- do NOT add them again here.
// Same build setup as the Bimal Auto Agency (Maruti) site, so the same hosting pipeline works.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: {
    preset: "node-server",
  },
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
