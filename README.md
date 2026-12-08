# GLP-1 Protein Calculator

A prototype for an English-language consumer tool that explains how a weight-based protein intake reference level is calculated, which review it comes from, and what its limits are.

It is a **prototype**: the result slot shows `— g/day` and `Prototype — reference calculation is not enabled.`, and the site does not show visitors any real health numbers. Requirements and launch gates are in [docs/MVP-requirements-v1.0.md](docs/MVP-requirements-v1.0.md).

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 (via `@tailwindcss/turbopack`)
- Vitest (unit tests for pure functions)
- Static export (`output: "export"`) with no API routes, server actions or database

## Local development

Requires Node.js 22.12 or later (set by the version requirements of ESLint 10 and Vitest 5).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Static build; output goes to `out/` |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript type check |
| `npm test` | Run the unit tests |
| `npm run test:watch` | Run the unit tests in watch mode |

## Static build and deployment

```bash
npm run build
```

The build output is in `out/`. It is a set of plain static files that can be hosted on any static hosting service.

### Cloudflare Workers

The site is deployed as a Worker that serves static assets only. There is no Worker script: `wrangler.jsonc` points at the `out/` directory, turns unknown paths into the exported `404.html` page, and serves pages without a trailing slash.

| Setting | Value |
|---|---|
| Configuration file | `wrangler.jsonc` |
| Root directory | leave empty |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Node.js version | 22.12 or later. The default version on the current build image already satisfies this. To pin it, add a `.node-version` file at the repository root or set the `NODE_VERSION` environment variable in the dashboard. |

To check the deployment settings on your own machine without publishing, run `npx wrangler deploy --dry-run` after `npm run build`.

Accept the site on the default Cloudflare Workers address (`*.workers.dev`) first. Do not attach a custom domain before that.

## Pages

| Path | Content |
|---|---|
| `/` | Calculator (prototype), FAQ, source notes |
| `/how-it-works` | The method, quotes from the source, and limits of use |
| `/about` | What this site is and is not |
| `/contact` | Contact details (not configured yet) |
| `/privacy` | Privacy notes |
| `/terms` | Terms of use |
| `/disclaimer` | Medical disclaimer |

## Project structure

```
src/
  app/            Pages (one route per subdirectory)
  components/     Calculator component
  lib/            Pure functions: conversion and reference calculation, screening logic
tests/            Unit tests
docs/             Requirements document
```

## Prototype versus the released site

The prototype deliberately leaves these out. Each is enabled only after the matching requirement passes acceptance:

- The result slot does not show real numbers (the gates in section 13 of the requirements are not checked yet).
- Before real numbers are enabled, the "immediately adjacent, non-collapsible" note required by requirement 5.3 must be added next to the main number.
- The whole site is `noindex` and has no custom domain, canonical URLs or sitemap.
- The contact page has no email address.

## Pre-launch checklist

- [ ] Contact email (`src/app/contact/page.tsx`)
- [ ] Custom domain, plus canonical URLs and a sitemap for every page
- [ ] Change `robots` to allow indexing and submit the site to Google Search Console
- [ ] Name the hosting provider and link its privacy policy on the privacy page
- [ ] Have the terms, privacy and disclaimer pages reviewed by the owner or a legal professional
- [ ] After the production numbers pass acceptance, enable real results together with the requirement 5.3 note

## Tests

```bash
npm test
```

The tests cover two pure-function modules:

- `src/lib/protein.ts`: exact lb/kg conversion, the technical validation range, and the reference-level calculation
- `src/lib/screening.ts`: the combination logic of the five screening questions

Interaction in the calculator component (validation messages, referrals, the placeholder result, focus management) is currently verified by hand in a browser and has no automated tests.

## About the repository root

This folder is also an Obsidian vault folder. `.gitignore` uses an **allowlist**: everything is ignored by default and only project files are un-ignored. When you add a top-level file or directory that should be committed, add a `!/path` line to `.gitignore`; otherwise it will not enter the repository.

## License and source

The content source is this open-access review (CC BY 4.0):

Grosicki GJ, Dhurandhar NV, Unick JL, Arent SM, Thomas JG, Lofton H, Shepherd MC, Kiel J, Coleman C, Jonnalagadda SS. *Sculpting Success: The Importance of Diet and Physical Activity to Support Skeletal Muscle Health during Weight Loss with New Generation Anti-Obesity Medications.* Current Developments in Nutrition. 2024;8(11):104486. DOI [10.1016/j.cdnut.2024.104486](https://doi.org/10.1016/j.cdnut.2024.104486).

No open-source license has been chosen for the code yet.
