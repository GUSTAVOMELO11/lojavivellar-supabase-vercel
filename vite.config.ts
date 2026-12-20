// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv, type ConfigEnv } from 'vite';
import { resolveSupabaseEnvironment } from './src/lib/supabase-env.server';

export default (env: ConfigEnv) => {
  const { browserUrl, browserKey } = resolveSupabaseEnvironment({ ...loadEnv(env.mode, process.cwd(), ''), ...process.env });
  return defineConfig({
    nitro: { preset: "vercel" },
    vite: {
      // Keep small modules used together in the same request. Only group client
      // code, never hoist lazy admin, checkout or individual landing dependencies.
      environments: {
        client: {
          build: {
            rolldownOptions: {
              output: {
                codeSplitting: {
                  includeDependenciesRecursively: false,
                  groups: [
                    { name: "framework", test: /node_modules\/(?:react|react-dom|scheduler|use-sync-external-store|@tanstack\/(?:react-router|react-store|react-query|query-core|router-core|start-client-core|store))\//, minShareCount: 2 },
                    { name: "common-icons", test: /node_modules\/lucide-react\/dist\/esm\//, minShareCount: 3 },
                    { name: "storefront-media", test: /src\/lib\/(?:media-url|catalog-photos|storefront-image-variants|storefront-urls|product-gallery|vivellar-(?:petit-images|editorial-matches|grinder-landing|grinder-gallery|juta-gallery|processor|sewing-gallery)|retry-fetch|public-collection)\.ts$/ },
                    { name: "purchase-settings", test: /src\/lib\/(?:product-variants-look|sticky-purchase|checkout-store|cart-items|format|cart-drawer|shipping|store-discounts|payment-methods|product-types|product-purchase|store-wine-palette)\.ts$/ },
                    { name: "store-sections", test: /src\/lib\/(?:icon-benefits|store-pages|testimonials|videos-title|side-cart|product-reviews|product-catalog|social-brand-icons|store-footer|home-sections|service-locator|collection-icons)\.tsx?$/ },
                  ],
                },
              },
            },
          },
        },
      },
      // An old rendered page must never survive a deployment with new asset URLs.
      define: {
        __STOREFRONT_CACHE_BUILD__: JSON.stringify(new Date().toISOString()),
        ...(browserUrl ? { 'import.meta.env.VITE_SUPABASE_URL': JSON.stringify(browserUrl) } : {}),
        ...(browserKey ? { 'import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY': JSON.stringify(browserKey) } : {}),
      },
    },
    tanstackStart: {
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
      // nitro/vite builds from this
      server: { entry: "server" },
    },
  })(env);
};
