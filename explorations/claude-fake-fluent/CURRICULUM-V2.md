# FAKE FLUENT — curriculum v2 (casual Japanese for friends)

Status: **awaiting final human content approval.** Prepared on 4 December 2026. Production implementation has not started.

- **Register.** Everything here is casual Japanese for conversations with friends. It is not textbook or travel Japanese. The preview tagline reads "Casual Japanese for friends", and the intro says each phrase is "for chatting with friends".
- **Content layer.** [`content-v2.ts`](content-v2.ts) is separate and versioned (`version = 2`). The v1 data files (`../fake-fluent/phrases.ts` and `../fake-fluent/round-two/phrases.ts`) are unchanged and still frozen in `approved-refined.sha256`.
- **Preview.** http://127.0.0.1:5180/explorations/claude-fake-fluent/curriculum.html

  It uses the approved One Rice Ball design unchanged. See "Preview" below.

## Stable IDs and favourites

- **Unchanged expressions keep their v1 ID (0–39).** There are 25 of them. A changed English gloss on the same Japanese, as in 14 and 22, keeps its ID.
- **New expressions get new IDs from 40 to 54.** There are 15 of them. This includes replacements of existing meanings with different Japanese:
  - わかりません became わかんない (ID 51).
  - もういちどおねがいします became もういっかい (ID 52).

  A v1 favourite therefore never points at a different expression.
- **The 15 v1 IDs that were dropped are unused in v2** and must not be reused. They are 15, 16, 18, 23, 24, 25, 26, 28, 29, 30, 32, 33, 35, 37 and 38.
- **Favourites in the preview** are stored under a new `fake-fluent-curriculum-v2-favourites` key.
  - On the first visit, the key is seeded from the shared v1 key, keeping only IDs that still exist.
  - The v1 key is only read, never written.
  - Reason: writing IDs 40 and above into the v1 key would make the frozen prototypes reject the saved list.

## Romaji rules

- Modified Hepburn.
- Macrons mark long vowels: ā and ō. ii stays ii, as in Oishii and Ii nā.
- Particles and copula pieces are written as separate words, for learners: Mata ne, Da yo ne, Sore de, Tashika ni, Maji de, Sō nan da, Uso da yo, Shō ga nai and Ki o tsukete ne.
- The double consonant is written Chotto and Ikkai. ん before n is written Wakannai.
- Single words are joined: Māmā, Mendokusai, Mochiron.

## Owner decisions — 4 December 2026

| No. | Japanese | Final English | Decision |
| --- | --- | --- | --- |
| 4 | まあまあ。 | Not bad. | Kept, replacing "Pretty good." from the original brief |
| 12 | まじで？ | Seriously? | Kept. Slang is part of FAKE FLUENT's personality. |
| 24 | いいなあ！ | Lucky you! | Changed from "I'm jealous!" |
| 30 | めんどくさい。 | What a pain. | Kept. Slang is part of FAKE FLUENT's personality. |
| 31 | たぶん。 | Probably. | Changed from "Maybe." |

The brief usage notes are kept. Two notes were trimmed so they no longer repeat the new English:
- いいなあ: "Friendly envy at a friend's good news, never bitter."
- たぶん: "More sure than 'maybe', softer than a firm yes."

## Approved typography exception: romaji font

The owner approved this as an **educational accuracy correction, not a creative redesign**.

- **Problem.** The romaji font in the approved design, Zen Kaku Gothic New, has no precomposed ā or ō. Hepburn macrons rendered beside their letters, not above them.
- **Fix.** Romaji in the preview now uses **Figtree 700**. The fix touches only `curriculum.css`, a single rule scoped to `.og2 .cf-romaji` and imported by the preview, plus Figtree added to the preview's existing Google Fonts request in `curriculum.html`.
- **Unchanged:**
  - romaji size, weight, colour, letter spacing and line height
  - the hiragana font (Zen Maru Gothic), the English and the rest of the rice ball
  - the frozen `onigiri.css`, `onigiri-refined.css` and `kit.css`
