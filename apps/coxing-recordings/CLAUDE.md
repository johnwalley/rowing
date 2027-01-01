# CLAUDE.md

## Project Overview

A website showcasing coxswain recordings from rowing competitions. Built with Astro, React, and Tailwind CSS. Live at www.coxing.co.uk.

## Commands

Run these from this folder, or from the repo root with `pnpm --filter coxing-recordings <script>`.

```bash
pnpm dev          # Start dev server at localhost:4321
pnpm build        # Build production site to ./dist/
pnpm preview      # Preview production build locally
pnpm typecheck    # Type-check (astro check: .astro, .ts and .tsx)
pnpm test         # Video structured data regression tests
```

## Architecture

**Content Collections**: Recordings are stored as JSON files in `src/content/recordings/`. `src/content.config.ts` loads them with a `glob` loader and validates them with the Zod schema in `src/recording.ts`. Each record includes the race year, coxswain, video ID, non-empty description, actual video publication timestamp, and creator/publisher metadata.

**Page Flow**: `src/pages/index.astro` fetches all recordings via `getCollection('recordings')` and passes them to the `Recordings.tsx` React component with `client:load` hydration. It emits static JSON-LD using `src/video-structured-data.ts` independently of the React grid.

**Recordings Component**: The main interactive component at `src/components/Recordings.tsx` implements search filtering. It renders all recordings but uses CSS to hide non-matching ones (rather than removing from DOM), so a playing video doesn't reload when the search changes. Each card shows the video's thumbnail from `i.ytimg.com` and swaps in the YouTube player (`youtube-nocookie.com`, autoplaying) only when the thumbnail is clicked, so the page loads no YouTube player until a video is played.

## Deploying

The site is a fully static build, served by a Cloudflare Worker with static assets and no server code, so it needs no Astro adapter. `wrangler.jsonc` names the Worker and points it at `dist/`. `public/_headers` has browsers cache `/_astro/*` for a year. Workers Builds uses these commands, set in the Cloudflare dashboard. The `--filter` makes them work from the repo root as well as from this folder; a plain `pnpm build` at the root builds every package.

- Build: `pnpm --filter coxing-recordings build`
- Deploy, on a merge to `main`: `pnpm --filter coxing-recordings exec wrangler deploy`
- Preview, on any other branch: `pnpm --filter coxing-recordings exec wrangler versions upload`

To check the config without deploying, run `pnpm build && pnpm exec wrangler deploy --dry-run`.

## Adding New Recordings

Create a JSON file in `src/content/recordings/` following the schema. Use the original YouTube watch page to verify the specific video, its first publication timestamp (ISO 8601 with a timezone), and the publishing channel name and URL. Use the stable channel ID URL. The race year is only for display and sorting; it is not the upload date. The coxswain may differ from the video publisher. Write a concise, accurate description if the source does not provide one. Do not guess missing metadata or duplicate an existing video ID.

For example, the US men's eight recording:

```json
{
  "id": "i-micd-up-the-us-mens-8-cox-at-henley",
  "name": "I Micd Up the US Men's 8+ Cox at Henley",
  "year": "2022",
  "description": "Coxswain recording of the US men's eight at Henley.",
  "cox": "Colette Lucas-Conwell",
  "videoId": "BOxYoHi0ugA",
  "uploadDate": "2022-07-05T13:06:00-07:00",
  "creator": {
    "type": "Person",
    "name": "Eamon Glavin",
    "url": "https://www.youtube.com/channel/UCNNHJHtHQAhFxWB9LqybD_g"
  }
}
```
