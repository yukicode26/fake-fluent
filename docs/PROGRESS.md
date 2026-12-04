# Project progress

## FAKE FLUENT — final portfolio approval and pre-commit preparation, 4 December 2026

**Final human approval: completed portfolio project, formally approved by the project owner on 4 December 2026.** The approved One Rice Ball production design, curriculum, artwork and learning interactions are accepted. No commit, push or deployment has been performed.

- **Approval scope:** independent senior frontend review completed; its four confirmed defects were corrected (stale Eat transitions, missing audio cancellation, global number shortcuts, practice focus loss). Targeted tests passed. The owner has now reviewed and accepted the final application, including the documented Firefox native speech limitation and remaining unverified items.
- **Accepted verification evidence:** last production runs passed 1,103 layout/interaction/stall checks in each of Chromium, Firefox and Playwright WebKit. Chromium/WebKit passed native speech (1,106 assertions each); Firefox's strict native cancel/replay gate still failed, while real watchdog recovery passed. All 12 reference comparisons had 0.000% changed pixels; standard suite/coverage passed 117 tests across 31 files and targeted stories passed 15 per engine. These are the preceding fresh runs, not measurements rerun merely by this approval entry.
- **Accepted audio behaviour:** a stalled request receives a 12-second total deadline, accessible another-browser guidance and no further native audio requests for that page visit. Non-audio learning remains available. **The native Firefox issue is not resolved; its strict failing gate is unchanged.** The closely matching upstream report is not proof of the same root cause.
- **Accepted limits:** retail Firefox and other OS/device voice combinations, physical iOS Safari/Android, manual screen-reader checks, fresh cross-device pronunciation and remote CI are unverified. Playwright WebKit is not physical iOS Safari. Historical intermittent curriculum failure remains open and unexplained. Known development dependency risks remain recorded in DEPENDENCY_REVIEW.md.
- **Pre-commit documentation:** README now introduces the approved portfolio application, supported capabilities, commands, accepted native Firefox failure, public/reference checks and local-only historical checks. ROADMAP marks Phase 4.7 complete. Two personal temporary paths in the non-frozen AUDIO-CHECKLIST were redacted without changing their diagnostic meaning; reference README clarifies omitted private-only history. `docs/COMMIT-ALLOWLIST.txt` is the durable pending-change list. No application/test/verification-script, dependency, CI, artwork, font or curriculum change this turn.
- **Final selection:** **181 pending files = 6 modified tracked + 175 new**; with the unchanged tracked base, **258 files** in the resulting checkout, including CI, package-lock, configs and shared components. Compared with the previous 183-entry list: add README and the durable selection list; exclude `voice-compare.html`, the historical private-recording `curriculum.html`/`.tsx`, and `verify-curriculum.mjs` (net −2). Those files and all original local archives are retained. The historical intermittent curriculum failure is still explicitly documented, not marked passed or resolved. **65 other untracked files** are outside this selection; private recordings are additionally ignored. No blanket staging or discard operation.
- **Reference completeness:** included import/font/HTML-URL prerequisites resolve in the proposed tree; no public verification script requires a private recording. The approved `curriculum-wakaranai` reference, content layers, frozen manifest, necessary screenshots and the three earlier phrase/hook dependencies are included. Storybook manifest template strings were assessed through its successful build rather than treated as literal relative imports. The excluded historical curriculum checks still require private archives and were not rerun or presented as public-checkout tests.
- **Isolated reproducibility:** assembled only tracked base files plus the proposed list in `/private/tmp/fake-fluent-precommit-final`, with no .git directory, private recordings or linked working-directory node_modules. A fresh **npm ci** installed 349 existing locked packages; package/lockfile and CI bytes matched the workspace. Standard full gates passed again after removing private-only temporary copies: lint before/after both builds, standalone TypeScript, production and Storybook builds, **31 files / 117 tests**, and coverage **95.71% statements / 90.96% branches / 96.55% functions / 98.13% lines**. No dependencies were added or upgraded in this repository.
- **Isolated production/reference verification:** Chromium production checks passed **1,102 assertions** without screenshot mode; Firefox passed **1,099 UI/stall checks**, verified real graceful recovery, then **failed its unchanged strict native cancellation/replay gate, exit 1**, as accepted. Public original/refined reference checks passed **190/209** against the isolated reference server. The isolated approved reference displayed ID 55 with no page errors or private-media requests. Four separate clean-production/reference screenshot comparisons were **0.000% different**. Prior three-engine results remain above; WebKit was not rerun in this preparation session.
- **Generated-output investigation:** clean output filenames differed from the working build. JavaScript content was byte-identical; CSS only omitted 68 bytes of two unused utilities discovered from excluded experimental files. Four zero-difference screenshot comparisons confirmed no visible change. Reproducibility here means a working clean build and unchanged app behaviour, not identical generated filenames across different source scan sets.
- **Integrity/privacy:** all **11 frozen hashes matched in the isolated tree**. All approved application files and local archives other than the two documented non-frozen Markdown notes retain pre-session hashes. All five recordings remain present, ignored and unmodified. Scanned the proposed tree and **83 reachable Git history blobs** for recording payloads/base64 payloads: no matches. Staging is empty. Both isolated builds have no audio files or recording references. All 87 font files and four complete OFL notices are included. Proposed text has no common secret patterns or personal absolute paths; example.com demo credentials and required public font-author credits are intentional.
- **Audits/CI:** fresh isolated production audit **0 findings, exit 0**; full audit **2 moderate development entries, exit 1**, preserved in DEPENDENCY_REVIEW.md. Existing CI is included unchanged; no remote CI claim or run. npm ci reported unapproved install-script warnings for esbuild/fsevents; all required builds/tests succeeded without changing that policy. Existing empty-MDX/large Storybook chunk warnings remain.
- **Execution/next:** first recorded time **10:06:15 UTC**, 4 December 2026; final preparation recorded **10:20:37 UTC** (21:20 Melbourne). Active/wait split and exact permission-dialog count unrecorded. Exact-lockfile installation and local browser/network execution in OS temp used approved escalation. No stage, commit, push, deploy, refactor, feature or archive deletion. A dependency scanner initially treated a directory URL as a file and stopped; corrected its path handling, then resolved all included public dependencies. Human design correction rounds **0**; final visual/functional acceptance is the owner's formal approval above. **Ready for the owner to select the 181 listed files in GitHub Desktop and confirm the commit step.** Recommended message: `feat: complete FAKE FLUENT portfolio project`.

## FAKE FLUENT — bounded audio fallback, 4 December 2026

**Current task: graceful degradation implemented and verified; waiting for final human approval with Firefox native audio still limited. No commit, push or deployment.**

