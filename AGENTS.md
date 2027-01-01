# AGENTS.md

A pnpm workspace for rowing: two published React libraries for bumps charts, the bumps results data pipeline and a local editor for it, the bumps site behind cambridgebumps.com and oxfordbumps.com, the coxing site behind coxing.co.uk, and the SVG blades site.

| Package                        | What it is                                                                                         |                  |
| ------------------------------ | -------------------------------------------------------------------------------------------------- | ---------------- |
| `packages/react-rowing-blades` | SVG blades for each club                                                                           | published to npm |
| `packages/react-bumps-chart`   | The bumps chart (SVG and PDF); uses blades                                                         | published to npm |
| `packages/bumps-results-tools` | TG-format results, and the code that processes them and works out the statistics                   | private          |
| `apps/cambridgebumps.com`      | The bumps site (Astro); one codebase, two Vercel projects (Cambridge and Oxford)                   | private          |
| `apps/results-editor`          | A local Vite app for editing TG files beside a live chart. Not deployed                            | private          |
| `apps/coxing-recordings`       | The coxing site (Astro): a searchable list of coxswain recordings. Uses none of the other packages | private          |
| `apps/svg-rowing-blades`       | The SVG blades site (Astro): every blade, to search and download as an SVG                         | private          |

Read the `AGENTS.md` in the package you're changing: every package has one. Results terms (Set, Event, Crew, Headship) are defined in `packages/bumps-results-tools/GLOSSARY.md`.

## Agents

This file and each package's `AGENTS.md` are for Claude Code and Codex alike. Codex reads `AGENTS.md`; Claude Code reads `CLAUDE.md`, and each `CLAUDE.md` holds only `@AGENTS.md`, which imports it. Edit `AGENTS.md`, and give a new package both files. Keep the text free of either tool's names for its features.

- **Skills** live in `.claude/skills/<name>/SKILL.md`, where Claude Code finds them. Codex finds them through `.agents/skills/<name>`, a symlink to each (`ln -s ../../.claude/skills/<name> .agents/skills/<name>`); a new skill needs its link.
- **Formatting on edit**: `.claude/hooks/format.sh` runs Prettier on each file an edit touches. `.claude/settings.json` runs it for Claude Code, and `.codex/hooks.json` for Codex, which runs a project's hooks only once the project is trusted and the hook reviewed (`/hooks`).
- **Command permissions** are only in `.claude/settings.json`; Codex uses its own approval and sandbox settings.

`pnpm check` fails when a `CLAUDE.md` or a skill's link is missing.

## How the packages connect

- The chart depends on blades, and the bumps site on both, through `workspace:^`. Their `exports` point at `dist/`, so the site sees a library change only after that library is rebuilt. `pnpm -r build` builds everything in dependency order. To work on the chart and the site together, run `pnpm --filter react-bumps-chart exec vite build --watch` beside the site's `dev` script.
- The bumps site builds its results data from the tools' TG files. It imports `bumps-results-tools/results` (every TG file, parsed and processed), `/stats`, `/club-history` and `/clubs` (the one list of clubs, used by the statistics and the club pages alike), which point at the tools' TypeScript source, so the tools need no build. A results fix is one PR to the TG files, and its preview shows the change on the site. On every push to `main` that changes `packages/bumps-results-tools/**`, the Sync downstream workflow opens a PR in `johnwalley/bumps-results` with the TG and AD files.
- The results editor depends on the tools and the chart the same way: the tools through their source (`/bumps`, `/tg-files`, `/types`), the chart through its `dist/`.
- The SVG blades site depends on blades through its `dist/`, and renders every blade to a page and an SVG when it builds.
- Each package keeps its own TypeScript and Vite config. Prettier has one config for the whole repo, at the root (`prettier.config.mjs`, `.prettierignore`), and one copy, in the root's `devDependencies`: run `pnpm format` from the root. The bumps site's Tailwind class sorting is an override in that config.

## Workspace rules

- **pnpm 11**, pinned by `packageManager` in the root `package.json` and again in each app's. Vercel and Cloudflare build from the app's folder and read the pin there. CI checks they all match, so change them together, and change the `PNPM_VERSION` variable of the three Cloudflare Pages projects in the Cloudflare dashboard with them.
- **React comes from the catalog** in `pnpm-workspace.yaml`, so every package gets one copy. In the libraries `catalog:` belongs in `devDependencies`; their `peerDependencies` stay ranges (`^18.0.0 || ^19.0.0`), because `pnpm publish` would write the catalog's exact version into the published package.
- **Every change goes through a PR.** A ruleset on `main` requires CI's `check` job, which runs `pnpm check` (`scripts/check.sh`): formatting, the build, the tests, the chart's `check-exports`, the bumps site's lint, the three sites' typecheck, and the tools' AD-format check. Run `pnpm check` before opening a PR; when it passes, CI's check does too. Add a step to the script, not to `ci.yml`.

## Releasing the libraries

Releases use Changesets. A PR that changes `react-rowing-blades` or `react-bumps-chart` in a way their users would notice adds a changeset (`pnpm changeset`); the private packages never get one.

On `main`, `.github/workflows/release.yml` keeps a "Version Packages" PR open. Merging it publishes the new versions to npm through trusted publishing (no token), creates `<package>@<version>` tags and GitHub releases. npm can take a minute to serve a new version after the job succeeds. Publish only through that workflow: it runs `changeset publish`, which calls `pnpm publish`, which replaces `workspace:^` with a real version range.

## Deploying the sites

The two bumps Vercel projects build `apps/cambridgebumps.com` with the build command in its `vercel.json`, which builds blades and the chart first (not the tools, whose source the site imports directly). A merge to `main` deploys both; a PR gets a preview of each. The bumps sites are moving to Cloudflare Workers, one per city, configured by that folder's `wrangler.jsonc`: Oxford's, `oxfordbumps`, first. See that app's `AGENTS.md`.

The coxing site is on Cloudflare: a Worker, `coxing-recordings`, that serves `apps/coxing-recordings/dist` as static assets, configured by the `wrangler.jsonc` there. Workers Builds builds and deploys it on a merge to `main`. Its root directory, build and deploy commands, watch paths and custom domain are set in the Cloudflare dashboard.

The SVG blades site and each library's Storybook are Cloudflare Pages projects: `svg-rowing-blades`, which serves `apps/svg-rowing-blades/dist`, and `react-rowing-blades` and `react-bumps-chart`, which serve the package's `storybook-static`. Pages builds and deploys each on a merge to `main`, and builds a preview of every other branch. Their build settings are set in the Cloudflare dashboard; see each package's `AGENTS.md`.
