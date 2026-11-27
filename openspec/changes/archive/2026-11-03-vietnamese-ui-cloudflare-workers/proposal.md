# Proposal

## Why

The practice app is intended for Vietnamese-speaking learners, but its learner-facing interface still contains English copy. The project also currently builds and starts through Nitro's Node-oriented output even though the intended hosting target is Cloudflare Workers.

## What Changes

- Replace learner-facing English UI text with natural Vietnamese, including navigation, lesson counts, practice instructions, input hints, retry and completion feedback, empty states, accessibility labels, and document metadata. Preserve Japanese vocabulary/answers and existing Vietnamese lesson content.
- Replace Nitro-based deployment with a Cloudflare Workers-compatible TanStack Start build and deployment configuration.
- Update package scripts, deployment documentation, and browser checks to reflect the Cloudflare Workers workflow and Vietnamese interface.

## Capabilities

### New Capabilities

- `vietnamese-interface`: Learner-facing application text and accessibility metadata are presented in Vietnamese while Japanese study content remains unchanged.
- `cloudflare-workers-deployment`: The application can be built, locally previewed, and deployed as a TanStack Start application on Cloudflare Workers.

### Modified Capabilities

None.

## Impact

- UI copy and document metadata in `src/routes/index.tsx` and `src/routes/__root.tsx`.
- Vite/build configuration, package scripts and dependencies, Cloudflare Worker configuration, deployment documentation, and Playwright tests.
- Cloudflare Workers deployment/runtime constraints for the existing TanStack Start SSR application; no new application data service or persistence is proposed.
