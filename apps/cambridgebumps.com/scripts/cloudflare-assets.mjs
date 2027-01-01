// For a build served by a Cloudflare Worker's static assets (`wrangler.jsonc`),
// writes into `dist/` what the Vercel adapter puts in
// `.vercel/output/config.json` for a Vercel build: the redirects, as
// `_redirects`, and the response headers, as `_headers`. Cloudflare reads both
// files at deploy time, and `.assetsignore` keeps them from being uploaded as
// pages.
//
// Redirects always win over a matching asset, and Cloudflare allows 2,000
// static ones; the expanded list is about 70.

import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const headers = `# Astro's hashed build assets never change.
/_astro/*
  Cache-Control: public, max-age=31536000, immutable

# The results JSON the charts fetch changes only when the site is rebuilt.
/data/results/*
  Cache-Control: public, max-age=600, stale-while-revalidate=604800
`;

/**
 * @param {Record<string, { status: number, destination: string }>} redirects
 *   Astro's `redirects`, from `buildAstroRedirects`.
 * @returns {import("astro").AstroIntegration}
 */
export function cloudflareAssets(redirects) {
  return {
    name: "cloudflare-assets",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const lines = Object.entries(redirects).map(
          ([source, { status, destination }]) =>
            `${source} ${destination} ${status}`,
        );

        writeFileSync(join(out, "_redirects"), `${lines.join("\n")}\n`);
        writeFileSync(join(out, "_headers"), headers);
        writeFileSync(join(out, ".assetsignore"), "_redirects\n_headers\n");
        logger.info(`Wrote _redirects (${lines.length}) and _headers`);
      },
    },
  };
}
