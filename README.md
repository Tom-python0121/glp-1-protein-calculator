# GLP-1 Protein Calculator

An English-language consumer tool that explains how a weight-based protein intake reference level is calculated, which review it comes from, and what its limits are.

The result shows one reference level from a published review (1.2 g per kg of actual body weight) for weights from 45 to 150 kg. It is not a personal requirement and not medical advice, and nothing on the site has been reviewed by a medical professional.

Status (10 December 2026): real results are enabled and deployed. The owner accepted them in a local browser and authorized the push to `main`. A layout revision of the same day (two-step questions, a working line in the result card, the calculator in a card) was accepted by the owner in a local browser on 11 December 2026, and the owner authorized its push to `main`. A further local revision of 11 December 2026 (aimed at the click-through rate: a clearer introduction, share preview tags, an example card and a privacy note beside the weight field, a new name for the first button, a tighter layout for the six questions, and a dark result card) was accepted by the owner in a local browser on 11 December 2026, and the owner authorized its push to `main`. It is deployed on the default Cloudflare Workers address; the live check covered the page source and the style sheet, not the interactive flow. The unit tests (66), lint, type check and static build pass. Requirements and launch gates are in [docs/MVP-requirements-v1.0.md](docs/MVP-requirements-v1.0.md) (in Chinese).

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
| `/` | Calculator (weight, then six screening questions, then the reference result with its working line), FAQ, source notes. The first step shows a static example (`150 lb → 82 g/day`, or `70 kg → 84 g/day` when kg is selected) marked `Example only` and a one-line privacy note under the button. |
| `/how-it-works` | The method, quotes from the source, and limits of use |
| `/about` | What this site is and is not |
| `/contact` | Contact email and what it can and cannot be used for |
| `/privacy` | Privacy notes, including what the hosting provider (Cloudflare) records |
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

## Before the site is public

The changes below were accepted by the owner: on 10 December 2026 for the real results, and on 11 December 2026 for the layout revision and the click-through revision. All three are live on the default Cloudflare Workers address:

- Real results are enabled: the result card shows the reference amount next to the note required by requirement 5.3.
- The calculator asks for the weight first and shows the six screening questions only after a valid weight is entered. The result card shows the sum behind the number (for example `150 lb ≈ 68 kg`, then `68 kg × 1.2 = 82 g/day`).
- Weights outside 45 to 150 kg get a separate message that asks for professional advice and shows no number. This range is a boundary set by the site owner, not a range stated in the review.
- The screening has a sixth question about eating disorders (current or past history).
- Click-through revision of 11 December 2026:
  - The introduction and the meta description say what the visitor gets: `Eating smaller portions on a GLP-1 medication? Check a research-based daily protein reference for your body weight.` The share preview (`og:title`, `og:description`, `og:type`, `og:site_name`) is generated from the page title and description. There is no preview image and no `og:url`.
  - The first button is named `Check & see my reference` (was `Answer six questions`). Under it is the note `No email or sign-up. Your weight and answers are not sent to a server.`
  - The first step shows a static example card marked `Example only`: `150 lb → 82 g/day`, or `70 kg → 84 g/day` when kg is selected. Its figures come from the same working line as a real result.
  - The six questions keep their wording, answer options and referral rule. Only the layout is tighter, and the explanations of questions 5 and 6 sit inside a collapsed `Why we ask` disclosure.
  - The result card has a dark green background with white text and is the only dark area on the page.

Still open, and decided separately by the owner:

- The whole site is `noindex` and has no custom domain, canonical URLs or sitemap.
- Have the terms, privacy and disclaimer pages reviewed by the owner or a legal professional.

## Pre-launch checklist

- [x] Contact email (`src/app/contact/page.tsx`)
- [ ] Custom domain, plus canonical URLs and a sitemap for every page
- [ ] Change `robots` to allow indexing and submit the site to Google Search Console
- [x] Name the hosting provider and link its privacy policy on the privacy page
- [ ] Have the terms, privacy and disclaimer pages reviewed by the owner or a legal professional
- [x] Run the unit tests, lint, type check and build after the 9 December 2026 changes (10 December 2026: 56 tests pass, lint has 0 errors, type check and build pass)
- [x] Owner accepts the real results in a local browser, together with the requirement 5.3 note and the weight range message (10 December 2026)
- [x] Owner authorizes the push to `main` that publishes the real results (10 December 2026)
- [x] Run the unit tests, lint, type check and build after the layout revision (11 December 2026: 66 tests pass, lint has 0 errors, type check and build pass)
- [x] Owner authorizes the push to `main` that publishes the layout revision (11 December 2026)
- [x] Owner accepts the click-through revision in a local browser (11 December 2026)
- [x] Owner authorizes the commit of the click-through revision (11 December 2026)
- [x] Owner authorizes the push to `main` that publishes the click-through revision
- [ ] Check the live click-through revision in a browser, through the two-step flow to the result card (11 December 2026: only the page source and the style sheet were checked)

## Tests

```bash
npm test
```

The tests cover two pure-function modules:

- `src/lib/protein.ts`: exact lb/kg conversion, the supported weight range (45 to 150 kg, both ends included), the reference-level calculation, and the working line shown in the result card
- `src/lib/screening.ts`: the combination logic of the six screening questions

Interaction in the calculator component (validation messages, referrals, the result card, focus management) is verified by hand in a browser and has no automated tests.

## About the repository root

This folder is also an Obsidian vault folder. `.gitignore` uses an **allowlist**: everything is ignored by default and only project files are un-ignored. When you add a top-level file or directory that should be committed, add a `!/path` line to `.gitignore`; otherwise it will not enter the repository.

## License and source

The content source is this open-access review (CC BY 4.0):

Grosicki GJ, Dhurandhar NV, Unick JL, Arent SM, Thomas JG, Lofton H, Shepherd MC, Kiel J, Coleman C, Jonnalagadda SS. *Sculpting Success: The Importance of Diet and Physical Activity to Support Skeletal Muscle Health during Weight Loss with New Generation Anti-Obesity Medications.* Current Developments in Nutrition. 2024;8(11):104486. DOI [10.1016/j.cdnut.2024.104486](https://doi.org/10.1016/j.cdnut.2024.104486).

No open-source license has been chosen for the code yet.
