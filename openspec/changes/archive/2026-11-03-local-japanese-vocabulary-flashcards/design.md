# Design

## Context

See `proposal.md` for motivation and the delta specs for user-visible behavior. The app currently has a single starter route and no vocabulary data layer. The supplied external CSV is a 193-row wide sheet export with three repeating Japanese/Vietnamese/part-of-speech groups per row, 20 headings, two empty lessons, quoted commas, and a mix of words, phrases, sentence fragments, and complete sentences. The source sheet must not be a runtime dependency.

## Goals / Non-Goals

**Goals:** Distribute a reviewed, deterministic lesson dataset with the application; keep the learner's source spreadsheet unchanged and unnecessary at runtime; make data shape and practice behavior easy to test.

**Non-Goals:** Runtime CSV reading/parsing, an import/update UI, synchronization, persistence of progress, or Cloudflare/KV deployment.

## Decisions

### 1. Convert the source sheet once into curated repository data

Manually review and convert the available CSV into a compact typed JSON module/file stored with application source (not in `public/`), with stable lesson/card IDs, lesson title/order, Vietnamese prompt, and kana-only expected answer. Include only standalone vocabulary and short lexical phrases with complete kana answers; omit full sentences, fragments, ambiguous forms, and empty lessons. Never copy the raw source CSV. Treat future spreadsheet changes as an explicit review-and-update of the curated file, not an automatic runtime import.

**Alternative:** Runtime filesystem access or runtime CSV parsing. Rejected because the learner asked to reformat the sheet once and store the resulting curated data alongside the codebase; runtime access also would couple the app to a machine-specific file path.

### 2. Import the curated data directly

The home route imports the data module directly and renders lesson selection/practice without a server file loader. This makes SSR deterministic and removes filesystem APIs, environment configuration, and CSV parser dependency from the production runtime. A malformed or absent dataset should be caught by typechecking/tests/build; the UI still has an empty-data state for a valid but empty list.

**Alternative:** Fetch a generated JSON file from `public/`. Rejected because the static fetch adds a loading/error boundary without a user need to edit data separately from code.

### 3. Local, lesson-scoped practice state

Use the existing home route with selected lesson, card index, controlled answer input, and retry/completion state. Submit by form/Enter or button. Compare the normalized Unicode kana exactly, trimming outer whitespace only; do not transliterate, rewrite scripts, or ignore internal characters. Wrong/empty answers preserve the card and never reveal its answer; a correct answer advances or completes the lesson. Reset draft/feedback on card changes. Since answers are shipped to the browser, this is a learning interaction, not a tamper-proof assessment.

**Alternative:** Server-side answer validation or persistent records. Rejected for this local-first single-user practice flow.

### 4. Test curated content and the practice flow

Use unit tests to validate curated data shape and representative content/exclusions without accessing the original CSV. Playwright should use the committed data and verify lesson selection, answer concealment, strict kana behavior, advancement, lesson isolation, and completion. Update `ARCHITECTURE.md` to document the curated data source and the explicit review process for future sheet updates.

## Risks / Trade-offs

- [Manual conversion can omit useful rows or introduce transcription mistakes] -> Validate structure, include representative source-to-card spot checks, and exercise actual curated lessons in e2e.
- [Future source-sheet updates do not flow automatically] -> Document the intentional review/conversion step; runtime stays independent of the original file.
- [Client-side checking can be bypassed] -> Treat strict matching as self-study feedback, not security or certification.

## Migration Plan

Replace starter UI and tests, add the curated dataset, and remove any CSV runtime dependency/configuration. Verify lint, format, typecheck, build, and e2e. No external file is modified; rollback restores the starter app and removes the curated dataset.
