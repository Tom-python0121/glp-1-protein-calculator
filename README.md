# GLP-1 Protein Calculator

An English-language consumer tool that explains how a weight-based protein intake reference level is calculated, which review it comes from, and what its limits are.

The result shows one reference level from a published review (1.2 g per kg of actual body weight) for weights from 45 to 150 kg. It is not a personal requirement and not medical advice, and nothing on the site has been reviewed by a medical professional.

Status (10 December 2026): real results are enabled and deployed. The owner accepted them in a local browser and authorized the push to `main`. A layout revision of the same day (two-step questions, a working line in the result card, the calculator in a card) was accepted by the owner in a local browser on 11 December 2026, and the owner authorized its push to `main`. A further local revision of 11 December 2026 (aimed at the click-through rate: a clearer introduction, share preview tags, an example card and a privacy note beside the weight field, a new name for the first button, a tighter layout for the six questions, and a dark result card) was accepted by the owner in a local browser on 11 December 2026, and the owner authorized its push to `main`. It is deployed on the default Cloudflare Workers address; the live check covered the page source and the style sheet, not the interactive flow. The unit tests (66), lint, type check and static build pass.

Status (12 December 2026): version 1.1 is committed. It follows the owner's brief (in Chinese, kept on the owner's computer and not in this repository) and a high-fidelity design the owner approved. The unit tests (73), lint, type check and static build pass, and the flows were checked in a browser at 1440, 1280, 390, 360, 320 and landscape widths. The owner accepted version 1.1 in a local browser on 12 December 2026 and authorized its commit, then authorized its push to `main`. It is live on the default Cloudflare Workers address. The live check covered the page source, the style sheet, the other pages and the full flow in a desktop browser at 1280, 390, 360 and 320 px. A real phone was not checked.

Change (13 December 2026, live): the placeholder drawing beside the food example is replaced by a licensed flat illustration of a yogurt cup and a spoon, stored as a local file (`public/greek-yogurt.webp`). It is a decorative image: the alt text is empty and the food name, the portion and the amount stay in text. The picture is the same local file in every state, and the page makes no request for an image that depends on the weight or the answers. The owner accepted this change in a local browser on 13 December 2026 and authorized its commit, then authorized its push to `main`. It is live on the default Cloudflare Workers address.

Checked locally in a desktop browser at 1280, 390, 360 and 320 px: the picture is 112 px wide from 960 px and 64 px below that, the page has no horizontal scroll, the text keeps its place when the picture does not load, and the food table, the referral and `Start over` work as before. Lint, type check, the static build and the 73 unit tests pass.

The live check covered the page source, the picture file and the full flow in a desktop browser at 1280 and 390 px: the picture shows at 112 px and 64 px, the result, the referral, the food table and `Start over` work, the browser console shows no error or warning, and nothing is written to the address bar, local storage, session storage or cookies. A real phone was not checked.

Custom domain (13 December 2026): `panvane.com` and `www.panvane.com` are attached to the Worker as custom domains in `wrangler.jsonc`, and the site is also kept on the default Cloudflare Workers address. Cloudflare manages the DNS records and the certificates for both names. The default address was not reachable for about three minutes while the domain was being attached. After the attachment, requests that went straight to Cloudflare returned the site: the home page from `https://panvane.com` and from `https://www.panvane.com`, and `/how-it-works` from `https://www.panvane.com`. Requests from the same computer that went through the proxy at first did not return the site: the proxy sent both names through its own node, and that node still resolved them to the parking servers of the previous provider. On 14 December 2026 this was fixed in the proxy client on that computer, not in the repository: both names now go straight to Cloudflare, and the proxy client maps them to one Cloudflare address. After that, requests through the proxy returned the home page from `https://panvane.com` in the owner's browser, and all seven pages from both names were returned through the proxy. The two-step flow was not run on `panvane.com` in a browser. `http://panvane.com` and `http://www.panvane.com` are redirected to the matching HTTPS address (a 301 answer), since the owner turned on Always Use HTTPS in the Cloudflare dashboard on 13 December 2026. The pages were not changed for the domain. At that time the site was still `noindex` and had no canonical URLs and no sitemap; that changed on 15 December 2026 (see "Search engines" below).

