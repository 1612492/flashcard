# Design

## Context

See `proposal.md` for motivation and scope. The application currently uses TanStack Start with Vite and React, with Nitro as a Vite plugin. `package.json` starts a Node server from `.output/server/index.mjs`; `playwright.config.ts` uses that command for CI. There is no Wrangler configuration. Vocabulary data is bundled locally, and the app currently has no external service bindings or persistence.

Cloudflare's current TanStack Start guide for existing Vite applications recommends the Cloudflare Vite plugin and Wrangler. It configures a Worker entry at `@tanstack/react-start/server-entry`, a compatibility date and `nodejs_compat`, and provides `dev`, `preview`, `deploy`, and type-generation scripts.

## Goals / Non-Goals

**Goals:** Provide a supported Workers development/build/deploy path while retaining TanStack Start SSR and the existing local-first practice flow; ensure all learner-visible text and accessibility/document language metadata are Vietnamese.

**Non-Goals:** Cloudflare Pages, adding KV/R2/D1 or other bindings, changing the vocabulary dataset or answer rules, adding language switching, or translating Japanese study content.

## Decisions

### Use Cloudflare's Vite plugin and Wrangler

Replace the Nitro Vite plugin with `@cloudflare/vite-plugin`, configure the SSR Vite environment as shown in Cloudflare's current TanStack Start guide, and add a Wrangler configuration targeting `@tanstack/react-start/server-entry`. Set an explicit compatibility date and the documented `nodejs_compat` flag. Add Wrangler as a development dependency and provide scripts for local development, production preview, deployment, and generated Worker types.

This follows the platform's current integration for existing TanStack Start/Vite projects and makes the intended Worker runtime explicit. Alternatives considered: continuing with Nitro's Cloudflare preset (rejected because the requested migration is away from Nitro and the current platform guide uses its Vite plugin), and Wrangler's automatic project detection (rejected in favor of checked-in configuration that makes the entry point and compatibility settings reviewable).

### Retain SSR and the local practice architecture

Keep the existing route tree, server-rendered application, static asset handling, and bundled lesson data. Do not add bindings or move vocabulary data into Cloudflare storage: current code does not need those capabilities. Use the Cloudflare plugin's local runtime for development and the documented production-preview command before deployment.

Alternative considered: static-only export. It is not selected because this app currently uses TanStack Start SSR and the requested migration is a hosting/runtime change, not a rendering-model change.

### Treat every learner-facing string as localized content

Translate visible copy, placeholders, feedback and completion/empty/error states; accessible labels and progress descriptions; and page title/description. Set the document language to Vietnamese. Keep Japanese answers, Japanese-script instructions/content, lesson vocabulary, and the product name unchanged. Keep translations inline with the current single route because the app has one locale and no localization framework; avoid introducing an i18n dependency unless multiple locales become a requirement.

## Risks / Trade-offs

- [Workers runtime differs from Node] → Validate production build and preview under the Cloudflare-compatible runtime, fix incompatible APIs rather than adding Node-only dependencies, and test the deployed SSR and static assets.
- [Plugin or framework versions may have compatibility constraints] → Select mutually compatible versions during implementation, retain the lockfile, and verify the production build plus local preview.
- [Vietnamese copy changes accessible names used by browser tests] → Update tests to assert the Vietnamese accessible interface and preserve behavior-oriented locators.
- [A Worker name or account routing may not be known at planning time] → Keep account credentials and any account-specific routing out of source; configure the Worker name and optional custom domain at deployment setup.

## Migration Plan

1. Add the Cloudflare Vite plugin and Wrangler configuration/scripts; remove the Nitro plugin, dependency, and Node `.output` start workflow.
2. Update CI/e2e startup and architecture/project documentation to use Cloudflare local development and production preview.
3. Translate the learner-facing interface and metadata, then update browser checks for Vietnamese text and unchanged Japanese practice content.
4. Run lint, format, typecheck, unit/e2e tests, production build, and local Worker preview. Deploy to the configured Worker after account authorization.
5. If deployment fails, revert the Worker deployment to the previous Cloudflare version. If code rollback is needed, revert the migration commit and redeploy the previous application configuration.
