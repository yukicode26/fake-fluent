# FAKE FLUENT — curriculum v2 audio listening checklist

Status: **39 of 40 phrases approved by ear on 4 December 2026. わかんない (ID 51) was not resolved. Candidate わからない (ID 55, device speech) is waiting for listening approval (pass 5).**

## Human listening results

| Pass | Date | Listener | Result |
| --- | --- | --- | --- |
| 1 | 2026-12-04 | Project owner (qualified Japanese teacher) | 39/40 acceptable. ID 51 わかんない sounded like "わ、かんない", with an unnatural pause after わ. |
| 2 | 2026-12-04 | Project owner | ID 51 was still unnatural with the kanji input 分かんない。, so that fix was rejected and reverted. |
| 3 | — | Project owner | **Pending:** listen to the owner's recorded clip for ID 51 (rice ball 32). |

The device, browser and voice for pass 1 were not recorded. Please add them to the setup table below, because the fault depends on the voice.

### ID 51 わかんない: investigation and fix

- **Input.** The app spoke the displayed kana わかんない。 at rate 0.88, using the first `ja` voice the browser lists. The voice and rate are the same for all 40 phrases.
- **Likely cause.** The speech engine's word analysis split the all-hiragana string after わ, probably treating わ as the sentence-ending particle わ and かんない as a separate word. That inserts a phrase boundary, which is heard as a pause. Other phrases have no such ambiguous first syllable.
- **Local check.**
  - I generated the input with macOS `say -v Kyoko` and measured the silences in the waveform. There was no internal gap longer than 50 ms for わかんない。, 分かんない。 or ワカンナイ。.
  - So the fault does not reproduce with Kyoko. It is specific to the voice used in pass 1.
  - No other Japanese voices were installed locally, so they couldn't be tested.
  - I could not listen to the audio myself.
- **Fix (targeted).**
  - ID 51 now has a speech-only input, `分かんない。`. It is the same word and the same reading, and the kanji lets the engine recognise 分かる as a single word.
  - The displayed hiragana, romaji, English and stable ID are unchanged.
  - The voice, rate and input for the other 39 phrases are unchanged. An automated check confirms that each of the other 39 still speaks exactly its displayed kana.
  - The rejected alternative, わからない, was not used.
- **Pass 2 rejected this fix,** so the `speech` override has been removed.

### ID 51: recorded clip (current approach)

**Could the local voice produce a shippable sample? No.**
- macOS Kyoko does say わかんない。 without a measurable gap.
- The macOS software licence (section F, "Voices", in `/Library/Documentation/License.lpdf`) allows System Voices only "for your personal, non-commercial use". It forbids "recording, publishing or redistribution … in a profit, non-profit, public sharing or commercial context".
- So Kyoko output cannot go in this project. No other Japanese voices are installed, and paid or external services are excluded.
- For diagnosis only, two local samples exist outside the project. They must not be copied into the repository:
  - `[private temporary directory]/kyoko-wakannai-rate0.88.m4a`
  - `[private temporary directory]/kyoko-wakannai-default.m4a`

**Owner recording (the path we are taking)**
- The project owner records わかんない。 in their own voice. The owner holds the rights, and the licence is recorded below once it is supplied.
- Recording steps:
  1. Use QuickTime Player (File › New Audio Recording) or Voice Memos, in a quiet room, with the mic about 20 cm away.
  2. Say わかんない。 once, naturally, as to a friend: casual and falling, one continuous word. Leave about 0.2 s of silence before and after.
  3. Save or export it as `.m4a` (AAC). Other formats are fine too, because Claude can convert them locally with `afconvert` and trim the silence.
  4. Put it at `explorations/claude-fake-fluent/audio/51-wakannai.m4a`, then reload the preview and press Listen on rice ball 32.
- **How the preview handles the clip:**
  - Only ID 51 has `audio` set in `content-v2.ts`. The other 39 phrases still use device speech, unchanged.
  - The mouth opens when the clip actually starts playing and closes when it ends.
  - Pressing Listen again restarts the clip. Clips never overlap.
  - Moving to another rice ball, or playing another phrase, stops the clip.
  - If the file is missing or can't play, ID 51 falls back to device speech of わかんない。. Until the recording is added, the preview behaves this way.