Visit statistics on `panvane.com` (14 December 2026): Cloudflare injects its Web Analytics script into every page of `panvane.com` and `www.panvane.com` when a browser opens it. The script is not in this repository. It sends one report to `panvane.com/cdn-cgi/rum` when a page loads, with the page address, the browser and operating system and the page load time, and it sets no cookie. It is not on the default Cloudflare Workers address. Checked live in a desktop browser on `https://panvane.com/`: the report is sent once per page load and nothing more is sent while a visitor enters a weight, answers the six questions and sees the result, so the weight and the answers never leave the browser; local storage and session storage stay empty; no cookie is set on `panvane.com`. Checked again on 15 December 2026 in a new browser context: the home page, `/privacy`, `/glp-1-protein-calculator` and `www.panvane.com` set no cookie within 30 seconds, and no response carries a `Set-Cookie` header. An earlier check on 13 December 2026 had found a cookie named `_tccl_visitor` in a browser context that had been used before the domain moved to Cloudflare. It was a leftover of that context, not something the site or the statistics script sets, and the privacy page no longer describes it. With the report blocked, no cookie is set and the calculator still gives the result. The privacy page has described the visit statistics since 14 December 2026 (commit `2b88e75`). On 15 December 2026 the paragraph about `_tccl_visitor` was removed from the privacy page. The owner authorized the commit (`2973437`) and its push to `main` on the same day. Checked live after the push: the "Visit statistics" section at `https://panvane.com/privacy` shows two paragraphs and no longer mentions that cookie, and all eight pages of the site answer 200.

Keyword path (14 December 2026): `/glp-1-protein-calculator` is a page of its own, added at the owner's request so that the address contains the search term. It shows the same calculator and the same text as `/`, and only its page title and description are its own. Checked locally: lint, type check, the static build and the 73 unit tests pass, and in a desktop browser the full flow (weight, six questions, result, referral, `Start over`) and a reload of the new address work, with nothing written to local storage, session storage or cookies. The owner accepted it on 14 December 2026 and authorized its commit and its push to `main` on the same day. It is live: `https://panvane.com/glp-1-protein-calculator` answers 200, and in a desktop browser on the live page the full flow reached the result card (70 kg, 84 g/day) with the title and description of the new page. The push also carried the custom domain setting of 13 December 2026, which had not been pushed before. On Cloudflare, every page of this site is served without a trailing slash: an address with a trailing slash, such as `/glp-1-protein-calculator/`, answers with a redirect (307) to the address without it, and the page then shows. The same applies to the other pages, for example `/how-it-works/`.

Terms page (15 December 2026): the terms page did not say who owns the site. A paragraph in "How you may use it" now says that the text and the code of the site belong to the operator. It also says that the cited research and the picture beside the food example are not the operator's: the review is published under a CC BY 4.0 license, and the picture is used under a license from its maker. The owner asked for this paragraph and authorized its commit (`443e254`) and its push to `main` on 15 December 2026. Checked live after the push: the "How you may use it" section at `https://panvane.com/terms` shows the new paragraph, and all eight pages of the site answer 200.

Change (16 December 2026, live): a split example stands between the result card and the food table. Its first layer is shown by default: the reference divided by four and rounded to the nearest gram, for morning, midday, afternoon and evening, each row written as "about N g". Its second layer is closed by default: a fixed food example for a 70 kg adult (about 82 g of protein), with one row per feeding. The four rounded amounts can add up to a slightly different figure from the reference (45 kg: reference 54 g, four amounts 56 g). The food list grows from three to twelve foods in three groups (small solid portions, soft scoopable foods, drink options). `scripts/check-food-data.mjs` (`npm run check:food`) compares the protein per 100 g of every entry with USDA FoodData Central; it needs `USDA_API_KEY` in the environment and checks nothing without it. The method page has a new section on how the feeding example is worked out. Checked locally on 16 December 2026: the unit tests (83), lint, type check and the static build pass; all twelve entries match USDA FoodData Central. In a desktop browser at 1280 and 375 px the full flow (weight, six questions, result, split example, food table, `Start over`) works for 45, 70 and 84 kg, and the console shows no error or warning. A real phone was not checked. The owner accepted this change locally on 16 December 2026 and authorized its commit, then authorized the push. The commits are on GitHub and the live site shows this version. Checked live on 16 December 2026 in a desktop browser: on the home page the full flow (weight, six questions, result, split example, food table) works for 45, 70 and 150 kg, with about 14 g, 21 g and 45 g per feeding; on `/glp-1-protein-calculator` it works for 84 kg with about 25 g per feeding; the fixed food example for a 70 kg adult stays closed by default; the food table lists twelve foods; the method page shows the new section; all eight pages answer 200, and `robots.txt` and `sitemap.xml` are unchanged. A real phone was not checked.

Search engines (15 and 16 December 2026): commit `a2392a4` opened the site for indexing. Every page has a canonical URL, `robots.txt` allows the whole site, and `sitemap.xml` lists the eight pages. Commit `1d032d4` added the Google Search Console verification tag. Checked live on 16 December 2026: `robots.txt` allows `/` and names the sitemap; the sitemap lists eight addresses on `panvane.com`; the home page, `/glp-1-protein-calculator` and `/terms` each show their canonical URL and the verification tag, and no page carries a `noindex` rule. An address with a trailing slash, such as `/glp-1-protein-calculator/`, answers with a redirect (307) to the address without it. Whether the pages appear in search results was not checked.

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