- **Authorised scope:** investigate Mozilla bug 2081197 and add bounded stalled-audio recovery, preserving working Chromium/WebKit, approved design/curriculum/frozen baselines and private recordings. Existing website-builder, ponytail and React guidance applied; existing public Button and status region reused. No new UI components, dependencies, external runtime APIs, paid services or browser-specific checks.
- **Upstream evidence:** [Mozilla bug 2081197](https://bugzilla.mozilla.org/show_bug.cgi?id=2081197) describes cancellation leaving speech active, no terminal events and later speech not starting on macOS 27.0.1. The report uses Firefox 157 and Samantha; our reproduction uses Playwright Firefox 159 and Kyoko on the same OS version. The page is UNCONFIRMED and distinguishes the click-noise discussion from the event-sequence investigation. These are closely matching symptoms, **not proof of an identical internal cause**. No audible noise or engine-level root cause was established here.
- **Finding/correction:** previous handling depended entirely on thrown errors/start/end/error events, so an engine that emitted nothing could wait forever. `speech.ts` now keeps one **12-second total request deadline**, including startup. Completion, error, cancellation, replacement and unmount clear it. Request tokens also reject an already-queued old timeout callback. Timeout invalidates callbacks before attempting native cancellation, closes the talking state and stops further native speech requests/cancellation attempts from that speaker for the page visit. No automatic retry, queue or persistent preference is added. Reload creates a fresh speaker; it is not claimed to repair the browser.
- **Accessible recovery:** `useLearning.ts` reports startup and announces through the existing `role=status`: “Audio isn't responding in this browser. Try another browser for audio. You can still read and practise here.” Later Listen clicks repeat guidance without submitting more utterances. Reading/reveal, favourites, navigation and conversation practice remain available. A slow engine exceeding the deadline intentionally receives the same fallback.
- **Changed files this turn:** `src/website/speech.ts`, `speech.test.ts`, `useLearning.ts`, `FakeFluent.stories.tsx`, `scripts/verify-fake-fluent.mjs`, this log and ROADMAP. No CSS/artwork/font/curriculum/shared-library/exploration/package/lockfile change. Browser Docs explain the deadline and native Firefox limit.
- **Targeted tests:** eight additional Node cases cover never-starting/never-ending speech, exact total deadline, terminal-event cleanup, synchronous completion/failure, cancellation/replacement, already-queued stale timeout callbacks, late events and no later utterances after timeout. Three added stories cover accessible recovery before/after start, non-audio learning after failure, and cancelled deadlines not affecting newer content. Stories accelerate only the watchdog; Node fake-clock tests assert the real 12,000 ms setting. **15 website stories passed in Chromium, Firefox and WebKit**. Production checks use the actual 12-second deadline for both never-starting and never-ending engines in all three browsers.
- **Fresh quality gates:** lint before/after builds and final reruns, standalone TypeScript, production build and Storybook build passed. Full tests and coverage: **31 files / 117 tests passed**. Overall statements/branches/functions/lines **95.71/90.96/96.55/98.13%**; website **95.12/90.27/95.94/98.03%**. The full suite was rerun after adding the explicit already-queued timeout regression; no product changes followed the builds. Actual CI workflow inspected and unchanged; no remote run.
- **Production browser matrix:** each engine passed **1,103 layout/interaction/simulated-failure assertions**, including all 40 phrases at six widths, fonts/macrons, all four earlier corrections and actual-timing watchdog recovery. Chromium/WebKit also passed native start/end/cancel/replay, **1,106 assertions each, exit 0**. All **12** approved-reference comparisons (four per engine) were **0.000% changed pixels**; screenshots remain in OS temp.
- **Firefox native gate remains FAILED (exit 1):** natural speech completed; cancellation still left `speaking=true`, and the next request stayed pending. After the 12-second deadline the real page announced recovery, closed its mouth and cleared the queued pending request, while the native `speaking` flag remained true. Native request count was **3 before and 3 after three extra Listen clicks**. The script asserts graceful fallback, then still asserts the original cancellation/replay condition and fails it. **No gate was removed, bypassed or weakened; no Firefox-engine fix is claimed.**
- **Supported capabilities:** Chromium and Playwright WebKit: tested learning interactions and device speech lifecycle. Firefox: tested full non-audio learning plus bounded audio fallback; first playback may work, audio after interruption is unreliable on this tested environment. Retail Firefox, other OS/device voice combinations, physical iOS Safari, physical mobile devices and manual screen-reader/pronunciation checks remain unverified. Playwright WebKit is not physical iOS Safari.
- **Preservation/security:** pre-session hashes verify all explorations/frozen content, five private recordings, artwork/fonts/curriculum, ignore rules and package/lockfile unchanged. All **11 frozen hashes matched**; original/refined regressions passed **190/209** and curriculum **1,344**. Recordings remain ignored and absent from index/staging/reachable history and both builds; Desktop/archive original hashes match. No build recording references or common secret-pattern matches. Production audit **0 findings, exit 0**; full audit **2 known moderate development entries, exit 1**; DEPENDENCY_REVIEW.md preserved. **Historical intermittent curriculum failure remains open and unexplained**, with diagnostics intact.
- **Commit recommendation:** the existing explicit `/private/tmp/fake-fluent-recommended-commit.txt` allowlist still contains **183 existing files**, including these changes, production tests/fonts/OFL notices, approval/reference evidence and the three frozen reference dependencies. Excludes private recordings, Swift experiments, unrelated old exploration assets, build/coverage/dependency caches and OS-temp artifacts. Nothing staged or deleted.
- **Execution:** first recorded **09:34:07 UTC**, 4 December 2026; final verification recorded **09:44:44 UTC** (20:44 Melbourne). Active/wait split and exact permission-dialog count unrecorded. Existing browser/network execution required approved escalation; no installation this turn. No failed product/test checks beyond the intentionally retained native Firefox gate. Standard empty-MDX/large Storybook chunk warnings and expected archived-preview 404/fallback diagnostics remain. Human design correction rounds **0**; final human acceptance pending. Next: review the stated Firefox reading-first capability and recovery message, plus retail-browser/device/pronunciation checks, then decide release approval. No commit, push or deployment without instruction.

## FAKE FLUENT — final cross-browser verification, 4 December 2026

**Current task: verification complete; final human approval is on hold for the confirmed Playwright Firefox native-speech cancellation/replay failure. No commit, push or deployment.**

- **Authorisation:** the owner accepted the four targeted corrections and approved installing Firefox/WebKit binaries for the existing Playwright version. Installed Firefox 159.0 (revision 1572) and WebKit 27.2 (revision 2388), using Playwright **1.65.1**. Chromium is 159.0.8154.6. Host: macOS 27.0.1, build 26A434. No npm install/update, package or lockfile change.
- **Scope/files:** extended only `scripts/verify-fake-fluent.mjs`, and updated this record/ROADMAP. No application source, CSS, curriculum, artwork, fonts, shared API, exploration or recording change (pre-session SHA-256 snapshot verified). The script now accepts `--browser=chromium|firefox|webkit`, checks kana as well as romaji, exercises simulated failure modes, and makes native cancellation/replay a separate failing gate. Screenshots and temporary browser-test configs stay in OS temp.
- **Fresh quality gates:** lint before/after builds and final rerun, standalone TypeScript, production build and Storybook build passed. Standard full tests and coverage: **31 files / 106 tests passed**. Overall statements/branches/functions/lines **95.25/90.68/95.61/97.71%**; website **94.38/89.80/94.44/97.35%**. Targeted website stories, including all four corrections and unmount cleanup: **12/12 passed in Firefox and 12/12 in WebKit**, using temporary configs; Chromium covered by the standard suite. Actual CI workflow inspected: still Chromium-only, no remote run and no workflow changes.
- **Production matrix:** **1,091 layout/interaction/simulated-failure assertions passed in each engine**. All 40 phrases at 320/375/390/768/1024/1440px (720 phrase/viewport states total), readable kana/romaji, no horizontal overflow, Pull/Listen/Eat, Quick persistence, favourite migration/storage, all practice scenes, keyboard/focus, normal/reduced motion, stale timers and speech events passed. Chromium/WebKit native speech gates also passed, **1,094 assertions each, exit 0**. Firefox's stronger native gate **failed, exit 1**; do not describe all browser gates as green.
- **Visual/fonts:** desktop/mobile wrapped/revealed compared to `curriculum-wakaranai` separately in each engine: **all 12 comparisons 0.000% changed pixels**. Chromium CDP confirmed actual Figtree and Zen Maru Gothic rendering. Firefox/WebKit checked requested CSS families, loaded FontFace objects, raster independence from serif/monospace fallbacks, and distinctness from deliberate fallback rendering. These are raster/font-loading evidence, not CDP font-name evidence. FontTools was unavailable; no package was installed. Macron phrases are included in the full set. No new human visual acceptance is claimed.
- **Confirmed compatibility issue (release gate):** Playwright Firefox with the real local Kyoko voice completes an initial utterance, but cancellation during the next utterance leaves `speaking=true` without end/error; subsequent playback remains `pending=true` without starting. The page correctly clears its status/mouth and calls native cancel. Reproduced in headless and headed Playwright Firefox after waiting 5.5 seconds, and with the raw speech API outside React/app code. The final scripted run completed its first native utterance, then failed both cancellation settlement and replay completion. Integration: `src/website/speech.ts` lines 32–34, 43 and 52; failing gate: `scripts/verify-fake-fluent.mjs` native speech section. **No workaround or application change made.** Confirm in retail Firefox on the intended OS before deciding supported audio behaviour or approving a fix. No source-level cause or audible-output conclusion is established by these observations.
- **Native versus simulated:** Chromium and WebKit emitted real start/end events, stopped active playback and completed subsequent playback. Firefox's initial real playback completed, but its cancel/replay failed as above. Engine event observation forwards to the native API and does not synthesize results. Simulated unsupported/no-Japanese-voice/thrown-error/error-event handling passed in all engines. No new human pronunciation verification, no recording/capture/export of generated system speech. Playwright WebKit is **not physical iOS Safari verification**.
- **Baselines/privacy:** curriculum regression passed **1,344 assertions**, original/refined checks **190/209**, all **11 frozen hashes matched**. All five private recordings are still present, byte-identical and ignored, absent from index/staging/reachable Git history. Desktop/archive originals have matching SHA-256. Both build outputs contain no audio files or private-recording references. Root-repository common secret-pattern scan found no matches. Production output has no exploration payload. **The historical intermittent curriculum failure remains open and unexplained**; diagnostics are retained.
- **Fresh audits:** production `npm audit --omit=dev`: **0 findings, exit 0**. Full audit: **2 moderate development entries (glob/minimatch), no high/critical, exit 1**. DEPENDENCY_REVIEW.md remains authoritative for the known risk and follow-up; no forced upgrade.
- **Repository/commit recommendation:** exact un-staged allowlist at `/private/tmp/fake-fluent-recommended-commit.txt`: **183 files**, approximately 6.6 MB. Includes `.gitignore`, production entry/website/tests/87 font files/4 OFL notices/favicon, regression script, progress/roadmap, the Claude approval/reference source and screenshots, audio COPYRIGHT text, and the three earlier phrase/hook files required by frozen hashes. Excludes every recording and Swift processing experiment, older unrelated exploration assets, node_modules, dist, storybook-static, coverage and OS-temp artifacts. Historical recording-specific curriculum checks need the private local archives and are not production CI checks. Do not use blanket staging for the entire workspace.
- **Generated assets:** dist (~1.3 MB), storybook-static (~13 MB), coverage (~864 KB), dependency caches and OS-temp screenshots/configs are verification output, not commit content. The older `explorations/fake-fluent` archive (~21 MB except the three reference dependencies) is not needed for this production commit; retained locally. Existing unused starter SVG/icon assets and stylesheet remain candidates for later scoped cleanup, not release blockers; no files deleted.
- **Retries/limits:** first WebKit production run stopped because a clicked button did not take keyboard focus; explicitly focused the numbered control before testing its scoped shortcut, then passed. An earlier lightweight native probe only checked UI clearing and exposed the Firefox state anomaly; strengthened it to active cancellation plus replay instead of accepting that pass as audio compatibility. Firefox Storybook DEBUG output included engine sandbox/cache/teardown warnings; 12 tests passed with exit 0 and production had no page errors. Two inspection commands initially used root-relative paths from the reference folder; repeated from repository root. Unexecuted: retail Firefox/Safari, physical iOS/Android, screen readers and remote CI. No claim that pronunciation or the intermittent failure is resolved.
- **Execution:** first recorded time **09:19:19 UTC** on 4 December 2026 (20:19 Melbourne); final verification recorded **09:31:25 UTC** (20:31 Melbourne). Active/wait split and exact approval-dialog count unrecorded. Browser installation and browser/network runs used approved escalated execution. Existing website-builder/ponytail guidance used, no new components or design direction. Human design correction rounds **0**. Next: human verifies Firefox cancellation/replay and physical-device/assistive-technology behaviour, then decides final release approval. No further changes, commit, push or deploy without instruction.

## FAKE FLUENT — approved review corrections, 4 December 2026

**Current task: corrections verified locally; waiting for human review. No commit, push or deployment.**

- **Authorised scope:** independent-review findings 1–4, targeted regression tests, and curriculum failure diagnostics. Preserve approved visuals, curriculum, artwork, frozen files and private recordings. No packages or browsers installed; no shared component/API change.
- **Corrections:** Eat uses a synchronous pending-timer guard and version invalidation; navigation, effective kept-deck changes, Quick-mode changes and unmount cancel it. Removing the current kept phrase stops speech and clears reveal; practice advance/restart cancels speech and focuses the new question with its scene description. Number shortcuts require focus on a numbered learning button; arrows are scoped to the rice-ball section. Native Enter, Space and Tab remain supported. Shortcut scope is explained through accessible help and the existing legend's tooltip.
- **Reuse:** existing public Button, numbered native controls, learning hook and speaker cancellation token. No new shared components or dependencies. Artwork, CSS, fonts, curriculum, storage schema, ID 55 and retired ID 51 are unchanged.
- **Tests:** three new Storybook stories cover favourite removal (multiple/empty decks), repeated playback and stale events, all practice advances/restart and resulting focus, and unmount timer/audio cleanup. Existing keyboard story now covers scoped shortcuts and native activation. Production regression adds normal/reduced-motion Eat interruptions by shelf/Previous/Kept only/deck removal, repeated Eat, focus scope, audio cancellation and all scene focus transitions.
- **Fresh verification:** lint before/after builds and final rerun, standalone TypeScript, production build and Storybook build passed. Full tests and coverage: **31 files, 106 tests passed** (focused website run: 12 stories). Overall statements/branches/functions/lines: **95.25/90.68/95.61/97.71%**; website: **94.38/89.80/94.44/97.35%**. Production Chromium regression with new targeted cases and screenshots: **843 assertions passed**. Four approved-reference comparisons (desktop/mobile, wrapped/revealed): **0.000% changed pixels**; screenshots saved in OS temp, leaving exploration screenshots unchanged.
- **Preservation:** original/refined regressions passed **190/209** assertions; all **11 frozen hashes matched**. Snapshot comparison found no exploration changes except the authorised diagnostic script. Approved curriculum matches production exactly. All five private recordings remain byte-identical and git-ignored; Desktop original and archived original hashes match. No audio in production or Storybook output, no indexed/staged/reachable-history recording files. package.json, lockfile, ignore rules, fonts and artwork match the pre-correction snapshot. No common secret-pattern matches or new repository temporary assets found.
- **Diagnostics:** curriculum regression logs active phase, completed count, last assertion, browser console errors/crashes and full caught errors; closes Chrome in finally and returns nonzero on failure. Its normal run passed **1,344 assertions**. Deliberately setting an unsafe local URL produced phase/context, the full page.goto error and exit **1**, as expected. This validates diagnostics, **not a fix for the historical intermittent failure**, whose cause remains unknown.
- **Failures/retries:** initial TypeScript check found an overloaded timer-handle type in the new unmount test; narrowed to numeric browser IDs and reran successfully. The first new production test batched two native clicks in one JavaScript task, causing its reduced-motion expectation to fail; split the actions into separate browser tasks and reran all production checks successfully. Added browser/server cleanup on regression failure; stopped only the preview process left by that failed run. A preservation inspection initially used the exploration working directory with root-relative paths; reran from the repository root and confirmed preservation. These are test/tool corrections, not human design correction rounds.
- **CI/security/limits:** actual CI workflow inspected and unchanged; no remote CI run. Known development glob/minimatch vulnerabilities remain documented in DEPENDENCY_REVIEW.md; no transitive upgrade. Existing empty-MDX and large Storybook chunk warnings remain. Firefox/WebKit executables remain absent; no screen-reader, physical-device or cross-engine validation. Speech tests are automated behaviour checks; no fresh human pronunciation approval is claimed.
- **Execution record:** first recorded time **08:51:51 UTC**; verification recorded **08:59:22 UTC**, 4 December 2026 (19:51–19:59 Melbourne). Earlier start, active/wait split and exact permission-dialog count are unrecorded. Browser runs required sandbox networking/browser execution permission. website-builder, ponytail and React guidance used; current-task MCP Button documentation reused. Human design correction rounds: **0**; final human visual/functional acceptance of corrections: **pending**.
- **Next:** human reviews the corrected production behaviour. No further changes, installation, commit, push or deployment without instruction.

## FAKE FLUENT — Stage 5 production implementation, 4 December 2026

**Current task: final human review of the production implementation. Not committed, pushed or deployed.**

### Approval record
- **4 December 2026, final human approval** by the project owner (qualified Japanese teacher): the curriculum v2 with わからない, the audio, the refined One Rice Ball design and its learning interactions. Pronunciation and voice consistency of わからない were verified by ear.
- **Earlier approvals:**
  - creative direction: A, One Rice Ball
  - refined design, then frozen
  - curriculum v2 and the English edits
  - Figtree romaji typography exception
  - 39/40 audio pass
- **Rejected along the way:** わかんない in the device voice, the kanji speech input, the owner's recording (natural, but an inconsistent voice), and processed variants A, B and C. Their records are in explorations/claude-fake-fluent/AUDIO-CHECKLIST.md.
- **Human design correction rounds during Stage 5:** 0.

### Implementation
- **Location:** `src/website/`, with `src/main.tsx` now rendering FAKE FLUENT. The showcase `App.tsx` and its story are unchanged, and no shared component or API changed.
- **Modules:**
  - `curriculum.ts`: the 40 approved phrases, groups, challenges and retired IDs. ID 55 is わからない; ID 51 is retired permanently.
  - `storage.ts`: favourites and Quick mode. Legacy keys migrate by exact ID only, so 51 never becomes 55. Unreadable data is reported and not silently replaced. Blocked storage is handled.
  - `speech.ts`: browser speech at rate 0.88 from the displayed kana. One utterance at a time; a token ignores stale events. Handles unsupported speech, no Japanese voice and engine errors.
  - `useLearning.ts`: navigation, reveal, romaji and favourites, plus the speech wiring.
  - Presentation: `RiceBall.tsx` (artwork), `packaging.ts` (flavours, moods, tally), `PhraseStack.tsx`, `Practice.tsx` and the `FakeFluent.tsx` page.
- **Reuse:** the public `Button`, through `src/components`, for practice options, Listen and Next. Native buttons are styled locally for the approved tactile controls.
- **Styles:** semantic tokens are not forced onto the approved palette, which keeps its own scoped variables. `fake-fluent.css` consolidates the four prototype stylesheets in their original cascade order.
- **Mouth sync:** the mouth now opens on the utterance `start` event rather than at the click.
- **Fonts:** self-hosted from Google Fonts subsets.
  - Families: Dela Gothic One 400, Figtree 700 (romaji exception), Zen Kaku Gothic New 400/700/900 and Zen Maru Gothic 700.
  - Only the 87 unicode-range subsets covering characters the app renders are kept (984 KB on disk). Browsers load only the subsets a page needs.
  - All are SIL OFL 1.1; the licence texts ship in `public/fonts/`.
  - The page makes no third-party requests.
- **Page:** title, description, theme-colour, `color-scheme`, a new original favicon (`public/fake-fluent-icon.svg`) and a `noscript` message.
- **Private recordings:** `.gitignore` now excludes `explorations/claude-fake-fluent/audio/**/*.m4a`. The files stay locally as archives, and `audio/COPYRIGHT.md` remains. The production build contains no audio.

### Verification (fresh, local)
- **Quality gates:**
  - `npm run lint` passed, before and after the builds.
  - `tsc -b` passed.
  - `npm test`: **31 files, 103 tests passed.** This includes 26 new Node logic tests and 9 new Storybook interaction stories with axe `a11y: error`.
  - `npm run test:coverage`: same results. All files 95.25% statements, 97.62% lines; `src/website` 94.3% statements, 97.17% lines.
  - `npm run build` passed; `dist` is 1.3 MB. `npm run build-storybook` passed. `git diff --check` passed.
- **Production browser regression:** `scripts/verify-fake-fluent.mjs --shots` passed **801 assertions** in Chromium against `vite preview`. It covers:
  - the build: no audio or exploration files, local fonts with OFL texts, no Google URLs, metadata
  - all 40 phrases × 6 widths: fit, kana on one line, readable sizes, romaji drawn only in Figtree (checked through DevTools)
  - each phrase speaks its kana; no overflow
  - the mouth opens on start and closes on end
  - navigation silences speech
  - Eat under 600 ms with motion on
  - modifier keys are ignored
  - Quick mode persists
  - favourites migration (0 and 55 kept, 51 dropped; legacy key untouched) and unreadable storage
  - all three practice scenes
  - no errors or external requests
- **Visual comparison** with the approved reference (curriculum-wakaranai.html) at 1440×900 and 390×844, wrapped and revealed: **0.000% of pixels differ.** The detector was sanity-checked on different states (85% differ). Screenshots are at `explorations/claude-fake-fluent/previews/production-*.png`.
- **Exploration baselines:** verify (190), verify-refined (209) and verify-curriculum (1,344) passed. `approved-refined.sha256`: all OK.
- **Retries:**
  - Story selectors were too broad or too strict: a duplicate "See you!" name, a counter text split across nodes, and the counter format.
  - `toBeVisible` was replaced during entry animations.
  - The logo `aria-label` caused an axe label/content mismatch and was removed.
  - TypeScript `erasableSyntaxOnly` rejected parameter properties in test fakes.
  - The verify script decoded a URL path wrongly.
  - verify-curriculum failed once with no assertion output and passed on an immediate rerun. Treat it as intermittent.
- **Not run or not verified:**
  - Firefox and WebKit: the Playwright browsers are not installed, and installing them needs approval. The Safari and Firefox apps exist but were not automated.
  - Screen readers and physical mobile devices.
  - Remote CI.
  - Storybook MCP was not used this session; APIs were checked in source.

### Lessons learned
- Approving content and audio before production prevented rework. A phrase choice solved the voice inconsistency that audio processing could not.
- Check licences early: macOS system voices cannot be redistributed, which ruled out generated clips straight away.
- Prototype duplication kept review isolated. Production consolidates it by injecting storage and speech, which also made the logic testable in Node and Storybook.
- Verify glyphs by the font actually drawn (DevTools platform fonts), not by CSS. Measure line wrapping by text line boxes, not element height. Wait for servers to be ready before driving them.
- **Timing:** Stage 5 ran from about 07:20 to 08:30 UTC on 4 December 2026 (approximate). The active/waiting split was not recorded.

### Next
The owner reviews production at `npm run dev` or `npm run preview`. Optionally approve installing the Playwright Firefox and WebKit browsers. Then commit (suggested message: `feat: FAKE FLUENT One Rice Ball production app`), push and run remote CI.

## FAKE FLUENT — わからない candidate preview, 4 December 2026

**Current task: the owner listens to the わからない candidate. Production implementation not started.**

- **Pass 4 (owner):** variations A, B and C were rejected, and voice processing has stopped.
- **Candidate:** `content-v2-wakaranai.ts` replaces only ID 51 with わからない.
  - It gets **new ID 55**, because it is a different expression. ID 51 is retired and not reused.
  - Romaji: Wakaranai. The note is updated. The English ("I don't understand.") and the joke are unchanged.
  - Audio is device speech, like the other 39 phrases.
- **New files:** `curriculum-wakaranai.html` and `.tsx`. The candidate has its own favourites key, seeded from v2, so 51 is not carried over and the v2 key is untouched.
- **Code changes:**
  - `CurriculumPreview.tsx` now exports `createPreview(content)`, so both previews share one component. The design and interactions are unchanged.
  - The owner's recording moved from the content layer to the v2 entry (`curriculum.tsx`), so the candidate bundle has no audio. `content-v2.ts` now holds text data only.
- **Fresh checks:**
  - 1,344 curriculum assertions passed, including the new candidate checks:
    - data: same 39 objects, 51 retired, 55 new and not in v1 or v2
    - display and note
    - device speech, with no clip requested
    - fits on one line at six widths
    - favourites isolation
  - verify-refined (209) and verify (190) passed.
  - Lint, `tsc -b`, the strict type check (three entries) and the frozen hashes passed.
  - **Four-entry build:** only the v2 entry's chunks reference the m4a. The built candidate, served locally, speaks わからない。, the mouth is synced, and there are no media requests or errors.
  - A first served-build check timed out because the local server was still starting. It passed on retry.
- **Unchanged:** all recordings and the original are preserved, with hashes unchanged.
- **Not verified:** how わからない sounds (owner listening, pass 5).
- No packages, commit, push or deploy.

## FAKE FLUENT — わかんない voice-consistency variations, 4 December 2026

**Current task: owner chooses A, B or C, or keeps the current clip. Production implementation not started.**

- **Owner feedback:** the recording's pronunciation is natural, but its voice differs from the other 39 phrases.
- **Analysis** against a local Kyoko stand-in, not stored in the project:
  - Pitch is already similar (222 Hz vs 206 Hz).
  - The recording is darker (centroid 290 Hz vs 490 Hz), with more lows and about 10 dB less 3–8 kHz presence.
  - It is slightly slower.
  - It is less peaky, so no compression is needed.
- **Variations:** rendered with built-in AVAudioUnitTimePitch and AVAudioUnitEQ from the untouched original, then level-matched. No new tools were installed and no Apple voice was used.
  - A: subtle, EQ only.
  - B: moderate, EQ, −60 cents, ×1.05. Closest measured match.
  - C: stronger, EQ with top roll-off, −120 cents, ×1.10.
- **Comparison page:** `voice-compare.html` plays the device voice for たぶん and ちょっとまって, the original, the current clip and A, B and C, each with an in-context sequence. Checked in Chrome: all 5 clips decode, the context sequence runs, no overflow at 390 px, no errors.
- **Unchanged:** the app still plays the current clip (hash unchanged). The original on the Desktop is unchanged. The other 39 phrases and the design are untouched.
- **Checks:** 1,287 curriculum assertions, lint and frozen hashes all passed.
- **Limitations:** no true formant shift; EQ approximates timbre; room noise rises with gain; the stand-in may differ from the browser voice.
- No packages, commit, push or deploy.

## FAKE FLUENT — owner recording for わかんない, 4 December 2026

**Current task: owner listening approval of ID 51 (pass 3). Production implementation not started.**

- **The recording:**
  - The owner supplied `~/Desktop/51-wakannai.m4a.m4a`, saved with a doubled extension. It is still unchanged on the Desktop (SHA-256 checked).
  - An identical copy is at `audio/source/51-wakannai.original.m4a`.
  - The processed clip is at `audio/51-wakannai.m4a`: trimmed 0.30–1.30 s, 40 ms fade-in, 120 ms fade-out, DC removed, fixed +12.8 dB gain, AAC.
  - Speech RMS is matched to the Kyoko stand-in at −23.5 dBFS, peak −13 dBFS. No noise reduction or compression.
- **Rights:** copyright © 2026 the project owner, all rights reserved. Permission granted for use in FAKE FLUENT, including commercial use and distribution. No open-source licence. Documented in `audio/COPYRIGHT.md` and AUDIO-CHECKLIST.md.
- **Build compatibility:** `content-v2.ts` now refers to the clip with `new URL(..., import.meta.url)`, so Vite emits it as a hashed asset. The original is not bundled.
- **Fresh checks:**
  - **Curriculum:** 1,287 assertions passed, now run in Google Chrome so the real AAC clip decodes. They cover:
    - the real clip plays and lasts about 1.0 s
    - the mouth opens while it plays and closes when it ends
    - repeated presses don't overlap
    - navigation stops the clip
    - a missing file falls back to device speech
    - the other 39 phrases are unchanged
  - **Production build:** I served the built output locally. The clip was served with status 200 (`audio/mp4a-latm`) and played for 1.05 s, the mouth was synced and there were no page errors.
  - verify-refined (209) and verify (190) passed.
  - Lint, `tsc -b`, the strict type check and the frozen hashes passed.
  - Not run: full `npm test`, coverage, and the production and Storybook builds of the repository app.
- **Not verified:** perceived loudness compared with the browser voice the owner used. That needs the owner's ear.
- No packages, commit, push or deploy.
- **Time:** start ~03:50 UTC; finish 04:15 UTC (approx.).

## FAKE FLUENT — recorded clip for わかんない, 4 December 2026

**Current task: the owner supplies and approves a recording of ID 51. Production implementation not started.**

- **Pass 2 (owner):** the kanji speech input 分かんない。 still sounded unnatural. That fix was rejected and removed.
- **Local voice investigation:**
  - macOS Kyoko produces わかんない。 with no measurable gap.
  - However, the macOS SLA §F limits System Voices to personal, non-commercial use and forbids recording, publishing or redistribution. Generated audio is therefore unsuitable for the project.
  - Two diagnostic samples are kept outside the repository only, in the scratchpad.
  - No paid or external services were used.
- **Recorded-clip playback for ID 51 only:**
  - `content-v2.ts` gains an optional `audio` path, set only on ID 51.
  - The preview hook plays the clip with one playback at a time. A token guard ignores stale end and error events.
  - The mouth opens on the `playing` event and closes on `ended`.
  - Navigation and other phrases stop the clip.
  - A missing or broken file falls back to device speech.
  - The other 39 phrases keep device speech; only stale-callback protection was added.
  - The displayed kana, romaji, English and ID are unchanged, and the frozen files are untouched.
- **Waiting on the owner:** the recording at `audio/51-wakannai.m4a`, plus licence confirmation. Recording steps and a source/licence record are in AUDIO-CHECKLIST.md.
- **Fresh checks:**
  - 1,286 curriculum assertions passed. They use a generated test tone, not speech, and cover:
    - the clip plays instead of device speech
    - the mouth opens while it plays and closes when it ends
    - repeated presses never overlap
    - navigation stops the clip
    - switching to device speech still works
    - a missing file falls back to device speech
    - the other 39 phrases still speak their kana
  - verify-refined (209) and verify (190) passed.
  - Lint, `tsc -b`, the strict type check, the three-entry build and the frozen hashes passed.
  - Not run: full `npm test`, coverage, and the production and Storybook builds.
- **Production note:** the Vite build does not copy `audio/`. Production must serve the clip as a static asset.
- **Not verified:** audio quality. Only the owner's listening counts.
- No packages, commit, push or deploy.
- **Time:** start ~03:31 UTC; finish 03:40 UTC (approx.).

## FAKE FLUENT — わかんない audio correction, 4 December 2026

**Current task: the owner re-listens to ID 51. Production implementation not started.**

- **Human listening pass 1 (owner):** 39 of 40 phrases acceptable. わかんない (ID 51) sounded like "わ、かんない", with an unnatural pause. The device, browser and voice were not recorded.
- **Investigation:**
  - The input was the displayed kana. The rate (0.88) and voice choice (first `ja` voice) are global.
  - Waveform silence analysis of macOS `say -v Kyoko` showed no gap over 50 ms for any spelling, so the fault is specific to the voice used. No other Japanese voices are installed locally, and I could not listen myself.
  - Likely cause: the engine's word analysis splits the hiragana after わ.
- **Targeted fix:**
  - Added an optional, never-displayed `speech` field to the v2 content type. ID 51 alone speaks `分かんない。`: same word, same reading, with the kanji anchoring 分かる.
  - The displayed kana, romaji, English, ID, voice and rate are unchanged. わからない was not used.
  - The other 39 phrases are unchanged, and a check asserts each one still speaks exactly its displayed kana.
- **AUDIO-CHECKLIST.md:** records the pass 1 results, the investigation and the fix. Pass 2 (re-listen to ID 51) is pending.
- **Fresh checks:**
  - 1,273 curriculum assertions passed, now including the speech input and displayed kana for all 40 phrases, plus verify-refined (209) and verify (190).
  - Lint, `tsc -b`, the strict exploration type check and the isolated three-entry build passed.
  - Frozen hashes: all OK.
  - Not run: full `npm test`, coverage, and the production and Storybook builds (no `src` change).
- **Audio quality is not verified by automated checks.** Only the owner's listening counts.
- No packages, commit, push or deploy.
- **Time:** start ~03:05 UTC; finish 03:30 UTC (approx.).

## FAKE FLUENT — curriculum v2 final adjustments, 4 December 2026

**Current task: final human approval of curriculum v2. Production implementation not started.**

- **Owner decisions:** いいなあ is now "Lucky you!" and たぶん is "Probably.". まあまあ "Not bad.", まじで "Seriously?" and めんどくさい "What a pain." are kept; slang is retained as part of the brand personality. The usage notes are kept, with two trimmed so they don't repeat the new English.
- **Approved typography exception (educational accuracy, not a redesign):**
  - Romaji in the preview now uses Figtree 700, via a one-rule `curriculum.css` and the existing Google Fonts request.
  - Figtree is licensed under SIL OFL 1.1, checked in google/fonts METADATA.pb and OFL.txt. No package was added.
  - The hiragana font, sizes, colours and layout are unchanged, and the frozen files are untouched (`shasum -c` all OK).
  - It was chosen from 7 rendered candidates because it has native ā and ō and matching proportions.
- **Glyph verification:**
  - Chrome DevTools reports Figtree as the only font drawing the romaji for all 40 phrases at 320, 375, 390, 768, 1024 and 1440 px, and in the practice choices.
  - The 10 macron phrases at every width were inspected visually (contact sheet, plus a 4× zoom).
- **Audio:** added `AUDIO-CHECKLIST.md`, a manual checklist for all 40 phrases covering naturalness, vowel length, rhythm and intonation. Listening has **not been done**. The automated checks only prove that the kana is sent to a stubbed voice.
- **Fresh checks:**
  - 1,192 curriculum assertions passed, plus verify-refined (209) and verify (190).
  - Lint, `tsc -b`, the strict exploration type check and the isolated three-entry preview build passed.
  - Not run: full `npm test`, coverage, and the production and Storybook builds (no `src` change).
- **Not verified:** Safari, iOS and Firefox rendering; the audio itself.
- **Unchanged:** stable IDs, favourites migration and the approved interactions.
- No packages, commit, push or deploy. Human design correction rounds: 0. Typography exception approved by the owner.
- **Time:** start 2026-12-04 ~02:25 UTC; finish 02:50 UTC (approx.).

## FAKE FLUENT — curriculum v2 content layer, 4 December 2026

**Current task: final human content approval of curriculum v2.** Production implementation has not started.

- The user completed the educational review and agreed a simpler curriculum: 40 casual phrases for friends in four groups (Hello & Goodbye, Fake a Conversation, Feel Something, Survive the Conversation). [CURRICULUM-V2.md](../explorations/claude-fake-fluent/CURRICULUM-V2.md).
- **Content layer:** `content-v2.ts` is separate and versioned, and the v1 data is unchanged. IDs are stable:
  - 25 unchanged expressions keep their v1 IDs.
  - 15 new expressions use IDs 40–54. This includes わかんない and もういっかい, which replace different Japanese.
  - The 15 dropped v1 IDs are retired.
  - Preview favourites use a new v2 key, seeded from v1 and filtered to IDs that still exist. The v1 key is read only.
- **Content changes:**
  - Notes and jokes are written for all 40 phrases. The v1 humour is preserved where the phrase was kept.
  - Every CONTENT-REVIEW finding is addressed.
  - The three challenges are updated. Correct feedback shows kana and romaji, and the wrong-answer text is "Not this one…".
  - One deviation from the brief, for approval: まあまあ is glossed "Not bad." instead of "Pretty good.".
- **Preview:** `curriculum.html` and `CurriculumPreview.tsx` copy the frozen component with the data swapped. The design and interaction model are unchanged, and no features were added.
- **Fresh checks:**
  - **950 curriculum assertions** passed in Chromium:
    - frozen hashes
    - data integrity: hiragana only, romaji form, ID stability, challenge IDs
    - reveal, audio and practice feedback
    - all 40 phrases fit on the seaweed, with kana on one line, at 320, 375, 390, 768, 1024 and 1440 px
    - favourites migration
  - verify-refined (209) and verify (190) still pass.
  - Repository lint, `tsc -b`, the strict exploration type check and an isolated three-entry Vite build passed.
  - `shasum -c` on `approved-refined.sha256`: all OK.
- **Retries:**
  - The single-line kana check first used element height. That was inflated by mixed-font line boxes and gave false failures. It was replaced with a text-range line count, which was confirmed to detect a real wrap in v1.
  - An `await` precedence slip in the test was fixed.
  - The tagline was shortened to "Casual Japanese for friends" after the mobile screenshot showed it wrapping onto three lines.
- **Concern found (pre-existing in the approved design):** Zen Kaku Gothic New lacks precomposed ā and ō, so romaji macrons render misplaced. It is confirmed in the approved `refined.html` too. It is not fixed, because the design is frozen; a font fix is proposed for production.
- **Not verified:** audible intonation and pitch; Safari and Firefox rendering.
- **Not run:** full `npm test`, coverage, and the production and Storybook builds (no `src` change).
- No packages, commit, push or deploy. Human design correction rounds: 0.
- **Time:** start 2026-12-04 ~01:00 UTC; finish 02:20 UTC (approx.).

## FAKE FLUENT — refined A approved; Stage 4 content review, 4 December 2026

**Current task: human educational content review. Production implementation not started.**

- **Creative-direction approval:** the user reviewed refined A (One Rice Ball) on desktop and mobile, including audio, readability, repeated interactions and Quick mode, and approved the design.
- **Freeze:** the visual design and interaction model are frozen. `explorations/claude-fake-fluent/approved-refined.sha256` records 11 SHA-256 hashes covering:
  - the refined entry files and components
  - the shared kit and CSS
  - the round-two and original phrase data, and `useLearning.ts`

  Fresh `shasum -c`: all OK. Final visual acceptance of the production implementation is still to come.
- **Stage 4 review:** added [CONTENT-REVIEW.md](../explorations/claude-fake-fluent/CONTENT-REVIEW.md). It contains:
  - the effective 40 phrases (ID, English, hiragana, Hepburn romaji, usage, humour), extracted by script from the round-two data
  - the 5 round-two note overrides
  - the 3 challenges with their choices, answers and feedback
  - findings: high for なるほど and しらない; medium for うそ, げんき as "How are you?", the narrowed あつい note, register labelling, unspaced long kana and pitch/intonation from kana-only speech; low for romaji word division and copy polish
  - separate suggested improvements
- **Phrase data:** not modified. All suggestions are unapplied. No katakana is needed.
- **Not verified:** audible pitch and intonation; native-speaker or teacher judgement (pending owner review).
- **Not run:** lint, type checks and builds, because only docs and a hash list were added. No packages, commit, push or deploy. Human design correction rounds: 0.
- **Time:** start 2026-12-04 00:45 UTC (approx.); finish 00:55 UTC (approx.).

## FAKE FLUENT — A One Rice Ball refined, 4 December 2026

**Current task: human review of refined A beside the unchanged baseline.** The user selected A (creative direction chosen; refinement not yet approved). Production implementation not started. [README section](../explorations/claude-fake-fluent/README.md#a-refined--4-december-2026).

- Separate refined.html entry, OnigiriRefined.tsx, override layer onigiri-refined.css, RiceCompare.tsx, verify-refined.mjs. Baseline files match their pre-refinement SHA-256 hashes (12/12, including the onigiri preview PNGs).
- Added four flavour colourways, phrase-matched facial expressions, Zen Maru Gothic kana with larger upright romaji, a faster eat loop (~340ms), an optional remembered quick mode, keys 1/2/3/←/→ and a humorous eaten tally. Content, ritual, controls and humour preserved.
- Fresh checks: **209 refined assertions** (baseline hashes, reveal/romaji/audio/sticker/eat, keys, quick mode and persistence, shelf, practice, all 40 phrases fitting the seaweed at 320/390px with kana ≥17px and romaji ≥14px, five widths, eat <600ms with motion, comparison, untouched original route) and **190 original assertions** passed in Chromium. Repository lint, tsc -b, strict exploration type check and a two-entry isolated Vite build passed. Full tests/coverage, production and Storybook builds not rerun (no src change); no remote CI.
- Retries: skip-link Tab assertion depended on the browser's click focus start point (replaced with a DOM-order check); long phrases overflowed the seaweed at 320px (tighter leading); short これ、なに？ wrapped (smaller short-phrase size); first flavour shifted so No. 08 stays salmon; reduced-motion reveal delay removed. Human design correction rounds this task: 0. Audible audio, screen readers, non-Chromium and teacher review unverified. No packages, commit, push or deploy.
- Start **2026-12-03 22:55:36 UTC**; finish **23:03 UTC** (approx.; dev server on 5180).

## FAKE FLUENT — Claude explorations A–C, 3 December 2026

**Current task: human creative review of three new concepts by Claude.** No direction approved; Codex explorations A–G untouched. [README and preview URLs](../explorations/claude-fake-fluent/README.md).

- New, isolated in explorations/claude-fake-fluent: A One Rice Ball (konbini onigiri, numbered pull-tab ritual), B The Lift (Shōwa department-store elevator, 40 floors/7 departments, doors as reveal), C The Daily Fake (tear-off calendar, torn-page pile, circled days). Comparison page shows live scaled desktop (1440) and mobile (390) previews.
- Same 40 phrases and learning behaviour reused read-only from round-two phrases.ts/useLearning.ts (hiragana → default romaji → English, audio, favourites, three-scene practice). Public Button reused in practice; tactile controls are local native buttons. Original SVG/CSS art; Google Fonts with fallbacks. Storybook MCP unavailable this session; Button API verified in source.
- Fresh checks: **190 Chromium assertions passed** (verify.mjs; all 40 phrases fit at 320px; five widths; reduced motion; speech stubbed). Repository lint, tsc -b, strict exploration type check and isolated Vite build passed. Full tests/coverage, production and Storybook builds **not rerun** (no src change). No remote CI.
- Retries: duplicate floor accessible names broke a locator (renamed remembered-floor buttons); low-specificity fix for invisible Tear button text; indicator truncation and calendar shadow/heading self-review fixes. Human design correction rounds: 0. Audible output, screen readers, non-Chromium and teacher review unverified. No packages, commit, push or deploy.
- Start **2026-12-03 10:35:07 UTC**; finish **10:47:36 UTC** (dev server left running on port 5180).

## FAKE FLUENT — beginner speaking presentation, 3 December 2026

**Current task completed: apply beginner-friendly presentation to D–G only.** Creative approval remains pending; A–C and production source remain preserved. [Updated prototypes and policy](../explorations/fake-fluent/README.md).

- Added an exploration-local kana presentation of the same 40 expressions with stable IDs. Revealed phrases, live product labels and practice options use one component: hiragana → default Hepburn romaji → short English. Romaji on/off controls all three surfaces together. No current phrase needs katakana; the renderer preserves supplied kana rather than converting scripts automatically.
- Removed unexplained Japanese from brief usage notes and answer feedback; jokes remain separate under AN ASIDE. Phrase audio now uses kana; conversation choices each have their own Japanese Listen button. G's actual live package labels carry the language stack; high-contrast paper labels preserve readability.
- Fresh checks: **1,024 Chromium assertions passed** across seven routes; all 40 expressions in each new world checked at 320px for no kanji, romaji below Japanese, English and fit. Default/hide/restore romaji across surfaces, audio feedback, existing navigation/favourites/challenge flows and A–C hashes checked. Five widths verified; desktop/mobile/revealed-mobile previews and seven-world comparison refreshed and visually reviewed.
- Fresh repository lint before/after isolated build, repository tsc -b, strict exploration type check and isolated Vite build passed. Full starter tests/coverage and production/Storybook builds were **not rerun**; the passing 68-test round-two results below remain an earlier baseline. Source/CI/API preservation checked separately; no remote CI run.
- Reused public Button and existing local controls; no shared API, production src, package or artwork changes. Storybook Docs/source already verified for the unchanged API. No new dependencies, commit, push or deployment. Modified-Hepburn policy cross-checked with the Library of Congress table linked in the exploration README; teacher review and audible output remain unverified.
- Retry: adding per-choice audio made the old broad audio-button locator ambiguous; narrowed it to the existing exact accessible name, then passed. Package-label sizing/contrast refined during self-review; no human art-direction correction or approval round added. Browser execution needed the existing sandbox permission; no product-scope approval requested.
- Start **2026-12-03 10:16:20 UTC** (21:16:20 Melbourne). Finish **2026-12-03 10:28:19 UTC** (21:28:19 Melbourne). Recorded window 11m 59s includes tools and waits; active work and permission/tool wait split unrecorded.

## FAKE FLUENT — adventurous D–G exploration, 3 December 2026

**Current priority: human creative review of seven concepts.** User preferred A/B but found A–C insufficiently strange; requested D BIG MOUTH ENERGY, E ALL YOU CAN SPEAK, F JAPANESE AFTER DARK, G QUESTIONABLE GOODS. This is **human creative correction round 1**; no production direction or final acceptance approved. [Comparison, prompts and evidence](../explorations/fake-fluent/README.md).

- Four new interactive worlds with original generated hero artwork: pop-art mouths/speech balloon, surreal restaurant/menu, retro TV/channel switching/fictional advert, live product packages/vending shelf/phrase receipt. Desktop/mobile and revealed mobile previews; seven-concept comparison. G selects four products, F selects three channels; each changes the phrase and moves focus/scroll to the result.
- Exact original 40 phrases retained. Public Button reused after native Storybook MCP discovery/Docs and source verification. New local learning hook/controls serve D–G without refactoring A–C or shared APIs. Semantic roles locally scoped; no dependency or stack changes. Imagegen/frontend-design/website-builder/ponytail applied.
- Preservation: A–C source, illustrations, stylesheet, phrase data and six preview PNGs match SHA-256 baseline; raw round-one snapshot retained. Only the exploration entry routes to new files/comparison. Production src, package files, shared exports/APIs, CI and Storybook unchanged.
- Fresh browser verification: **350 assertions passed** in Chromium; seven routes, all 40 phrases at 320px for every new world, five widths (320/375/768/1024/1440), learning interactions, channel/product selection, audio fallback/invocation, local persistence/empty/invalid storage, keyboard and challenge focus. Original routes regression-checked; all seven desktop/mobile previews loaded. Screenshots visually reviewed.
- Fresh full starter verification: lint, tsc -b, strict exploration type check, isolated exploration build, npm test (**26 files/68 tests, 9.74s**), coverage (**68 tests, 12.02s; 96.99/92.24/97.61/98.30%** statements/branches/functions/lines), production build, Storybook build and final lint passed. Existing MDX-glob/chunk warnings retained. Coverage measures starter source, not these isolated prototypes. CI YAML reviewed; no remote run.
- Technical/visual retries: D mobile headline initially overflowed at 320px; restored a three-line composition, then passed. Mobile product/channel selection initially left results off-screen; added result focus/scroll. G revealed screenshot captured focus-only skip link; normalised focus/scroll for preview capture and reran. Initial lint/type checks passed. Local server and Chromium/full-suite execution needed permission for sandbox restrictions; allowed execution used. No packages installed and no checks weakened. Storybook MCP exposes Docs only; story-instruction/preview/test tools unavailable, no stories edited.
- Four imagegen outputs copied into round-two/assets; exact prompts/provenance saved in artwork-prompts.json. Large concept PNGs total ~9.2 MB; optimisation deferred until selection. Commercial name/assets clearance, audible voice output, teacher review, non-Chromium/physical devices and full accessibility audit remain unverified. No commit/push/deploy; production implementation not started.
- Start recorded **2026-12-03 08:25:45 UTC** (19:25:45 Melbourne). Finish **2026-12-03 09:54:32 UTC** (20:54:32 Melbourne). Recorded window 1h 28m 47s includes tools and waits; active work versus permission/tool wait duration unrecorded; no productivity inference.

## FAKE FLUENT — simplified creative exploration, 3 December 2026

**Historical round-one checkpoint: three isolated prototypes awaiting review at that time.** The updated brief supersedes the earlier complex curriculum. No production direction is approved. Comparison and all evidence: [exploration README](../explorations/fake-fluent/README.md).

- Built A **Mouth off**, B **The Small Talk Club**, C **The Confidence Department** with distinct composition, typography, original SVG illustrations and English copy. Same 40 everyday phrases and simple controls in each: reveal, previous/next, random, device Japanese audio, optional readings, local favourites and a three-scene conversation challenge. Desktop/mobile previews and comparison included.
- Reused public Button, existing Tailwind and semantic-token roles; scoped visual overrides and all new application files stay in explorations/fake-fluent. No shared components/APIs, starter source, package files, CI or Storybook files changed. Documentation-only handoff changes accompany the exploration.
- Storybook MCP docs-list/Button docs-show succeeded; API/source/stories checked. Story instruction/preview/test tools referenced by MCP guidance are not exposed in this session; no stories edited. Browser checks and screenshot evidence used instead.
- Fresh verification: **109 Chromium assertions passed**, all three concepts and 320/375/768/1024/1440px widths; long Japanese checked at 320px. Eight PNGs generated and desktop/mobile screenshots visually inspected. Repository lint (before/after isolated build), repository tsc -b, separate strict exploration type check and configured isolated Vite build passed. Existing full suite/coverage, production/Storybook builds and remote CI **not run**; previous baseline remains historical. CI YAML inspected.
- Failures/retries: sandbox denied local port and Chromium startup; permission-granted retries succeeded (two initial permission requests; subsequent approved retries). Initial entry-file fast-refresh lint failed; separated App and entry, then passed. Explicit-file tsc needed TypeScript 6 ignoreConfig. Browser test fake voice was rejected by native utterance; test stub corrected. Found/fixed bureau heading overflow at 320px. Image assertion initially raced lazy loading; awaited decode. First isolated build omitted root config and emitted Tailwind warnings; reran with existing config successfully. No weakened checks or unresolved failed checks.
- Visual self-review corrections: compact mobile headings, removed decorative-arrow/text overlap, separated bureau stamp/instructions, moved illustration caption off plate border. **Human design correction rounds: 0. Creative approval and final acceptance pending.** No packages installed; no commit, push or deployment.
- Limitations: audio invocation/fallback checked with a stub, not audible output; Japanese voice availability depends on device. Teacher review, other browsers/devices, screen readers, full accessibility audit and commercial name clearance pending. Prototype content/art are original drafts. Favourites are browser-local; data may be lost if browser storage is cleared.
- Session start: **2026-12-03 04:30:56 UTC** (15:30:56 Melbourne, first recorded timestamp; initial reads preceded it). Finish: **2026-12-03 04:48:50 UTC** (15:48:50 Melbourne). Recorded window 17m 54s, including tools and waits; active work/human permission wait split unrecorded. No productivity claim.

## Inherited starter status — historical baseline

**Phases 2, 3 and 4.2 are complete. ODD BEAN and Meridian have final human approval and successful GitHub CI by user report. Approved starter refinement is implemented, with final review pending; Contemporary Art Gallery has not started.** This starter retains 16 shared components, 68 stories and 21 Docs pages. See the [latest refinement record](#approved-starter-refinement--2-december-2026) and [roadmap](ROADMAP.md).

**Stack** — React, TypeScript, Vite, Tailwind CSS v4, and Storybook. Vitest runs pure logic in Node and stories in Chromium/Playwright; V8 coverage combines relevant projects. No permanent pure logic tests exist in the starter yet.

**Phase 3.5 — Workflow Validation is complete as of 2026-11-28.** FORM & FIELD and AFTER SIGNAL passed their website trials. Independent automatic skill selection was verified in AFTER SIGNAL, and the user approved both designs. The [completion record](#completed-workflow-validation--2026-11-28) separates reported technical results, human acceptance and remaining limitations. Earlier pending statements below describe historical checkpoints.

## Shared components

The [public entry point](../src/components/index.ts) exports 16 components.

- Actions and display — Button, Card, Badge, Alert
- Form controls — Input, FormField, Checkbox, Textarea, Select, RadioGroup, Switch
- Interactive components — Dialog, Tabs, Accordion
- Layout — Container, Section

Use the [component guide](component-guide.md) and Storybook Docs for selection rules and supported props.

## Architecture decisions

- Compose shared primitives in feature code or `src/examples/`. Keep page layout and form submission logic outside shared components.
- Keep native form behaviour. FormField wraps Input. Textarea and Select use explicit labels and descriptions, RadioGroup uses native radios, and Switch uses a checkbox with switch semantics.
- Resolve colours through [semantic tokens](../README.md#design-tokens). Light and dark themes are scoped with `data-theme`. Storybook can preview either theme.
- Keep stories, component documentation, and interaction checks next to their component. The [README](../README.md#testing) lists the verification commands.
- Use `react-aria-components@1.22.1` for modal focus, tab selection, and stable disclosures. Its React and React DOM peer ranges include the installed 19.3.1 versions. Style its unstyled primitives with existing Tailwind v4 utilities. Dialog applies the trigger's theme scope to its portal. See the [component guide](component-guide.md#interactive-primitives).
- Compose Section for vertical spacing and themed backgrounds with an explicit Container for width and side gutters. Keep the page grid and links in the example.

## Latest verified tests

The user supplied these Phase 2.6 results for the design system baseline. FORM & FIELD and AFTER SIGNAL trial results are recorded separately below; they do not replace this starter's baseline.

| Check | Result |
| --- | ---: |
| Passing test files | 26 |
| Passing tests | 68 |
| Duration | 9.23 seconds |
| Statement coverage | 96.99% |
| Branch coverage | 92.24% |
| Function coverage | 97.61% |
| Line coverage | 98.30% |

## Phase 2.5C checks

- The user confirmed 25 passing files and 67 passing tests in 8.87 seconds, with 90.97% statement, 87.93% branch, 88.09% function, and 93.22% line coverage.
- ESLint passed before and after the successful production and Storybook builds during implementation. Lint passed again at final review. A fresh production build was blocked by sandbox write permissions for the Vite cache.
- The static Storybook build contains 67 stories and 21 documentation pages. The user confirmed that LandingPage displayed correctly without horizontal overflow at 320, 375, 768, 1,024, and 1,440px in both light and dark themes.

## Vite config verification

The Vite config now uses `import.meta.dirname` to locate `.storybook`. On Node.js 24.22.1, lint, the production build, and the Storybook build passed. The production build also passed with Vite's native config loader.

## Phase 2.5B verification

The user confirmed 22 passing files and 55 passing tests in 8.21 seconds, with 89.83% statement, 87.15% branch, 86.84% function, and 92.30% line coverage. The user also confirmed visual and interaction checks for Dialog, Tabs, and Accordion, including Dialog focus restoration.

## Phase 2.6 verification

- A clean `npm ci` passed in an isolated macOS directory. Node.js 24.22.1 passed lint before and after the builds, the TypeScript project check, the production build, and the Storybook build. The CI YAML was checked locally. The user confirmed that the GitHub Actions CI workflow passed.
- The user confirmed that local browser verification passed. The earlier sandbox attempt was blocked when macOS denied `bootstrap_check_in org.chromium.Chromium.MachPortRendezvousServer.<pid>` with `Permission denied (1100)`.
- `npm audit` reported four moderate entries, all on the development path `@storybook/react-vite → @joshwooding/vite-plugin-react-docgen-typescript → glob → minimatch`. The production-only audit reported zero. npm reported no automatic fix. Update Storybook when its docgen dependency supports patched versions, then repeat both audits and rebuild Storybook. See the [glob advisory](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) and [minimatch advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249).

## Phase 3.1 and 3.2

- Phase 3.1 is complete. The audit verified the Storybook 10.6.8 MCP server and four read-only calls over local HTTP. It also identified incorrect package-name imports in generated examples.
- Phase 3.2 adds project-local Codex configuration for `docs-list`, `docs-show`, and `docs-show-story`. The Storybook startup script binds to loopback, and the manifest uses repository paths for component and example imports.
- Lint, the manifest preset type check, and the Storybook build passed. The build contains 26 manifest entries with no imports from the unpublished package name. Four documentation calls passed over direct HTTP against a fresh local Storybook process. Codex 0.170.0 accepted the server URL and tool allowlist as explicit configuration values.
- An earlier sandboxed app-server check could not open its SQLite state and reported the checkout as untrusted when started with temporary SQLite state.
- The user confirmed that native Storybook MCP connected after restarting Codex while Storybook was running. All three documentation tools were available, and native component discovery and documentation checks passed. The cause of the initial connection failure is unconfirmed.

### Storybook MCP startup and troubleshooting

1. Start Storybook with `npm run storybook` and leave it running.
2. Start a fresh Codex session from the repository root.
3. Run `/mcp` and check that `storybook` is connected and lists `docs-list`, `docs-show`, and `docs-show-story`.

If Storybook is running and its tools are missing, restart Codex and check `/mcp` again. See the [connection steps](../README.md#storybook-mcp).

## Phase 3.3 verification

The [website-builder skill](../.agents/skills/website-builder/SKILL.md) covers requirements, component discovery with an offline fallback, design, implementation, review, and verification. See the [README prompts](../README.md#website-builder-skill) for plan-only checks. The skill location, YAML front matter, and documentation links were checked locally against the Codex 0.172.0 setup and official guidance. An earlier fresh Codex app-server process exited with `Operation not permitted (os error 1)`; discovery and invocation were pending at that point. This earlier limitation is retained as a historical record.

### Completed verification — 2026-11-27

Phase 3.3 is complete based on the following user-confirmed results. These are recorded results, not fresh test runs during this documentation update.

| Check | Result |
| --- | --- |
| Repository-scoped website-builder skill created | Complete |
| YAML front matter and skill location validated | Passed |
| Skill discovery in a fresh Codex session | Passed |
| Explicit skill invocation | Passed |
| Automatic skill selection | Passed — tested in an existing session |
| Native Storybook MCP integration | Passed |
| Local documentation and source fallback | Passed — MCP unavailability simulated by instruction |
| Out-of-scope task correctly avoided the skill | Passed |

### Verification limitations

- The tests were planning-only; they did not create or modify application files.
- Automatic selection was tested in an existing session, so automatic selection in a fresh session remains unverified.
- MCP unavailability was simulated by instruction; recovery from an actual MCP outage remains unverified.
- Actual website implementation and visual quality remain unverified.
- End-to-end workflow validation is planned for Phase 3.5.
- No application tests, builds, or CI checks were rerun for this documentation-only update. Earlier verification records remain unchanged.

## Phase 3.4 Project Starter

### Preparation and audit — 2026-11-27

- Added [project-starter.md](project-starter.md) with template creation, GitHub Desktop cloning, setup, local MCP/skill discovery, branding, content boundaries, verification, troubleshooting, and independent project history instructions. Added a concise README Quick Start and `.nvmrc` for Node 24.
- Removed the fixed package name from `.storybook/manifest-imports.ts`: the adapter reads the current package name relative to its own file. Temporary-fixture assertion checks passed for both the original name and a renamed scoped package, covering shared components, Dialog imports, examples, tokens, unrelated imports and absent data. No shared component API or UI changed.
- Audited AGENTS, README, roadmap, progress, component guide, package/lock files, ignore rules, project Codex settings, the website-builder skill, all GitHub Actions workflows (one CI file), application entry, Storybook, TypeScript and Vite configuration.
- Tracked-file scans found no machine-specific home paths, absolute local imports, local dependency references or common credential patterns. Lockfile HTTP dependency URLs use the public npm registry. This was a source/pattern audit, not a full Git-history secret scan. Example email addresses are demo data; no secret values were printed.
- Existing package/title/showcase names are intentional customisation points. The manifest's fixed-name coupling was the portability defect corrected. Unused starter CSS and assets are documented and retained; the showcase and all examples remain independent references for future website content.
- Documented `src/website/` as the future feature boundary, created only when content exists. New websites should switch `src/main.tsx` to their own page while preserving the showcase and its regression story. Documented that current coverage excludes future website files and must be expanded when those are implemented.
- MCP remains loopback-only with an exact port; alternate-port instructions update the clone's script and project-local URL together. CI uses Node 24, public dependencies, read-only permissions and `main` branch filters; new projects must review the branch filters. No dependencies, user-level settings, repository settings, commits, pushes or deployments were added or changed.
- No root LICENSE file exists; the guide records the need to review redistribution and asset rights without choosing a licence on the owner's behalf.

### Fresh local verification — 2026-11-27

Environment: Node.js 24.22.1, npm 11.19.1. These results are fresh runs in this checkout, distinct from the earlier user-reported baseline.

| Check | Result |
| --- | --- |
| `npm run lint` before and after builds | Passed |
| `npm exec --no -- tsc -b` | Passed |
| Manifest preset standalone TypeScript check | Passed with `--ignoreConfig`; the initial direct-file command required this TypeScript 6 flag |
| `npm test` | Passed: 26 files, 68 tests, 8.88 seconds |
| `npm run test:coverage` | Passed: 26 files, 68 tests, 9.65 seconds |
| Statement / branch / function / line coverage | 96.99% / 92.24% / 97.61% / 98.30% — unchanged from Phase 2.6 |
| `npm run build` | Passed |
| `npm run build-storybook` | Passed; existing large-chunk and empty MDX-glob warnings remain |
| Built Storybook index and manifests | Passed: 16 shared component Docs, 68 stories, 21 Docs pages, 26 manifest entries; no unpublished-package imports |
| Native Storybook MCP discovery | Passed in this session; existing shared components and token/example entries were exposed |
| `git diff --check` | Passed |

The first sandboxed test and coverage attempts were blocked by `listen EPERM` on the test server's loopback port. Tests did not execute in those attempts; their empty/zero coverage output is not a valid coverage result. After approved execution outside the sandbox, both commands passed with the results above. Tests were not weakened.

### User-reported template verification

The user created a separate repository, `website-starter-demo`, using the GitHub template. **Local starter portability is verified.**

| Check | Result |
| --- | --- |
| GitHub template creation and clone | Passed |
| `npm ci` and browser setup | Passed |
| Storybook startup | Passed |
| `website-builder` discovery and invocation | Passed |
| Native Storybook MCP | `docs-list`, `docs-show`, and `docs-show-story` all worked |
| ESLint and TypeScript | Passed |
| Browser tests and line coverage | 68 tests passed across 26 files; 98.30% line coverage |
| Production and Storybook builds | Passed |
| Design system and Storybook inventory | 16 shared components, 68 stories, 21 documentation pages |
| Development server | Verified on port 5174 |
| Git working tree and baseline comparison | Clean working tree; the user reported no differences from the original baseline |
| GitHub Actions | Passed in `website-starter-demo`, as confirmed by the user |

### Verification limitations

- Sandbox port restrictions required approved execution. Existing Storybook large-chunk and empty MDX-glob warnings remain.
- Visual and end-to-end website quality remain unverified. Those checks belong to Phase 3.5.

## Phase 3.5 Workflow Validation

### FORM & FIELD trial in website-starter-demo

These results were supplied by the user for the separate website checkout.

| Check | Reported result |
| --- | --- |
| Additional implementation instructions | None |
| Permission requests | Six |
| Shared components | Four reused; names and newly created components were not recorded |
| Dependencies and shared component APIs | No new dependencies or shared API changes |
| Browser tests and line coverage | 69 tests passed across 27 files; 98.40% line coverage |
| Native Storybook MCP | Used |
| Responsive and automated accessibility checks | Passed |
| Start, finish, and total development time | Not recorded |
| Failed checks and retries | Not recorded |

At this checkpoint, independent automatic skill selection remained unverified and human design approval was pending. Both requirements were subsequently satisfied as recorded in the completion record below.

### Starter refinements

The [starter guide](project-starter.md#customise-the-website) now includes scoped brand colours and a repeatable [browser review](project-starter.md#browser-review). The website-builder skill prefers focused tests before full verification, reuses relevant MCP results, and records approvals, retries, and verification limits. Future TypeScript under `src/website/` is included in V8 coverage.

The starter checks ran from 22:45:08 to 22:45:23 AEDT on 2026-11-27. Lint passed before and after the builds, TypeScript passed, and both builds passed. The coverage configuration check confirmed that website source is eligible and stories remain excluded. The brand contrast calculation passed for the sample button, hover, background, and surface pairs in both themes after correcting the check's token parser to handle digits.

One permission request covered starter edits and local test networking. Both Vitest commands discovered 26 files, but Chromium stopped at startup with `bootstrap_check_in org.chromium.Chromium.MachPortRendezvousServer.<pid>: Permission denied (1100)`. No tests ran or produced fresh coverage. The verified design system baseline above remains the comparison point. This refinement adapted the existing Container and Section guidance without introducing components.

### Browser verification retry

On 2026-11-27, the initial attempts at `npm test` and `npm run test:coverage` ran from 22:48:24 to 22:48:28 AEDT. Both stopped at `listen EPERM: operation not permitted ::1:23315`. A one-time network permission grant allowed a retry from 22:48:42 to 22:48:46 AEDT. Both commands then discovered 26 files, but macOS denied Chromium startup with `bootstrap_check_in org.chromium.Chromium.MachPortRendezvousServer.<pid>: Permission denied (1100)`. The request to run only these two commands outside the sandbox was rejected by the session's approval policy (`sandbox_approval: false`).

Zero tests ran on the retry. Its zero-filled coverage output is unusable as a coverage measurement. The 26 discovered files match the original baseline's file count. At that point, the original 68 passing tests and coverage (96.99% statements, 92.24% branches, 97.61% functions, 98.30% lines) were the latest verified starter baseline.

The configuration diff only adds `src/website/` to the include glob. The V8 provider and story exclusions are unchanged. A file-matching check covered all 45 tracked TypeScript paths in the original scope and confirmed expected inclusion or exclusion. It also verified that future website TypeScript is included and website stories are excluded.

### User-confirmed workflow refinement verification

The user successfully ran the browser tests and coverage from a normal VS Code terminal. The file count, test count, and all four coverage metrics match the original starter baseline.

| Check | Result |
| --- | ---: |
| Test files passed | 26 |
| Tests passed | 68 |
| Test duration | 8.59 seconds |
| Statement coverage | 96.99% |
| Branch coverage | 92.24% |
| Function coverage | 97.61% |
| Line coverage | 98.30% |

**Workflow refinement checks passed.** At this checkpoint, Phase 3.5 remained pending independent automatic skill selection and human design approval. See the subsequent completion record below for the current status.

### Completed workflow validation — 2026-11-28

**Phase 3.5 and Phase 3 are complete.** The user supplied the following successful trial results and acceptance confirmations. These record verification performed in the website trials; no tests were rerun and no trial checkout was independently inspected during this documentation update. Earlier verification records and blocked attempts remain historical evidence.

#### Verified trial results — supplied by the user

| Measure | FORM & FIELD | AFTER SIGNAL |
| --- | --- | --- |
| Website | Architecture and interior design | Electronic music festival |
| Sections | 6 | 8 |
| Shared components reused | 4 | 5 |
| Passing tests | 69 | 69 |
| Line coverage | 98.40% | 98.44% |
| Additional dependencies | None | None |
| Permission requests | 6 | 7 |

AFTER SIGNAL also verified independent automatic selection of `website-builder`, loading of its `SKILL.md`, native Storybook MCP usage, and focused testing before full testing. These results close the earlier automatic-selection gap; they do not retroactively change the planning-only conditions of the Phase 3.3 checks. FORM & FIELD's earlier detailed trial record remains above.

#### User-reported human acceptance

- The user approved both website designs.
- Mobile layouts were manually confirmed for both trials.
- AFTER SIGNAL stage filtering was confirmed.
- FAQ interaction and demo ticket interaction were confirmed.

These are human acceptance confirmations supplied by the user, separate from automated test and coverage results.

#### Remaining limitations

- Total development duration was not recorded; test execution durations elsewhere in this log are not total development time.
- No controlled comparison was performed against traditional development or unstructured AI coding. These trials do not establish measured time or productivity savings.
- Full cross-browser and screen reader verification remains incomplete.
- Forms and ticket transactions are demo-only; real message delivery and ticket purchasing were not validated.

This documentation-only finalisation changes no application source and reruns no tests, builds or CI. Phase 4 — Real Website Development is the next task.

## Known issues and limits

- Storybook defaults to reporting accessibility violations without failing. Selected stories opt in to failing on violations, so a green suite alone is not a full accessibility audit.
- Dialog's default backdrop dismissal behaviour, the form's built-in demo login, and the showcase checkbox now have targeted checks. Existing Tabs stories cover automatic and manual selection, focus, and skipping disabled tabs. Its remaining key-type guard has no public numeric ID input.
- Source review found labelled controls, visible focus styles, and no active component animations. Select restores the native arrow in forced colours. Windows forced-colours focus and selection and cross-browser assistive technology behaviour still need runtime verification. The showcase also includes demo-only buttons without actions.
- Storybook still reports large generated chunks. The unused starter stylesheet and assets are retained as source files.

## Phase 4.2 Design System & Skill Refinement

### Implementation — 2026-11-30

Approved scope: six instruction/documentation files only. Added distinct concepts when direction is undecided, audience/objective rationale, proportionate visual evidence, human direction approval before full implementation, asset distinctions and correction tracking. Detailed examples live in the existing starter guide. No new tools, dependencies, shared APIs or test configuration. Skill name, description, location, MCP usage and local fallback remain unchanged.

### Evidence and provenance

Original and adjacent project records were inspected during review. FORM & FIELD records warm architectural composition, four reused components, 69 tests and 98.40% line coverage. AFTER SIGNAL records experimental typography/composition, five reused components, 69 tests and 98.44% line coverage. Later human approval is user-reported in this log; older project-local pending statements are historical.

VOID & FORM's progress, workflow lessons and asset ledger document one human correction round from similar soft architectural minimalism to sculptural photography, bold type, geometric composition and stronger contrast, followed by approval. Historical final local results: 78 tests, 98.06% line coverage, seven reused components. Recorded development windows total 32m 51s, plus 7m 11s final audit, excluding unrecorded planning and between-turn human review. These are saved records, not fresh reruns or productivity evidence. Local commit `8cda18f` was inspected. Phase 4.1 completion, push and GitHub CI success were confirmed by the user; remote push/CI were not independently verified. Project-local pre-commit wording predates that report.

### Refinement verification

Fresh local verification on 2026-11-30, Node 24.22.1:

| Check | Result |
| --- | --- |
| Lint before and after builds; TypeScript `tsc -b` | Passed |
| `npm test` | 26 files, 68 tests passed; 9.10s |
| `npm run test:coverage` | 26 files, 68 tests passed; 9.92s |
| Statements / branches / functions / lines | 96.99% / 92.24% / 97.61% / 98.30% — unchanged from starter baseline |
| Production and Storybook builds | Passed; existing empty MDX-glob and large-chunk warnings remain |
| Built Storybook index | 68 stories, 21 Docs pages retained |
| Skill discovery compatibility | Existing session catalog lists website-builder; name/description front matter is byte-for-byte unchanged, repository location and all local link targets checked |
| Skill length (`wc`, not model tokens) | Before: 31 lines, 511 words, 3821 bytes; after: 35 lines, 584 words, 4494 bytes |
| Diff scope and whitespace | Six authorised files only; `git diff --check` passed after removing a trailing blank line |

The first edit was blocked by protected `.agents` writes; approved execution applied the six-file update. Initial sandboxed tests stopped at loopback `listen EPERM` with zero tests executed; the approved outside-sandbox retry passed. Coverage also ran with approved outside-sandbox execution. No checks were weakened.

The bundled `quick_validate.py` could not run because Python lacks PyYAML; an attempted existing Node YAML parser was also unavailable. No packages were installed. Instead, direct checks verified unchanged front matter, discovery folder/name, reference targets and built inventory. This is a static compatibility check, not a fresh-session discovery or behaviour test. Those remain unverified until the independent project. The actual CI workflow was inspected and remains unchanged; no new GitHub Actions run was triggered.

Final review kept detailed examples in the guide, removed obsolete current starter-pending status, and preserved historical results with their provenance. Creative freedom and all shared source, APIs, accessibility behaviour, dependencies and test configuration are unchanged.

### Remaining validation

Historical checkpoint, superseded by ODD BEAN and Meridian below. Their implementation records demonstrate practical creative review and acceptance. Full cross-browser/screen-reader and live transaction verification remain incomplete; no fresh-session automatic-selection claim is added.

## Approved starter refinement — 2 December 2026

The user approved the read-only review's ten-file plan and P1 implementation. Only this starter is in scope; no completed website edits, dashboard promotion, Gallery implementation, commit, push or deployment. Ponytail and skill-creator guidance used; website-builder's existing workflow was inspected and narrowly refined.

### Project evidence and lessons

- ODD BEAN: inspected `docs/ODD-BEAN.md`, `docs/PROGRESS.md`, cart/provider/stories and packaging checks in the neighbouring checkout, commit `3ca9095`. A2 production was preserved during C1/C2 exploration; 72 files matched saved snapshots before final cleanup. Internal text/art/underline geometry needed checks beyond document overflow. Saved final results: 77 tests, 98.78% lines, 355 packaging + five underline checks, 55 route/viewport cases. Final approval and GitHub CI success are user-reported here; earlier project-local pending statements are historical.
- Meridian: inspected progress, dependency review, reuse candidates, implementation source/config/CI and raw remediation logs, commit `b341082`. Pure domain/storage modules and Node tests supplement UI stories; common records reconcile charts/tables/totals. Action discoverability, asynchronous focus restoration and portal theme scope need explicit review. Saved results: 109 tests (30 logic + 11 new stories + 68 retained), 95.76% lines and 66 browser assertions. Final approval and GitHub CI success are user-reported; old local “remote CI not run” records predate that confirmation. No fresh remote run was inspected.
- Both projects' shared component directories matched this starter during review. Reuse candidates remain feature-local until a second actual consumer proves a shared need. Prior results are not fresh starter runs or measured productivity savings.

### Changes and execution

- Practical freeze after final visual/functional approval; production-preserving alternative exploration; accepted/rejected decisions with reasons and durable evidence. Guide includes default/hover/focus/animated/reduced-motion overlap checks and application boundaries. Skill routes to details instead of duplicating them.
- Node `logic` project discovers `src/**/*.{test,spec}.ts`; Storybook project retained. Standard test/coverage commands run all projects. Stories and test/spec files are excluded from production coverage. CI runs all-project coverage and final lint after both builds. No shared API, source, token or accessibility change.
- cross-spawn 7.0.6 → 7.1.2 within ESLint's range; only one lockfile package entry changed. Engine/dependency compatibility, spawn smoke check and dependency tree passed. Residual findings and dated follow-up are in [DEPENDENCY_REVIEW.md](DEPENDENCY_REVIEW.md).
- Skill before: 35 lines / 584 words / 4494 bytes; after: 38 lines / 476 words / 3901 bytes (`wc`, not model tokens). Name/description and automatic invocation policy unchanged; no extra skill files created.
- Start recorded: 2026-12-01 21:43:30 UTC (2 Dec 08:43:30 Melbourne). Finish and final verification recorded below. Active coding, human wait time and actual permission-dialog count are unrecorded. Authorised scope required protected `.agents` write and network/browser execution permissions; no product-scope approval was repeated. Human design correction rounds: not applicable (no UI changed); final acceptance of this refinement is pending.

### Verification

Fresh checks in this checkout, after cross-spawn update and temporary-fixture removal:

| Check | Result |
| --- | --- |
| Lint before/after builds; standalone `tsc -b` | Passed; final lint repeated after temporary-fixture cleanup |
| `npm test` | 26 files / 68 tests passed; latest clean run 9.19s |
| `npm run test:coverage` | 26 files / 68 tests passed; statements/branches/functions/lines 96.99/92.24/97.61/98.30%, unchanged |
| Application / Storybook builds | Passed; existing empty MDX-glob and large generated-chunk warnings retained |
| Storybook index/manifests | 68 stories, 21 Docs pages, 16 shared Docs and 26 manifest entries; no unpublished-package imports in import/snippet fields |
| CI YAML | Parsed/reviewed: all-project coverage, no continue-on-error, both builds followed by lint; branch filters/read-only permissions retained. No remote CI run triggered |
| Docs / server-side MCP | Direct local HTTP `initialize`, `tools/list`, `docs-list`, Button/Dialog `docs-show` and Dialog Controlled Dark `docs-show-story` passed |
| Native MCP availability | Configured/enabled at loopback 6006, but this session's native client failed initialise/handshake before and after server startup; no native documentation tools exposed. Direct HTTP success is not a native pass |
| Dependency audit | Full: 0 critical/high, 2 moderate dev entries (exit 1); production: 0 (exit 0). See dependency review for risk and 9 Dec follow-up |
| Integrity / links / whitespace | Source/shared APIs/stories unchanged; completed ODD BEAN/Meridian tracked-file hashes unchanged; local guide/skill links and `git diff --check` passed; exactly ten intended files changed |

Test-project validation used a temporary Node test (no browser globals) and an interactive story. Both standard commands discovered 70 tests and passed (exit 0). Injecting only the Node failure produced 69 passed/1 failed and exit 1 in both commands; injecting only the story failure did the same. JSON reports identified the correct failing fixture, while all 68 existing tests stayed passing. Temporary `.test.ts` and `.spec.ts` under coverage-eligible `src/examples/` also passed in Node-only and all-project coverage runs and were absent from `coverage-final.json`. All temporary tests/stories were removed; clean test/coverage reruns returned to 68. Logic-only with no permanent fixtures correctly exits 1 for no tests. No pass-with-no-tests flag or permanent artificial tests added.

The bundled skill validator was blocked by missing PyYAML; no package was installed for it. Ruby's YAML parser and static checks verified required fields/name, byte-identical front matter and link targets. This is not a fresh-session skill-selection/behaviour test.

Technical failures/retries: sandboxed npm metadata/update failed DNS; approved network retries succeeded. Initial sandboxed browser test failed `listen EPERM` (zero tests); approved execution passed. Sandboxed Storybook could not bind 6006; approved loopback startup succeeded and remains available for review. Protected `.agents` write required approved execution. Two inspection assertions needed correction: old system Ruby lacks `filter_map` (used `map.compact`), and a manifest check initially confused source metadata paths with imports (restricted to import/snippet fields); neither involved a product change or weakened test. Intentional failure fixtures above are successful failure-propagation checks, separate from these tooling retries. No quality-check failures remain; native MCP and bundled-validator limitations remain explicit.

Raw transient logs/JSON and baseline hashes are in OS temp `design-system-refinement`; the durable results are summarised here and in DEPENDENCY_REVIEW.md. No new UI was implemented, so new human visual acceptance is not claimed. Chromium automation is not Safari/Firefox, screen-reader, physical-device or Windows validation. The new freeze procedure still needs use in a future project; prior project evidence does not prove every new instruction. GitHub CI for this refinement and final human approval remain pending.

Implementation/review window finished **2026-12-01 21:54:45 UTC** (2 Dec 08:54:45 Melbourne); elapsed window 11m 15s includes tools and waits, not measured active coding or productivity savings. Next project is ready after human review, with residual dependency/native-MCP limitations disclosed.

## Next task

The owner has formally approved FAKE FLUENT as a completed portfolio project. Review the prepared GitHub Desktop file selection and commit only after the owner confirms. Approved design and curriculum remain frozen; Firefox native speech and the documented limits remain accepted and open. Do not install packages or browsers, commit, push or deploy. Inherited starter/Gallery tasks remain separate; dependency follow-up remains recorded in DEPENDENCY_REVIEW.md.
