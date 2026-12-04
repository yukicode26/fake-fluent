# FAKE FLUENT — three explorations by Claude

> Public portfolio release: the approved `curriculum-wakaranai.html` reference, frozen baselines and public verification scripts are included. Historical references below to `curriculum.html`, `curriculum.tsx`, `verify-curriculum.mjs`, `voice-compare.html` and recording/processing files describe the owner's retained local-only archive; those private-audio experiments are excluded from the public commit. The historical intermittent curriculum test failure remains open and unexplained. No recordings are published.

Status: **A refined approved and frozen (4 December 2026).** Curriculum v2 awaiting final content approval — see [CURRICULUM-V2.md](CURRICULUM-V2.md). Nothing here is production code.

Start the dev server from the repository root:

    npm exec --no -- vite --host 127.0.0.1 --port 5180 --strictPort

| Page | URL |
| --- | --- |
| Comparison (live desktop + mobile previews) | http://127.0.0.1:5180/explorations/claude-fake-fluent/index.html |
| A — One Rice Ball | http://127.0.0.1:5180/explorations/claude-fake-fluent/index.html?concept=onigiri |
| B — The Lift | http://127.0.0.1:5180/explorations/claude-fake-fluent/index.html?concept=lift |
| C — The Daily Fake | http://127.0.0.1:5180/explorations/claude-fake-fluent/index.html?concept=daily |

## Concepts