- **Why Figtree.** Seven candidates were rendered side by side. Figtree contains ā and ō natively, with no fallback glyphs, and its proportions are closest to Zen Kaku's Latin. M PLUS 1p was wider and risked the seaweed fit. Zen Maru Gothic and Kosugi Maru lack the glyphs too.
- **Licence.** SIL Open Font License 1.1, copyright 2022 The Figtree Project Authors. This was checked against `ofl/figtree/METADATA.pb` and `OFL.txt` in the google/fonts repository. Commercial use, embedding and self-hosting are allowed.
- **Dependencies.** No package was added. The font is served by the Google Fonts request the page already uses. Production could self-host the latin and latin-ext subsets under the OFL.
- **Verification:**
  - **Automated.** For all 40 phrases at all six widths, plus the practice choices, Chrome DevTools reports Figtree as the **only** font used to draw the romaji. This is the actual glyph source, not just the CSS value.
  - **Visual.** I inspected `previews/curriculum-macrons.png`, which shows all 10 macron phrases at all six widths, and `previews/curriculum-macrons-zoom.png`, a 4× close-up at 320 px. Every macron sits directly above its letter.

## The 40 phrases

### Hello & Goodbye

| No. | ID | English | Japanese | Romaji | Usage note | Humour (not a translation) | v1 status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | How are you? | げんき？ | Genki? | To a friend you haven't seen for a while. Not an everyday hello for someone you see daily. | A complete welfare check. Three sounds. | Kept |
| 2 | 12 | Morning! | おはよう！ | Ohayō! | Morning greeting for friends. おはようございます (ohayō gozaimasu) is the polite version. | Proof you have made it out of bed. | Kept |
| 3 | 2 | Long time no see! | ひさしぶり！ | Hisashiburi! | When you haven't seen someone for a while, whether it's weeks or years. | Three months. Six years. Same opening line. | Kept |
| 4 | 40 | Not bad. | まあまあ。 | Māmā. | A modest "not bad", often the reply to げんき？ (genki?). Also for food, films and exam results. | Neither a complaint nor a compliment. Diplomatically perfect. | New ID |
| 5 | 10 | Thanks! | ありがとう！ | Arigatō! | Everyday thanks between friends. ありがとうございます (arigatō gozaimasu) is the polite version. | Small word. Considerable mileage. | Kept |
| 6 | 11 | Sorry. | ごめん。 | Gomen. | For small things with friends. ごめんね (gomen ne) sounds softer. | For the small things. The big things need more words. | Kept |
| 7 | 9 | See you! | またね！ | Mata ne! | Goodbye to a friend you expect to see again. | A warm exit. No calendar invite required. | Kept |
| 8 | 39 | See you tomorrow! | またあした！ | Mata ashita! | When you expect to meet again tomorrow. | A goodbye with a small sequel. | Kept |
| 9 | 13 | Good night. | おやすみ。 | Oyasumi. | When going to bed, or saying goodbye late at night. | A strong finish to a very horizontal plan. | Kept |
| 10 | 41 | Take care! | きをつけてね！ | Ki o tsukete ne! | When a friend heads home or sets off on a trip. Literally 'be careful'. | A small safety briefing, delivered at the door. | New ID |

### Fake a Conversation

| No. | ID | English | Japanese | Romaji | Usage note | Humour (not a translation) | v1 status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 11 | 1 | Really? | ほんと？ | Honto? | Surprise. Your tone can also make it sound doubtful. | For news ranging from lunch plans to a second moon. | Kept |
| 12 | 42 | Seriously? | まじで？ | Maji de? | Slang, stronger than ほんと？ (honto?). Friends only; avoid it with teachers or at work. | For news that needs both eyebrows. | New ID |
| 13 | 3 | I see. | なるほど。 | Naruhodo. | When an explanation makes sense. It doesn't mean you agree. Fine with friends, but to a teacher or boss it can sound like you're grading them. | The information has landed. Unpacking may take a moment. | Kept |
| 14 | 43 | Oh, I see. | そうなんだ。 | Sō nan da. | When you've just learned something new. Shows you're listening. | You didn't know. Now you do. Very gracefully. | New ID |
| 15 | 5 | I know, right? | だよね。 | Da yo ne. | Agree when a friend says what you were already thinking. | A tiny committee. A unanimous decision. | Kept |
| 16 | 20 | That's true. | たしかに。 | Tashika ni. | Agree with a friend's point, even one you hadn't considered. | They have a point. Annoying, but fair. | Kept |
| 17 | 4 | Me too. | わたしも。 | Watashi mo. | When the same applies to you. Anyone can say it; with friends many men say ぼくも (boku mo) or おれも (ore mo). | Someone else did the talking. Excellent teamwork. | Kept |
| 18 | 6 | And then? | それで？ | Sore de? | Invite a friend to continue their story. Tone matters. | You are now officially invested in the plot. | Kept |
| 19 | 21 | No way! | うそ！ | Uso! | Surprise between friends. Literally 'a lie', so with anyone else it can sound like you're calling them a liar. | Surprise, with a very short delivery time. | Kept |
| 20 | 44 | Of course! | もちろん！ | Mochiron! | A cheerful yes. Said flatly, it can sound like 'obviously'. | Confidence, available before the question has finished. | New ID |