| Audio source and licence for ID 51 | |
| --- | --- |
| File | `audio/51-wakannai.m4a` (AAC, mono, 48 kHz, about 87 kbps, 1.00 s) |
| Original | Supplied on 4 December 2026 as `~/Desktop/51-wakannai.m4a.m4a` (AAC, mono, 48 kHz, 2.05 s). It is unchanged on the Desktop, and an identical copy is kept at `audio/source/51-wakannai.original.m4a`. SHA-256 `f0c96a03…d759e5830` |
| Speaker / author | Project owner |
| Rights | Copyright © 2026 the project owner, all rights reserved. Permission granted for use in FAKE FLUENT, including commercial use and distribution as part of the application. No open-source licence applies. See [audio/COPYRIGHT.md](audio/COPYRIGHT.md). |
| Approved by ear | ☐ (pass 3) |

**Processing.** I used only built-in macOS `afconvert` plus a short Python script. There was no noise reduction, EQ or compression, so the voice stays natural.
1. **Trim.** I kept 0.30–1.30 s of the original: about 80 ms before the わ onset and about 150 ms after the decay. Room noise before and after was removed.
2. **Fades.** A 40 ms fade-in and a 120 ms fade-out, so there are no clicks. I also removed the DC offset.
3. **Level.**
   - The voice was about 13 dB quieter than the reference, so I applied a single fixed gain of +12.8 dB.
   - This matched speech-level RMS to the macOS Kyoko voice at the app's rate, used as a stand-in for the device voice: both are −23.5 dBFS.
   - The peak is −13 dBFS, with no clipping.
   - The quiet room noise inside the word rises with the gain. It is about −42 dBFS, and only in the short fades.
4. **Encode.** AAC m4a at 96 kbps target. The result decodes in Chrome, and its duration is 1.00 s.
- **Caveat.** "Matches the other phrases" is measured against Kyoko. The voice you heard in the browser may differ, so loudness needs your ear too.
- **Build.** `content-v2.ts` refers to the clip with `new URL('./audio/51-wakannai.m4a', import.meta.url)`, so Vite emits it as a hashed asset in the production build. The original recording is not bundled.

The automated tests only confirm that the Listen button sends the displayed kana to the speech engine. They use a stubbed voice and never produce sound. Audio quality counts as verified only when a person has listened to every phrase below and signed it off.

## Setup

1. Open http://127.0.0.1:5180/explorations/claude-fake-fluent/curriculum.html.
2. Make sure a Japanese device voice is installed:
   - macOS: System Settings › Accessibility › Spoken Content › System voice › Manage Voices › Japanese.
   - iOS and Android: install a Japanese voice in the speech settings.
3. Record which device, browser and voice you used. Results differ by voice.

   | Device / OS | Browser | Voice name | Date | Listener |
   | --- | --- | --- | --- | --- |
   | | | | | |

4. For each phrase, choose its rice ball on the shelf and press **2 Listen**. Play it at least twice.

## What to listen for

Tick each column once it sounds right, and write any problem in Notes.

- **Natural:** does it sound like a casual native speaker saying this phrase to a friend? Is the phrase-final tone natural?
- **Vowel length:** are long vowels held for two beats (ō, ā, ii), and do short vowels stay short? For example, おばさん and おばあさん must not merge.
- **Rhythm:** are the beats even (morae)? A small っ should be a short silent beat, ん should be its own full beat, and devoiced vowels should sound natural.
- **Intonation:** casual questions without か must rise at the end. Statements and exclamations must not rise.

The Listen-for column suggests the main things to check for each phrase. It is not exhaustive.

### Hello & Goodbye

