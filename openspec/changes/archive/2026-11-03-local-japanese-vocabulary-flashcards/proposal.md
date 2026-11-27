# Proposal

## Why

The app currently shows a generic starter page instead of helping the learner practice the Japanese vocabulary in their existing Duolingo CSV. A local-first lesson flow can make those words usable without importing the private sheet into the repository or introducing hosted infrastructure.

## What Changes

- Replace the starter landing content with a lesson picker and a focused flashcard practice flow.
- Convert the supplied CSV once into a curated, version-controlled lesson data file alongside the application; include short vocabulary phrases and omit sentences and lessons without usable cards.
- Show Vietnamese meanings as prompts and require the Japanese answer in the exact kana script used by the vocabulary entry before advancing to the next card; give retry feedback for incorrect answers and a completion state for the lesson.
- Provide a clear empty-data state if the bundled curated lesson data has no playable lessons.
- Runtime does not read or parse the original CSV or access the learner's Downloads directory. Cloudflare deployment, KV, in-app CRUD/import UI, and cross-device progress are out of scope.

## Capabilities

### New Capabilities

- `lesson-vocabulary`: Load and expose playable vocabulary lessons from committed curated local data.
- `vocabulary-practice`: Let a learner select a lesson and practice Vietnamese-to-Japanese kana recall with gated progression.

### Modified Capabilities

None.

## Impact

- Replace `src/routes/index.tsx` starter content; add curated lesson data and client practice UI, adjusting root metadata as needed.
- Use existing TanStack Start SSR/Router, Nitro local runtime, React, shadcn/ui, and Playwright setup. CSV conversion is a one-time data preparation step, not a runtime dependency.
- Update `e2e/example.spec.ts` and `ARCHITECTURE.md` to reflect bundled lesson data and the practice flow.