### Feel Something

| No. | ID | English | Japanese | Romaji | Usage note | Humour (not a translation) | v1 status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 21 | 45 | Amazing! | すごい！ | Sugoi! | For anything impressive: a view, a skill, some news. Your tone carries the meaning. | Works on fireworks, mountains and a friend who parallel parked. | New ID |
| 22 | 46 | Cute! | かわいい！ | Kawaii! | For people, animals and things. Very common and always positive. | Applies to puppies, erasers and, occasionally, small trucks. | New ID |
| 23 | 14 | Delicious! | おいしい！ | Oishii! | For food or drink you enjoy. | A food review without a six-paragraph backstory. | Kept; English was "It's delicious!" |
| 24 | 47 | Lucky you! | いいなあ！ | Ii nā! | Friendly envy at a friend's good news, never bitter. | Envy, but make it friendly. | New ID |
| 25 | 48 | That's good! | よかった！ | Yokatta! | Relief or happiness about how something turned out. Also 'Glad to hear it!'. | The sound of a problem leaving the room. | New ID |
| 26 | 7 | I'm hungry. | おなかすいた。 | Onaka suita. | A statement, not automatically a request for food. | At last. A feeling with a practical solution. | Kept |
| 27 | 8 | I'm tired. | つかれた。 | Tsukareta. | For feeling worn out after doing something. | Your most transferable skill. | Kept |
| 28 | 17 | I'm sleepy. | ねむい。 | Nemui. | You want to sleep. Different from being tired after effort. | Your eyelids have submitted their notice. | Kept |
| 29 | 19 | Sounds fun! | たのしそう！ | Tanoshisō! | For something that looks or sounds enjoyable. | Optimism. Before the group chat picks a date. | Kept |
| 30 | 49 | What a pain. | めんどくさい。 | Mendokusai. | About chores or hassle. Said about a friend's request, it sounds rude. | Effort spent complaining about effort. | New ID |

### Survive the Conversation

| No. | ID | English | Japanese | Romaji | Usage note | Humour (not a translation) | v1 status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 31 | 50 | Probably. | たぶん。 | Tabun. | More sure than 'maybe', softer than a firm yes. | A commitment with a generous exit. | New ID |
| 32 | 51 | I don't understand. | わかんない。 | Wakannai. | Casual form of わからない (wakaranai). Also the safe way to say 'I don't know'. わかりません (wakarimasen) is polite. | The most useful thing to know when you don't know. | New ID |
| 33 | 22 | Hang on. | ちょっとまって。 | Chotto matte. | Ask a friend to pause. ちょっとまってください (chotto matte kudasai) is polite. | Your brain is still putting its shoes on. | Kept; English was "Wait a sec." |
| 34 | 52 | One more time. | もういっかい。 | Mō ikkai. | Ask a friend to say it again. もういっかい おねがい (mō ikkai onegai) is softer. | Cheaper than guessing the meeting time. | New ID |
| 35 | 31 | Why? | なんで？ | Nande? | Tone can express curiosity or a challenge. どうして？ (dōshite?) is softer. | One question. Potentially a very long answer. | Kept |
| 36 | 27 | What's this? | これ、なに？ | Kore, nani? | Ask about something near you. | Curiosity, with very little paperwork. | Kept |
| 37 | 34 | Are you OK? | だいじょうぶ？ | Daijōbu? | Check on someone's condition. Not the same as 'How are you?'. | For when a chair makes a noise it shouldn't. | Kept |
| 38 | 36 | Let's go! | いこう！ | Ikō! | Invite someone to go together. | A plan with excellent forward momentum. | Kept |
| 39 | 53 | Just kidding! | うそだよ！ | Uso da yo! | Right after a joke or a tease. Literally 'it's a lie'. | The emergency exit for a joke that didn't land. | New ID |
| 40 | 54 | Oh well. | しょうがない。 | Shō ga nai. | Accepting something you can't change. Literally 'there's no way around it'. | A shrug, in words. Fits in any pocket. | New ID |


## How the CONTENT-REVIEW.md findings are addressed