| No. | ID | Japanese | Romaji | English | Listen for | Natural | Vowel length | Rhythm | Intonation | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | げんき？ | Genki? | How are you? | ん as its own beat; **rising pitch at the end** | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 2 | 12 | おはよう！ | Ohayō! | Morning! | long vowel held for two beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 3 | 2 | ひさしぶり！ | Hisashiburi! | Long time no see! | clear, even beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 4 | 40 | まあまあ。 | Māmā. | Not bad. | long vowel held for two beats; Two long あ: four beats, not "mama" | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 5 | 10 | ありがとう！ | Arigatō! | Thanks! | long vowel held for two beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 6 | 11 | ごめん。 | Gomen. | Sorry. | ん as its own beat | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 7 | 9 | またね！ | Mata ne! | See you! | clear, even beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 8 | 39 | またあした！ | Mata ashita! | See you tomorrow! | し in あした is often devoiced | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 9 | 13 | おやすみ。 | Oyasumi. | Good night. | clear, even beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 10 | 41 | きをつけてね！ | Ki o tsukete ne! | Take care! | を reads "o" not "wo" | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |

### Fake a Conversation

| No. | ID | Japanese | Romaji | English | Listen for | Natural | Vowel length | Rhythm | Intonation | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 11 | 1 | ほんと？ | Honto? | Really? | ん as its own beat; **rising pitch at the end** | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 12 | 42 | まじで？ | Maji de? | Seriously? | **rising pitch at the end** | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 13 | 3 | なるほど。 | Naruhodo. | I see. | clear, even beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 14 | 43 | そうなんだ。 | Sō nan da. | Oh, I see. | long vowel held for two beats; ん as its own beat; Falling, not a question | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 15 | 5 | だよね。 | Da yo ne. | I know, right? | clear, even beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 16 | 20 | たしかに。 | Tashika ni. | That's true. | clear, even beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 17 | 4 | わたしも。 | Watashi mo. | Me too. | clear, even beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 18 | 6 | それで？ | Sore de? | And then? | **rising pitch at the end** | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 19 | 21 | うそ！ | Uso! | No way! | Short and sharp, not drawn out | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 20 | 44 | もちろん！ | Mochiron! | Of course! | ん as its own beat | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |

### Feel Something

