// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";

import { cloudflareAssets } from "./scripts/cloudflare-assets.mjs";
import { buildAstroRedirects } from "./scripts/redirects.mjs";
import { loadSiteEnv } from "./scripts/site-env.mjs";

// Which site are we building? `cambridge` (default) or `oxford`. The choice
// selects the matching `.env.<site>` file.
const fileEnv = loadSiteEnv(process.cwd());

// A value set in the real environment (e.g. a Vercel project variable) always
// beats the checked-in file. Within each source the Astro-style `PUBLIC_` name
// wins, but the Next.js-era names are still read so an existing deployment
// keeps working untouched.
/** @param {...string} names */
const pick = (...names) =>
  names.map((name) => process.env[name]).find(Boolean) ??
  names.map((name) => fileEnv[name]).find(Boolean);

const TITLE = pick("PUBLIC_TITLE", "NEXT_PUBLIC_TITLE") ?? "Cambridge";
const BASE_URL =
  pick("PUBLIC_BASE_URL", "BASE_URL") ?? "https://www.cambridgebumps.com";
const GOOGLE_ANALYTICS_TAG =
  pick("PUBLIC_GOOGLE_ANALYTICS_TAG", "NEXT_PUBLIC_GOOGLE_ANALYTICS_TAG") ?? "";

// Defined once in `scripts/redirects.mjs`.
const redirects = buildAstroRedirects({ title: TITLE });

// Vercel sets VERCEL=1 when it builds. Any other build (Cloudflare's, or a
// local one) is for a Cloudflare Worker's static assets: see `wrangler.jsonc`.
const onVercel = Boolean(process.env.VERCEL);

// https://astro.build/config
export default defineConfig({
  site: BASE_URL,
  output: "static",
  // On Vercel, the adapter writes `.vercel/output/config.json`, turning
  // `redirects` below into real HTTP redirects computed at build time, so the
  // latest-year defaults can never go stale. Response headers it doesn't cover
  // live in `vercel.json`, which Vercel merges into the adapter's routes.
  // Elsewhere, `cloudflareAssets` writes the same redirects and headers as
  // Cloudflare's `_redirects` and `_headers`. Either way pages are built as
  // `charts/mays/men/2025/index.html` and served at the extensionless URL.
  adapter: onVercel ? vercel() : undefined,
  // Also served by `astro dev`.
  redirects,
  // The redirects are real HTTP redirects on both hosts, so Astro needn't
  // write an HTML page for each.
  build: { format: "directory", redirects: false },
  // `BaseLayout.astro` swaps pages in place with `<ClientRouter />`; prefetching
  // on hover means the swap usually has the next page already in cache. The
  // hover strategy is debounced and deduplicated, so sweeping the pointer along
  // the year strip only fetches the year the visitor settles on.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [
    react(),
    mdx(),
    ...(onVercel ? [] : [cloudflareAssets(redirects)]),
  ],
  vite: {
    plugins: [tailwindcss()],
    // The workspace catalog already gives every package one React; this
    // keeps a second copy out of the bundle if that ever slips.
    resolve: { dedupe: ["react", "react-dom"] },
    define: {
      "import.meta.env.PUBLIC_TITLE": JSON.stringify(TITLE),
      "import.meta.env.PUBLIC_BASE_URL": JSON.stringify(BASE_URL),
      "import.meta.env.PUBLIC_GOOGLE_ANALYTICS_TAG":
        JSON.stringify(GOOGLE_ANALYTICS_TAG),
    },
  },
});