| Finding | Resolution in v2 |
| --- | --- |
| なるほど can sound condescending to seniors | The note now says it can sound like you're grading a teacher or boss. |
| しらない can sound cold | Removed. わかんない (ID 51) is the casual "I don't understand / I don't know", and its note gives わかりません as the polite form. |
| うそ needs a "friends only" warning | The note warns it can sound like calling someone a liar. うそだよ (Just kidding!) is added. |
| げんき？ is not an everyday "How are you?" | The English is kept as briefed. The note now says it is for friends you haven't seen for a while, not a daily hello. |
| あつい note narrowed the meaning | Phrase removed. |
| Mixed register / register not labelled | The whole curriculum is now casual and labelled once, globally. Notes no longer repeat "Casual." Polite alternatives appear where they are useful (11, 12, 22, 51). |
| Long unspaced kana (24, 25, 27) | Those phrases are removed. The longest phrase is now 7 kana plus punctuation, and every kana line fits on one line at every supported width. |
| Pitch accent from kana-only speech (あつい) | The homograph is removed. Pitch is still untested by ear. See the concerns below. |
| Polite forms only in romaji in notes | Notes now give the kana with romaji, e.g. おはようございます (ohayō gozaimasu). |
| "Two syllables" joke for げんき | Changed to "Three sounds." |
| Inconsistent word division (Sore de vs single words) | Resolved by one stated rule (see "Romaji rules"), applied to all 40 phrases. |
| Dō iu pronunciation | Phrase removed. |
| ぼくも／おれも | Added to the わたしも note. |
| どうして softer than なんで | Added to the なんで note. どなた is moot because だれ is removed. |
| Challenge feedback dropped the Japanese | Correct answers now show "Yes! {kana} ({romaji}) means "{English}" {joke}". |
| Misleading "Close, but…" | Replaced with "Not this one. {kana} ({romaji}) means "{English}". Try another." |

## Conversation challenges

| # | Scene / question | Choices | Correct | Correct-answer feedback |
| --- | --- | --- | --- | --- |
| 1 | Your friend says the tiny café has a rooftop pool. *You're surprised. What do you say?* | ほんと？ Honto? (Really?) / またね！ Mata ne! (See you!) / おなかすいた。 Onaka suita. (I'm hungry.) | ほんと？ | Yes! ほんと？ (Honto?) means "Really?" A perfectly reasonable question about an unreasonable café. |
| 2 | You heard the meeting place. The time escaped. *Ask them to say it again.* | たぶん。 Tabun. (Probably.) / もういっかい。 Mō ikkai. (One more time.) / ありがとう！ Arigatō! (Thanks!) | もういっかい。 | Yes! もういっかい。 (Mō ikkai.) means "One more time." Now you have a plan instead of a guess. |
| 3 | Your friend says they're hungry. So are you. *Keep it short. Agree with them.* | わたしも。 Watashi mo. (Me too.) / ひさしぶり！ Hisashiburi! (Long time no see!) / おやすみ。 Oyasumi. (Good night.) | わたしも。 | Yes! わたしも。 (Watashi mo.) means "Me too." Two hungry people. One very short conversation. |

**Wrong-answer feedback**, for example choosing またね！ in scene 1: "Not this one. またね！ (Mata ne!) means "See you!". Try another."

**Changes to the challenges**
- The scenes and prompts are unchanged.
- Scene 2: the answer is now もういっかい, and the distractor いいね (removed) is replaced with たぶん.
- Scene 3: いつ (removed) is replaced with おやすみ.
- Every choice comes from v2.
- まじで？ would also suit scene 1's surprise, but it is not offered as a choice, so the scene still has one clear answer.

## Preview

- **What it is.** [`curriculum.html`](curriculum.html) loads `CurriculumPreview.tsx`, which is a copy of the frozen `OnigiriRefined.tsx` with the data source swapped. It reuses the unchanged `onigiri.css`, `onigiri-refined.css` and `kit.css`.
- **What is copied unchanged.** The round-two learning hook and Kit's `Stack`, `Status`, `RomajiToggle` and `Practice` are copied into the preview file so they read v2 stable IDs.
- **Faces.** The mood map is keyed by stable ID. Kept phrases keep their approved mood, and the 15 new IDs have new moods.
- **What actually changed:**
  - the data source
  - favourites storage under the new key
  - the practice feedback wording
  - the tagline, intro and footer text, which now name the casual register
- **What stayed the same:** layout, artwork, flavours, keys, Quick mode and controls are identical, and there are no new features.

## Verification

`node explorations/claude-fake-fluent/verify-curriculum.mjs [--shots]` needs the dev server on port 5180. It passed **1,192 assertions** in Chromium:

- The approved files still match `approved-refined.sha256`.
- **Data:**
  - There are 40 unique IDs, 10 per group.
  - Every phrase is hiragana only, with the punctuation matching between kana and romaji.
  - Every romaji matches the expected form.
  - Every phrase has a note and a separate joke.
  - Every ID below 40 holds the same expression as v1, and every ID of 40 or above is new.
  - Every challenge uses v2 IDs.
