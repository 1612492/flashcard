# Tasks

## 1. Cloudflare Workers migration

- [x] 1.1 Replace Nitro with the Cloudflare Vite plugin and Wrangler; add checked-in Worker configuration and `dev`, `build`, `preview`, `deploy`, and type-generation scripts, remove the Node `.output` start path, and verify dependency installation plus a production build.
- [x] 1.2 Update Playwright CI startup to use the Cloudflare-compatible workflow and update `ARCHITECTURE.md` and `AGENTS.md` with the Worker development/deploy path; verify the app can be previewed locally and the browser suite passes against the configured runtime.

## 2. Vietnamese learner interface

- [x] 2.1 Translate all learner-facing copy, empty/error/retry/completion states, accessibility labels, and document metadata into Vietnamese; set the document language and preserve Japanese vocabulary/answers, then verify the Vietnamese UI and unchanged Japanese answer behavior in Playwright.
- [x] 2.2 Add or update focused localization checks for lesson counts, prompt/input labels, feedback, completion, and metadata; verify unit/browser tests assert user-visible outcomes rather than English copy.

## 3. Integrated verification

- [ ] 3.1 Run lint, format check, typecheck, unit tests, all browser projects, production build, and Cloudflare-compatible local preview; verify the documented deployment commands and configuration are consistent and no Nitro/Node production start references remain.