The site was first accepted on the default Cloudflare Workers address (`*.workers.dev`). On 13 December 2026 the domain `panvane.com`, with `www.panvane.com`, was attached to the Worker as custom domains. Cloudflare creates the DNS records and the certificates for these names when the Worker is deployed, so the zone must be in the same Cloudflare account and there must be no other A, CNAME or AAAA record for these names. Keep `workers_dev` set to `true` in `wrangler.jsonc`; without it, a deployment with custom domains turns the default address off.

## Pages

| Path | Content |
|---|---|
| `/` | Calculator: weight, then six screening questions, then the reference result with its working line. Below the result: an example of spreading the reference over four feedings, a table of protein in twelve small portions of food in three groups, `Review answers` and `Start over`. Further down: how this works, what the number means, the source, and the FAQ. |
| `/glp-1-protein-calculator` | The same calculator and the same text as `/`, under an address that contains the search term. Its page title is `Daily Protein Reference — GLP-1 Protein Calculator`, and it has its own description. It has its own canonical URL, like every other page. |
| `/how-it-works` | The arithmetic with worked examples, where the food amounts come from, how the feeding example is worked out, quotes from the source, and limits of use |
| `/about` | What this site is and is not |
| `/contact` | Contact email and what it can and cannot be used for |
| `/privacy` | Privacy notes, including what the hosting provider (Cloudflare) records and the visit statistics that Cloudflare adds on `panvane.com` |
| `/terms` | Terms of use |
| `/disclaimer` | Medical disclaimer |

## Project structure

```
src/
  app/            Pages (one route per subdirectory)
  components/     Calculator component
  lib/            Pure functions: conversion and reference calculation, screening logic, food examples, the split example
tests/            Unit tests
```

## Before the site is public

The changes below were accepted by the owner: on 10 December 2026 for the real results, on 11 December 2026 for the layout revision and the click-through revision, and on 12 December 2026 for version 1.1. All are live on the default Cloudflare Workers address. Where version 1.1 below replaces a detail of an earlier change, the live page shows the version 1.1 detail.

- Real results are enabled: the result card shows the reference amount next to the note required by requirement 5.3.
- The calculator asks for the weight first and shows the six screening questions only after a valid weight is entered. The result card shows the sum behind the number on one line, for example `150 lb ≈ 68 kg · 68 kg × 1.2 ≈ 82 g/day`.
- Weights outside 45 to 150 kg get a separate message that asks for professional advice and shows no number. This range is a boundary set by the site owner, not a range stated in the review.
- The screening has a sixth question about eating disorders (current or past history).
- Click-through revision of 11 December 2026 (its introduction, button name, privacy note and example card are replaced by version 1.1 below):
  - The introduction and the meta description said what the visitor gets: `Eating smaller portions on a GLP-1 medication? Check a research-based daily protein reference for your body weight.` The share preview (`og:title`, `og:description`, `og:type`, `og:site_name`) is generated from the page title and description. There is no preview image and no `og:url`.
  - The first button was named `Check & see my reference` (before that, `Answer six questions`). Under it was the note `No email or sign-up. Your weight and answers are not sent to a server.`
  - The first step showed a static example card marked `Example only`: `150 lb → 82 g/day`, or `70 kg → 84 g/day` when kg is selected. Its figures came from the same working line as a real result.
  - The six questions keep their wording, answer options and referral rule. Only the layout was tighter, and the explanations of questions 5 and 6 sat inside a collapsed `Why we ask` disclosure.
  - The result card has a dark green background with white text and is the only dark area on the page.

Version 1.1 (12 December 2026) is live on the default Cloudflare Workers address. The owner accepted it in a local browser on 12 December 2026 and authorized its commit and its push to `main`.