- **Behaviour:**
  - The register label shows.
  - Reveal works, and the audio speaks the displayed kana.
  - The v2 note and joke appear.
  - The rice balls follow the v2 order.
  - Wrong and correct feedback use the new wording.
- **Fit:** at 320, 375, 390, 768, 1024 and 1440 px, every one of the 40 phrases:
  - fits on the seaweed
  - keeps its kana on a single line
  - has kana of at least 17 px and romaji of at least 14 px

  No width scrolls sideways.
- **Romaji glyphs:** for all 40 phrases at every width, and for the practice choices, the romaji is drawn only in Figtree.
- **Favourites:**
  - Of a seeded v1 list [0, 15, 23], only げんき？ carries over.
  - The v2 key stores stable IDs.
  - The v1 key is unchanged.

The original `verify.mjs` (190 assertions) and `verify-refined.mjs` (209) also still pass.

## Remaining concerns

1. **Audio has not been checked by ear.** The automated checks prove only that the displayed kana is passed to the speech engine. Pronunciation, vowel length, rhythm and question intonation still need a person to listen, using [AUDIO-CHECKLIST.md](AUDIO-CHECKLIST.md).
2. **Browser coverage.** Macron rendering was verified in Chromium only. Safari, including iOS, and Firefox are unchecked.
3. **The approved prototype still has misplaced macrons.** The font fix applies only to the curriculum preview. `refined.html` is frozen and keeps the old romaji font. Production should adopt the fix.
4. **Production work still to come:**
   - The preview duplicates the hook and Kit helpers instead of changing frozen files. Production should have one implementation.
   - The approved component still hard-codes v1 moods by index.

## Audio

- **Device speech.** 39 phrases speak their displayed kana with the device voice. The owner approved them by ear.
- **ID 51 わかんない.** It now plays a recorded clip (`audio/51-wakannai.m4a`) instead of device speech. Two earlier fixes failed:
  - The device voice inserted a pause after わ.
  - The kanji speech input was rejected in pass 2 and has been removed.
- **Who recorded it.** The macOS system-voice licence forbids redistribution, so the project owner recorded the clip. It is copyright of the project owner, with all rights reserved, and permitted for use in FAKE FLUENT including commercial use and distribution. See [audio/COPYRIGHT.md](audio/COPYRIGHT.md).
- **Processing.** The clip is trimmed and level-matched.
- **Fallback.** If the file is missing, ID 51 falls back to device speech. Listening approval is pending (pass 3).
- **Details.** Source, licence and steps are in [AUDIO-CHECKLIST.md](AUDIO-CHECKLIST.md).

## Candidate: わからない instead of わかんない (4 December 2026, awaiting listening approval)

- **Why.** The owner rejected the device voice's わかんない, the kanji speech input, the owner's recording (inconsistent voice), and processed variations A, B and C. Voice processing has stopped.
- **Preview.** http://127.0.0.1:5180/explorations/claude-fake-fluent/curriculum-wakaranai.html (rice ball 32).
- **Content layer.** `content-v2-wakaranai.ts` derives from `content-v2.ts` and replaces one phrase only. `content-v2.ts` itself is unchanged.

| | Current v2 | Candidate |
| --- | --- | --- |
| ID | 51 | **55** (new). わからない is a different expression, so 51 is retired, never reused, and not mapped to 55. |
| Japanese | わかんない。 | わからない。 |
| Romaji | Wakannai. | Wakaranai. |
| English | I don't understand. | I don't understand. (unchanged) |
| Usage note | Casual form of わからない (wakaranai)… | Plain casual form. Also the safe way to say 'I don't know'. わかりません (wakarimasen) is polite. |
| Joke | The most useful thing to know when you don't know. | Unchanged |
| Audio | Owner's recording | Device speech, like the other 39 phrases |

- **Favourites.**
  - The candidate has its own key, `fake-fluent-curriculum-v2-wakaranai-favourites`, seeded from the v2 key.
  - A saved 51 does not carry over to 55. The v2 key is never rewritten.
- **Production build.** The recording is now attached in `curriculum.tsx` (the v2 entry) rather than in the content layer. The candidate's bundle therefore contains no audio, which I checked by walking its chunk graph and by serving the build.
- **Kept.** All recordings and experiments are preserved under `audio/`.
- **If approved,** the final change will:
  - put わからない (ID 55) into the main curriculum
  - remove the clip from `curriculum.tsx`, so no audio is bundled
  - keep the recordings as archived files only