| No. | ID | Japanese | Romaji | English | Listen for | Natural | Vowel length | Rhythm | Intonation | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 21 | 45 | すごい！ | Sugoi! | Amazing! | す is often devoiced | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 22 | 46 | かわいい！ | Kawaii! | Cute! | long い held | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 23 | 14 | おいしい！ | Oishii! | Delicious! | long い held | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 24 | 47 | いいなあ！ | Ii nā! | Lucky you! | long vowel held for two beats; long い held; ん as its own beat | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 25 | 48 | よかった！ | Yokatta! | That's good! | small っ: short silent beat | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 26 | 7 | おなかすいた。 | Onaka suita. | I'm hungry. | す in すいた is usually devoiced (onaka s'ta) | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 27 | 8 | つかれた。 | Tsukareta. | I'm tired. | つ is usually devoiced | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 28 | 17 | ねむい。 | Nemui. | I'm sleepy. | clear, even beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 29 | 19 | たのしそう！ | Tanoshisō! | Sounds fun! | long vowel held for two beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 30 | 49 | めんどくさい。 | Mendokusai. | What a pain. | ん as its own beat | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |

### Survive the Conversation

| No. | ID | Japanese | Romaji | English | Listen for | Natural | Vowel length | Rhythm | Intonation | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 31 | 50 | たぶん。 | Tabun. | Probably. | ん as its own beat | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 32 | 51 | わかんない。 | Wakannai. | I don't understand. | ん as its own beat; わからない contracted: ん must sound like a full beat | ☐ | ☐ | ✗ | ☐ | Pass 1: pause after わ ("わ、かんない"). Kanji speech input rejected in pass 2. It now plays the owner's recording; pass 3 is pending. |
| 33 | 22 | ちょっとまって。 | Chotto matte. | Hang on. | small っ: short silent beat | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 34 | 52 | もういっかい。 | Mō ikkai. | One more time. | long vowel held for two beats; small っ: short silent beat | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 35 | 31 | なんで？ | Nande? | Why? | ん as its own beat; **rising pitch at the end** | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 36 | 27 | これ、なに？ | Kore, nani? | What's this? | **rising pitch at the end**; Pause at 、 then rise on なに | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 37 | 34 | だいじょうぶ？ | Daijōbu? | Are you OK? | long vowel held for two beats; **rising pitch at the end** | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 38 | 36 | いこう！ | Ikō! | Let's go! | long vowel held for two beats | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 39 | 53 | うそだよ！ | Uso da yo! | Just kidding! | Light and quick; not a question | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |
| 40 | 54 | しょうがない。 | Shō ga nai. | Oh well. | long vowel held for two beats; しょう is one long beat pair: shō-ga-nai | ✓ | ✓ | ✓ | ✓ | Pass 1 acceptable |

## Practice choices

The Listen buttons in "The lunch rush" play the same audio as the phrases. They need no separate check, apart from confirming once that a Listen button speaks the phrase on its own row.

## Decide afterwards

- If the device voice is unacceptable for a phrase, record it here. The options for production are:
  - add a speech-only spelling (for example, kanji to fix the pitch)
  - use recorded human audio
- **Sign-off:** ☐ All 40 phrases acceptable on the voice(s) listed above. 39 passed in pass 1; ID 51 is waiting for pass 3 (the owner's recording).

### ID 51: voice-consistency variations (pass 4, pending)

The owner found the recording natural, but noticeably different in voice from the other 39 phrases.

- **Comparison page:** http://127.0.0.1:5180/explorations/claude-fake-fluent/voice-compare.html
  - It plays the device voice for たぶん and ちょっとまって, then the original, the current clip and variations A, B and C.
  - Each version has an "In context" button that plays たぶん → clip → ちょっとまって.
- **Measured against the Kyoko stand-in.** Measurements are local only; the Kyoko audio is not stored in the project.

| | Speech length | Median F0 | Spectral centroid | < 300 Hz | 3–8 kHz | > 8 kHz | Crest |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Kyoko わかんない (stand-in) | 0.73 s | 206 Hz | 492 Hz | −2.1 dB | −21.5 dB | −35.5 dB | 13.2 dB |
| Current clip | 0.90 s | 222 Hz | 291 Hz | −0.5 dB | −31.1 dB | −33.6 dB | 10.4 dB |
| A, subtle (EQ only) | 0.82 s | 219 Hz | 347 Hz | −0.8 dB | −27.2 dB | −30.5 dB | 10.3 dB |
| B, moderate (EQ, −60 cents, ×1.05 speed) | 0.77 s | 213 Hz | 461 Hz | −1.8 dB | −25.0 dB | −28.3 dB | 12.3 dB |
| C, stronger (EQ with top roll-off, −120 cents, ×1.10 speed) | 0.73 s | 208 Hz | 596 Hz | −3.3 dB | −23.1 dB | −34.1 dB | 13.9 dB |

- **Findings:**
  - Pitch was already close, so only small shifts were used.
  - The main difference is timbre. The recording is darker, with more low end and less 3–8 kHz presence, which is typical of mic proximity and the room.
  - The recording is also slightly slower.
  - It is less peaky than the synth voice, so no compression was applied. Each version is only level-matched to −23.5 dBFS speech RMS.
- **Tools:** only built-in macOS audio processing, run from Swift: AVAudioUnitTimePitch for pitch and speed, and AVAudioUnitEQ. Scripts are in `audio/source/render.swift` and `audio/source/analyse.swift`. Every variant starts from the untouched original, using the same trim and fades as the current clip.
- **Not used:** no new tools were installed, no external services were used and no Apple voice was cloned.
- **Limitations:**
  - There is no true formant or voice-character shift with the built-in tools. EQ only approximates timbre.
  - The intonation contour is kept.
  - The level gain also raises room noise, by up to +18 dB in C.
  - The stand-in may differ from the owner's browser voice.
- **Not yet replaced.** `audio/51-wakannai.m4a` (SHA-256 `6596bc4c…`) remains the clip the app plays until the owner approves a variation.

### Pass 4 result and candidate (pass 5, pending)

- **Pass 4 (owner):** none of A, B or C sounded consistent enough with the other phrases. Voice processing has stopped. All recordings and variants are kept under `audio/` as archive files.
- **Pass 5:** listen to the candidate わからない (new ID 55, device speech at rate 0.88, same as the other 39) at http://127.0.0.1:5180/explorations/claude-fake-fluent/curriculum-wakaranai.html, rice ball 32.
- **What the automated checks show:** the candidate sends わからない。 to the device voice and requests no audio file. They say nothing about how it sounds.
