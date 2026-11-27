# Tasks

## 1. Curated vocabulary data

- [x] 1.1 Convert the supplied CSV once into a curated typed lesson-data file alongside application source, with stable IDs and ordered lessons/cards; verify it contains usable vocabulary without copying the raw CSV.
- [x] 1.2 Exclude full sentences, fragments, incomplete readings, and empty lessons while retaining standalone words and short phrases; verify representative entries including `毎週／まいしゅう`, `走ります／はしります。`, `ケーキ`, and `あまい もの` plus sentence/fragment exclusions.
- [x] 1.3 Add automated checks for the committed data structure and representative content; verify tests run without reading or parsing the external source CSV.

## 2. Lesson practice interface

- [x] 2.1 Replace `src/routes/index.tsx` starter UI with accessible lesson selection and a Vietnamese-prompt card using only the selected lesson's data; verify the first card shows lesson progress and hides its Japanese answer.
- [x] 2.2 Add strict kana answer checking, retry feedback, advance/completion state, and a way back to lesson selection; verify `けーき` fails for `ケーキ`, wrong/empty answers do not advance or disclose the answer, and correct answers advance within the selected lesson.
- [x] 2.3 Update root metadata and `ARCHITECTURE.md` to describe bundled curated data and practice; replace the starter Playwright smoke spec with a flow covering lesson isolation, strict-script retry, advancement, and completion, and verify e2e works with no CSV file configured.

## 3. Integration checks

- [ ] 3.1 Run `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, and `pnpm build`; fix any issues and verify all four complete successfully.
- [x] 3.2 Run the app with the original CSV unavailable; verify all curated playable lessons work and no runtime CSV access is needed.
