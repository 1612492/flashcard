# ARCHITECTURE.md

## Overview

Local-first Japanese vocabulary practice app built with TanStack Start, React 19, TanStack Router, Tailwind CSS v4 and shadcn/ui. The current app ships its curated lesson data with the client; it does not require a server data service or the original spreadsheet at runtime.

## Runtime layers

| Layer      | Tool / file                                          | Role                                                                   |
| ---------- | ---------------------------------------------------- | ---------------------------------------------------------------------- |
| Dev/build  | Vite + `@cloudflare/vite-plugin` (`vite.config.ts`)  | Workers-compatible dev server; production build emits to `dist/`       |
| Runtime    | Cloudflare Workers (`wrangler.jsonc`, `pnpm deploy`) | SSR request handler and static asset serving                           |
| Preview    | `pnpm preview`                                       | Locally previews the production-targeted Vite build                    |
| App shell  | `src/routes/__root.tsx`                              | HTML document, Vietnamese metadata, styles and devtools                |
| Router     | TanStack Router (`src/routes/`, `src/router.tsx`)    | File-based routes and client navigation                                |
| Vocabulary | `src/data/lessons.ts`                                | Curated, ordered lesson/card data bundled with the application         |
| Practice   | `src/routes/index.tsx`, `src/lib/practice.ts`        | Lesson selection, prompts, strict kana answer check and progress state |
| Quality    | oxlint, oxfmt, TypeScript, Node tests, Playwright    | Static checks, curated-data tests and browser flow tests               |

## Vocabulary data flow

1. The original Duolingo CSV is converted once into the typed data in `src/data/lessons.ts`.
2. That file contains lesson IDs/titles and card IDs, Vietnamese prompts and kana-only expected answers. It includes 18 playable lessons (lessons 6-13 and 16-25); empty lessons and complete sentences/fragments are excluded.
3. The home route imports this data directly. No CSV parser, filesystem access, Downloads path, or server data endpoint is used at runtime.
4. To incorporate future spreadsheet updates, review and curate the changed entries into `src/data/lessons.ts`; do not copy the raw CSV into the repository.

## Practice flow

1. Learner chooses a lesson from the home route.
2. The active card displays its Vietnamese prompt and an answer input; the Japanese answer remains hidden.
3. The app trims outer whitespace and compares Unicode-normalized kana exactly. It does not convert between hiragana and katakana.
4. A wrong/empty answer keeps the same card and shows retry feedback. A correct answer advances within the selected lesson; the final answer shows completion and a way back to the lesson list.

Answers are present in the client bundle, so matching is a study interaction and not a secure assessment. Progress is in-memory only and resets when the page is reloaded.

## Directory map

- `src/routes/` — file-based routes (`index.tsx` is lesson selection and practice; `__root.tsx` is the document shell).
- `src/data/lessons.ts` — curated local lesson data.
- `src/lib/practice.ts` — pure exact-answer comparison helper.
- `src/components/ui/` — shared shadcn/Base UI components.
- `tests/*.test.mjs` — data and practice-helper tests (`node --test tests/*.test.mjs`).
- `e2e/flashcards.spec.ts` — Playwright lesson, retry, strict script and completion flows.

## Key decisions

- SSR on Cloudflare Workers; the vocabulary module is static application data and is safe to import in the route.
- Cloudflare account authentication is required for `pnpm deploy`; no persistence, account system, application API, or KV binding is used.
- The original sheet is not bundled and is not needed to run or test the app.