- Any answer of `Yes` or `Not sure` stops the calculator at once, without the visitor pressing the button. Under the first such question the page shows `This calculator can’t give a reference for these answers. You can stop here.` and the matching referral text. Under each further such question it shows a `See guidance` link that moves to the same text and moves the focus there. While the answers block a result, the page shows no daily amount, no food examples and no button to view the reference. The answers stay editable.
- The three referral texts (groups A, B and C) are unchanged.
- The weight field has the label `Your current weight`. The empty message is `Enter your current weight to continue.` and the format message is `Enter a number without units, like 154.5.` Pressing Enter in the field does the same as the first button.
- If a question is left unanswered, the page lists its number (for example `Answer question 3 before viewing the reference.`), moves the focus to that question and shows `Required. Please choose an answer.` under it. Answers already given are kept.
- After a result, the focus moves to the heading `Your result`. The six questions collapse into `Review answers`, which can be opened and closed. `Start over` clears the weight, the answers and the result and returns to the weight field. It appears with a result and with a referral.
- The sum under the result uses `=` only when the kilograms shown, multiplied by 1.2, are exactly the number shown (`70 kg × 1.2 = 84 g/day`). Every other line uses `≈` (`150 lb ≈ 68 kg · 68 kg × 1.2 ≈ 82 g/day`).
- Food examples. The first step shows one portion, plain nonfat Greek yogurt (half of a 170 g container, about 9 g of protein) with a small flat illustration of a yogurt cup and a spoon, a licensed picture kept as a local file (since 13 December 2026). `Compare portions` opens a table of twelve foods in three groups (solid, soft, drink) in the same place; `Show less` closes it. After a result the same table stands under the result card. The amounts come from USDA FoodData Central and are fixed: they do not depend on the weight or the answers, and the page says they are not meal targets. The method page lists the record numbers and the sums.
- Layout and look. From 960 px wide, the first step has two columns: the introduction and the food example on the left, and the white form card on the right. From the six questions on, the page is a single column up to 680 px wide. Below 960 px the order is introduction, notice, form, food, method and limits, then the FAQ. The palette is a paper background, dark green for headings and the button, and an apricot box for referrals instead of an alarm red. The site uses one sans-serif type family. Buttons and the weight field are 52 px high, and the touch target of an answer, a FAQ entry or a link is at least 44 by 44 px.
- The page title is `GLP-1 Protein Calculator: Daily Reference by Weight`. The description is `See a daily protein reference based on your weight, plus protein in small portions like half a container of Greek yogurt. Free, no sign-up.`
- The static example card (`Example only`) is removed. The first step no longer shows any daily amount. The arithmetic examples are on the method page.

Still open, and decided separately by the owner:

- Have the terms, privacy and disclaimer pages reviewed by the owner or a legal professional.
- Version 1.1: the owner has accepted it in a desktop browser. It has not been checked on a real phone. The checks so far used a desktop browser at phone widths; they did not cover a real phone or its on-screen keyboard.

## Pre-launch checklist

- [x] Contact email (`src/app/contact/page.tsx`)
- [x] Custom domain (`panvane.com` and `www.panvane.com`, 13 December 2026)
- [x] Canonical URLs and a sitemap for every page (15 December 2026)
- [x] Change `robots` to allow indexing and submit the site to Google Search Console (15 and 16 December 2026)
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
- [x] Check the live version 1.1 in a browser, through the two-step flow to the result card (12 December 2026: desktop browser at 1280 px for the whole flow, at 390, 360 and 320 px for the first step and the result; the click-through revision it replaces was not walked through live, and no real phone was used)
- [x] Run the unit tests, lint, type check and build after the version 1.1 changes (12 December 2026: 73 tests pass, lint has 0 errors, type check and build pass)
- [x] Owner accepts version 1.1 in a local browser (12 December 2026)
- [x] Owner authorizes the commit of version 1.1 (12 December 2026)
- [x] Owner authorizes the push to `main` that publishes version 1.1 (12 December 2026)

## Tests

```bash
npm test
```

The tests cover four pure-function modules:

- `src/lib/protein.ts`: exact lb/kg conversion, the supported weight range (45 to 150 kg, both ends included), the reference-level calculation, and the working line shown in the result card
- `src/lib/screening.ts`: the combination logic of the six screening questions
- `src/lib/food.ts`: the twelve food examples, their groups, their portions and their protein amounts
- `src/lib/split.ts`: the four even feedings and the fixed food example for a 70 kg adult

Interaction in the calculator component (validation messages, referrals, the result card, focus management) is verified by hand in a browser and has no automated tests.

The food list can be compared with USDA FoodData Central. It needs a key for the USDA API in the environment variable `USDA_API_KEY`; the key is not stored in this repository.

```bash
npm run check:food
```

## About the repository root

This folder is also an Obsidian vault folder. `.gitignore` uses an **allowlist**: everything is ignored by default and only project files are un-ignored. When you add a top-level file or directory that should be committed, add a `!/path` line to `.gitignore`; otherwise it will not enter the repository.

## License and source

The content source is this open-access review (CC BY 4.0):

Grosicki GJ, Dhurandhar NV, Unick JL, Arent SM, Thomas JG, Lofton H, Shepherd MC, Kiel J, Coleman C, Jonnalagadda SS. *Sculpting Success: The Importance of Diet and Physical Activity to Support Skeletal Muscle Health during Weight Loss with New Generation Anti-Obesity Medications.* Current Developments in Nutrition. 2024;8(11):104486. DOI [10.1016/j.cdnut.2024.104486](https://doi.org/10.1016/j.cdnut.2024.104486).

The code is licensed under the MIT License (see `LICENSE`). This covers the code only: the site text, the cited review (CC BY 4.0) and the licensed picture are not covered by it.