| | World | Visual language | Interaction model |
| --- | --- | --- | --- |
| A | Each phrase is wrapped in a convenience-store rice ball with a deadpan face. The English is on the label. | Flat three-ink snack print: nori, film red, rice white, salmon field. Dela Gothic One. | A numbered ritual on one object: 1 Pull (the film tears away and the Japanese appears on the nori), 2 Listen (the rice ball's mouth opens), 3 Eat (two bites, then the next one drops in). A shelf of 40 for direct access. Yellow stickers mark kept phrases. |
| B | A Shōwa-era department-store lift with 40 floors in 7 departments. | Walnut, brushed bronze, amber dot-matrix, enamel directory. Shippori Mincho B1 and DotGothic16. | Spatial navigation with floor buttons, a directory and up/down. The English is etched across the doors. Opening the doors reveals the Japanese on a placard in a surreal floor room. "Announce" plays the audio, and the intercom is the practice. A soft chime plays on arrival. |
| C | A tear-off calendar on a sunlit plaster wall. Its shadow is always one day ahead. | Paper, sumi ink, vermilion Sundays, Bodoni Moda numerals, Zen Old Mincho kana. | A linear daily ritual: turn up the corner for the Japanese, then tear the page off. Torn pages fall onto the floor, and their dates are crossed out on the month card. Circled days are favourites. |

## Learning scope (same in all three)

- The same 40 phrases, read from `../fake-fluent/round-two/phrases.ts`: hiragana, then Hepburn romaji (on by default, with one toggle per page), then short English.
- The English prompt comes first and you reveal the Japanese. Brief usage notes appear only after the reveal. The joke is always labelled "not a translation".
- Audio uses device Japanese speech with kana input. Fallback messages appear in a status region.
- Favourites use the existing exploration storage key, so they are shared with the Codex explorations.
- Practice uses the same three conversation scenes, with Listen on each option.
- Learning state and audio come from the existing `useLearning` hook, which is imported read-only and not modified. The Codex visuals were not used as a starting point.

## Reuse and gaps

- The public `Button` is reused for the practice options and actions in all three concepts.
- The tactile controls (pull-tabs, lift keys, floor buttons, calendar flap and date grid) are native buttons styled locally. They are page-specific objects, not shared UI, so no shared component was added or changed.
- Storybook MCP tools were not available in this session. The Button API was verified in source.
- All artwork is original inline SVG and CSS. The fonts load from Google Fonts, with system fallbacks.

## Accessibility

- Every page has a skip link, one h1, labelled buttons, `aria-expanded` on reveals, `aria-pressed` on toggles and `aria-current` on navigation.
- Status and live regions announce audio and floor changes.
- Pointer targets are 44px or larger. The decorative pull tab on the rice ball is a mouse-only duplicate of step 1.
- With `prefers-reduced-motion`, animations are near-instant, and the lift jumps straight to the floor without counting.
- No full audit, screen-reader test or contrast audit has been done.

## Verification

`node explorations/claude-fake-fluent/verify.mjs [--shots]` runs with the dev server on port 5180. It passed 190 assertions in Chromium with reduced motion. It checks:

- reveal, the romaji toggle, audio invocation (speech is stubbed) and saving favourites
- the next phrase, direct access to phrase 40, and the practice flow
- that all 40 revealed phrases fit inside their object at 320px
- no horizontal overflow at 320, 375, 768, 1024 and 1440px
- the empty-favourites state, no page errors, and the comparison page

Screenshots are in `previews/`.

## A refined — 4 December 2026

The user selected A. This refined prototype is for comparison only. The approved baseline is unchanged: `index.html`, `main.tsx`, `Kit.tsx`, `kit.css`, `Onigiri.tsx`, `onigiri.css`, `Compare.tsx` and `compare.css` match their SHA-256 hashes from before the refinement, and `verify-refined.mjs` checks this.

| Page | URL |
| --- | --- |
| Original vs refined (live desktop and mobile previews) | http://127.0.0.1:5180/explorations/claude-fake-fluent/refined.html?view=compare |
| Refined prototype | http://127.0.0.1:5180/explorations/claude-fake-fluent/refined.html |
| Original (baseline) | http://127.0.0.1:5180/explorations/claude-fake-fluent/index.html?concept=onigiri |

New files:

- `refined.html` and `refined.tsx`: a separate entry point, so the baseline entry stays untouched.
- `OnigiriRefined.tsx`
- `onigiri-refined.css`: an override layer loaded on top of the unchanged `onigiri.css`. Every rule in it is a deliberate change.
- `RiceCompare.tsx`
- `verify-refined.mjs`
- Screenshots: `previews/refined-*.png`

What changed:

- **Flavours.** Salmon, pickled plum, tuna mayo and kelp rotate with each rice ball and are named on the label. No. 08 stays salmon, as approved. The shelf is tinted by flavour.
- **Faces.** After unwrapping, the deadpan face changes to pleased, shocked, sleepy (with a z), puzzled or sorry (with a sweat drop), matched to the phrase. It also blushes and gives a small bounce. The mouth still opens during audio.
- **Readability.** Kana use Zen Maru Gothic 700 with wider letter-spacing. Romaji is upright, bold and pale yellow on the nori. The seaweed text area is larger. At 320 and 390px, all 40 phrases fit inside the seaweed area, with kana at 17px or more and romaji at 14px or more.
- **Pace.** The eat animation takes about 340ms instead of 560ms. Bites alternate sides. A session tally reads "Rice balls eaten: n. Fluency: pending / loading / suspiciously close / alarmingly confident."
- **Quick mode** (optional, off by default, remembered per browser).
  - There's no wrapper: the Japanese shows immediately and Eat goes straight to the next rice ball.
  - Step 1 reads "Unwrapped" and is disabled.
  - Audio, notes and jokes are unchanged.
- **Keys.** 1 pulls, 2 listens, 3 or → eats, and ← goes back. The buttons declare `aria-keyshortcuts`. The key legend is printed on desktop. Keys are ignored when a modifier key is held or focus is in a form field.
- **Unchanged.**
  - The 1-2-3 ritual, the shelf, the stickers and the controls (one Quick mode button added).
  - All notes, humour and the practice section.
  - The 40 phrases and the favourites storage.

Known quirk in the baseline, left unfixed on purpose: under reduced motion, the original's revealed Japanese appears after a 0.35s animation delay. The refined version removes animation delays under reduced motion.

## Approved and frozen — 4 December 2026

The user reviewed the refined prototype on desktop and mobile, including audio, readability, repeated interactions and Quick mode, and **approved the refined design**. The visual design and interaction model are now frozen. They are the reference for production implementation.

- **Frozen files:** `approved-refined.sha256` lists the SHA-256 hashes of the approved files:
  - The refined entry files and components.
  - The shared kit and baseline CSS they load.
  - The phrase data and learning hook they read.

  To check that nothing has changed, run `shasum -a 256 -c approved-refined.sha256` from this folder.
- **Unchanged:** the original baseline and the A–C explorations stay as they were. `verify-refined.mjs` still checks the baseline hashes.
- **Next:** Stage 4 educational content review ([CONTENT-REVIEW.md](CONTENT-REVIEW.md)). Production implementation waits for the owner's content approval.

## Curriculum v2 content review — 4 December 2026

The educational review ([CONTENT-REVIEW.md](CONTENT-REVIEW.md)) is complete. The agreed curriculum v2 covers 40 short, casual phrases for friends, in four groups. It lives in a separate versioned layer, [`content-v2.ts`](content-v2.ts), with stable IDs: kept expressions keep their v1 ID, and new expressions use IDs 40–54. The full table, the changes, how each finding was resolved, and the remaining concerns are in [CURRICULUM-V2.md](CURRICULUM-V2.md).

| Page | URL |
| --- | --- |
| Curriculum v2 preview (approved design, v2 content) | http://127.0.0.1:5180/explorations/claude-fake-fluent/curriculum.html |

- **New files:**
  - `content-v2.ts`
  - `curriculum.html`
  - `curriculum.tsx`
  - `CurriculumPreview.tsx`: a copy of the frozen component with the data source swapped
  - `verify-curriculum.mjs`: 950 assertions
  - `previews/curriculum-{desktop,mobile}.png`
- **Unchanged:** the frozen files still match `approved-refined.sha256`.

### Final content and typography adjustments — 4 December 2026

- **English.** いいなあ now reads "Lucky you!" and たぶん reads "Probably.". まあまあ "Not bad.", まじで "Seriously?" and めんどくさい "What a pain." are kept, because slang is part of the brand.
- **Approved typography exception.** This is an educational accuracy correction to the romaji font only. Preview romaji uses Figtree 700 (SIL OFL 1.1) via `curriculum.css`, so Hepburn macrons sit directly above their letters. Nothing else changed: the hiragana font, sizes, colours, layout and frozen CSS are untouched. Details: [CURRICULUM-V2.md](CURRICULUM-V2.md#approved-typography-exception-romaji-font).
- **Evidence:**
  - `previews/curriculum-macrons.png` shows the 10 macron phrases at 6 widths.
  - `previews/curriculum-macrons-zoom.png` is a 4× close-up.
  - `verify-curriculum.mjs` checks that Figtree is the only font drawing the romaji, using the fonts Chrome actually used.
- **Audio.** Manual listening checklist for all 40 phrases: [AUDIO-CHECKLIST.md](AUDIO-CHECKLIST.md). It has not been done yet.

### Audio correction — 4 December 2026

- **Pass 1 (owner):** 39 of 40 phrases acceptable.
- **Pass 2:** the kanji speech input for わかんない (ID 51) was rejected and has been removed.
- **Now:** ID 51 plays an owner-recorded clip from `audio/51-wakannai.m4a`.
  - The mouth is synced to the clip.
  - Repeated clicks and navigation are handled safely.
  - If the file is missing, it falls back to device speech.
  - The other 39 phrases are unchanged.
- **Licence:** macOS system-voice output can't be redistributed, so no generated audio is included.
- **Next:** waiting for the owner's recording. Details are in [AUDIO-CHECKLIST.md](AUDIO-CHECKLIST.md).

- **Recording added (4 December 2026):** `audio/51-wakannai.m4a` is the owner's voice, trimmed to 1.0 s and level-matched. Copyright belongs to the project owner and is not open-source; see [audio/COPYRIGHT.md](audio/COPYRIGHT.md). The clip plays in the dev server and in the production build, with the mouth synced. Waiting for listening approval.

### わからない candidate — 4 December 2026

- The owner rejected all versions of わかんない.
- Candidate preview: http://127.0.0.1:5180/explorations/claude-fake-fluent/curriculum-wakaranai.html
  - It shows わからない (new ID 55) with device speech.
  - The content layer is `content-v2-wakaranai.ts`.
- See [CURRICULUM-V2.md](CURRICULUM-V2.md#candidate-わからない-instead-of-わかんない-4-december-2026-awaiting-listening-approval).

## Production — 4 December 2026

- **Final approval:** the owner approved the curriculum (with わからない, ID 55), the audio, the design and the interactions.
- **Where it lives:** production is in `src/website/` and is served by `npm run dev` or `npm run preview`. The previews here stay as the approved reference. `curriculum-wakaranai.html` is the visual baseline that `scripts/verify-fake-fluent.mjs --shots` compares against.
- **Recordings:** `audio/**/*.m4a` is git-ignored and kept as private archives.
