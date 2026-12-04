# FAKE FLUENT — Stage 4 educational content review

Status: **review complete; superseded by [curriculum v2](CURRICULUM-V2.md)** (4 December 2026). Kept as the record of the v1 review. Prepared on 4 December 2026. Production implementation has not started.

Nothing in the phrase data has been changed. This document only reads it. Every suggestion below is a proposal, and none has been applied.

## Source and what learners actually see

- The refined prototype reads `explorations/fake-fluent/round-two/phrases.ts`. That file maps over the original `explorations/fake-fluent/phrases.ts`:
  - It replaces the Japanese column with an all-hiragana list.
  - It overrides 5 usage notes: IDs 11, 13, 16, 23 and 39.
  - It replaces the 3 challenge feedback lines.
  - English, romaji and humour are passed through unchanged.
- The table below shows the **effective** values, which are what the app displays.
- IDs are 1-based here. In code, IDs are 0-based, and they are kept stable because saved favourites depend on them.
- **Audio:** the app speaks `phrases[id][1]`, which is the same hiragana string that is displayed. It uses device `ja-JP` speech at rate 0.88, so the written and spoken text are always the same characters.
- **Katakana:** none of the 40 phrases contains a loanword, so hiragana is appropriate throughout and no katakana is needed.
- **Romaji:** modified Hepburn, with macrons for long ō and no macron for ii (as in oishii).
- **On screen:** usage notes appear only after the Japanese is revealed. Each joke is shown under a "not a translation" label.

## 1. The 40 phrases

| ID | English | Japanese | Hepburn romaji | Usage context (shown) | Humorous English copy |
| --- | --- | --- | --- | --- | --- |
| 1 | How are you? | げんき？ | Genki? | Casual. Good when catching up with someone you know. | A complete welfare check. Two syllables. |
| 2 | Really? | ほんと？ | Honto? | Casual surprise. Your tone can also make it sound doubtful. | For news ranging from lunch plans to a second moon. |
| 3 | Long time no see! | ひさしぶり！ | Hisashiburi! | Casual. Use when you haven't seen someone for a while. | Three months. Six years. Same opening line. |
| 4 | I see. | なるほど。 | Naruhodo. | When an explanation makes sense. It doesn't mean you agree. | The information has landed. Unpacking may take a moment. |
| 5 | Me too. | わたしも。 | Watashi mo. | When the same thing applies to you. The topic comes from context. | Someone else did the talking. Excellent teamwork. |
| 6 | I know, right? | だよね。 | Da yo ne. | Casual agreement with someone you know. | A tiny committee. A unanimous decision. |
| 7 | And then? | それで？ | Sore de? | Casual. Invite someone to continue their story. Tone matters. | You are now officially invested in the plot. |
| 8 | I'm hungry. | おなかすいた。 | Onaka suita. | Casual. A statement, not automatically a request for food. | At last. A feeling with a practical solution. |
| 9 | I'm tired. | つかれた。 | Tsukareta. | Casual. For feeling worn out after doing something. | Your most transferable skill. |
| 10 | See you! | またね！ | Mata ne! | Casual goodbye to someone you expect to see again. | A warm exit. No calendar invite required. |
| 11 | Thanks! | ありがとう！ | Arigatō! | Casual. Arigatō gozaimasu is a more polite thank-you. | Small word. Considerable mileage. |
| 12 | Sorry. | ごめん。 | Gomen. | Casual apology to someone close. Not for formal situations. | For the small things. The big things need more words. |
| 13 | Morning! | おはよう！ | Ohayō! | Casual morning greeting. Ohayō gozaimasu is polite. | Proof you have made it out of bed. |
| 14 | Good night. | おやすみ。 | Oyasumi. | Casual. When going to bed or saying goodbye late at night. | A strong finish to a very horizontal plan. |
| 15 | It's delicious! | おいしい！ | Oishii! | For food or drink you enjoy. | A food review without a six-paragraph backstory. |
| 16 | It's hot! | あつい！ | Atsui! | For hot weather or feeling hot. | The weather has become a group project. |
| 17 | It's cold! | さむい！ | Samui! | For cold weather or feeling cold. Not for a cold drink. | An excellent reason to move indoors. |
| 18 | I'm sleepy. | ねむい。 | Nemui. | Casual statement. Different from being tired after effort. | Your eyelids have submitted their notice. |
| 19 | That's nice! | いいね！ | Ii ne! | Casual approval of an idea, thing, or situation. | A real-life like button. No account needed. |
| 20 | Sounds fun! | たのしそう！ | Tanoshisō! | For something that looks or sounds enjoyable. | Optimism. Before the group chat picks a date. |
| 21 | That's true. | たしかに。 | Tashika ni. | Conversational agreement with someone's point. | They have a point. Annoying, but fair. |
| 22 | No way! | うそ！ | Uso! | Casual surprise with friends. Literally 'a lie'; tone matters. | Surprise, with a very short delivery time. |
| 23 | Wait a sec. | ちょっとまって。 | Chotto matte. | Casual request to pause. Add kudasai to be more polite. | Your brain is still putting its shoes on. |
| 24 | One more time, please. | もういちどおねがいします。 | Mō ichido onegaishimasu. | Polite. In conversation, ask someone to repeat what they said. | Cheaper than guessing the meeting time. |
| 25 | A little slower, please. | もうすこしゆっくりおねがいします。 | Mō sukoshi yukkuri onegaishimasu. | Polite. During a conversation, ask the speaker to slow down. | Same conversation. Fewer words flying past your head. |
| 26 | I don't understand. | わかりません。 | Wakarimasen. | Polite. Say this when the meaning is unclear. | The most useful thing to know when you don't know. |
| 27 | What does that mean? | どういういみですか？ | Dō iu imi desu ka? | Polite form. Point out the word or phrase you mean; ask gently. | You heard the word. The meaning missed the bus. |
| 28 | What's this? | これ、なに？ | Kore, nani? | Casual. Ask about something near you. | Curiosity, with very little paperwork. |
| 29 | Where? | どこ？ | Doko? | Casual. Use when the place is already the topic. | A location request. Not a full search party. |
| 30 | When? | いつ？ | Itsu? | Casual. Ask when something will happen. | The question every vague plan fears. |
| 31 | Who? | だれ？ | Dare? | Casual. Can sound blunt; best with people you know. | A plot twist needs a name. |
| 32 | Why? | なんで？ | Nande? | Casual. Tone can express curiosity or a challenge. | One question. Potentially a very long answer. |
| 33 | How much is this? | これ、いくらですか？ | Kore, ikura desu ka? | Polite. Point to the item you're asking about. | Before your wallet joins the conversation. |
| 34 | This one, please. | これ、ください。 | Kore, kudasai. | A simple polite request when pointing to an item. | Point. Ask. A beautifully small shopping strategy. |
| 35 | Are you OK? | だいじょうぶ？ | Daijōbu? | Casual. Check on someone's condition. Not the same as 'How are you?' | For when a chair makes a noise it shouldn't. |
| 36 | It's OK. | だいじょうぶ。 | Daijōbu. | Casual reassurance. In reply to an offer, it can also mean 'No, thanks.' | Useful little phrase. Context does the heavy lifting. |
| 37 | Let's go! | いこう！ | Ikō! | Casual invitation to go together. | A plan with excellent forward momentum. |
| 38 | Just a little. | すこしだけ。 | Sukoshi dake. | Casual fragment. The amount or activity must be clear from context. | An ambitious description of your Japanese. For now. |
| 39 | I don't know. | しらない。 | Shiranai. | Casual. For information you don't have; can sound blunt. Shirimasen is polite. | A fact about your current supply of facts. |
| 40 | See you tomorrow! | またあした！ | Mata ashita! | Casual. Use when you expect to meet again tomorrow. | A goodbye with a small sequel. |


### Usage notes overridden in round two

These IDs differ from the original `phrases.ts`. The table above shows the round-two version.

| ID | Original note | Effective note (round two) |
| --- | --- | --- |
| 11 | Casual. Use ありがとうございます for a more polite thank-you. | Casual. Arigatō gozaimasu is a more polite thank-you. |
| 13 | Casual morning greeting. おはようございます is polite. | Casual morning greeting. Ohayō gozaimasu is polite. |
| 16 | For hot weather or air. Hot objects use 熱い, with the same reading. | For hot weather or feeling hot. |
| 23 | Casual request to pause. Add ください to be more polite. | Casual request to pause. Add kudasai to be more polite. |
| 39 | Casual. For information you don't have; can sound blunt. 知りません is polite. | Casual. For information you don't have; can sound blunt. Shirimasen is polite. |

## 2. Conversation challenges

Each challenge offers three choices, and every choice has its own Listen button.

- **Correct choice:** the app shows "Yes — {English of choice} {feedback}".
- **Wrong choice:** the app shows "Close, but that one means "{English}". Try another."

| # | Scene | Question | Choices (ID: Japanese · romaji · English) | Correct | Feedback shown after "Yes — Really? " etc. |
| --- | --- | --- | --- | --- | --- |
| 1 | Your friend says the tiny café has a rooftop pool. | You're surprised. What do you say? | 2: ほんと？ · Honto? · Really? / 10: またね！ · Mata ne! · See you! / 8: おなかすいた。 · Onaka suita. · I'm hungry. | 2 ほんと？ | A perfectly reasonable question about an unreasonable café. |
| 2 | You heard the meeting place. The time escaped. | Ask them to say it again. | 19: いいね！ · Ii ne! · That's nice! / 24: もういちどおねがいします。 · Mō ichido onegaishimasu. · One more time, please. / 11: ありがとう！ · Arigatō! · Thanks! | 24 もういちどおねがいします。 | Now you have a plan instead of a guess. |
| 3 | Your friend says they're hungry. So are you. | Keep it short. Agree with them. | 5: わたしも。 · Watashi mo. · Me too. / 3: ひさしぶり！ · Hisashiburi! · Long time no see! / 30: いつ？ · Itsu? · When? | 5 わたしも。 | Two hungry people. One very short conversation. |

The original feedback lines began with the Japanese answer, for example "ほんと？ — Really? …". The round-two lines dropped the Japanese, so the learner never sees the kana again when they answer correctly.

## 3. Review findings

Severity:
- **High:** a beginner could cause offence, or the content teaches something wrong.
- **Medium:** misleading by omission or inconsistent.
- **Low:** polish.

Every item is for the owner to decide.

### Potentially rude or misleading

| ID | Severity | Issue |
| --- | --- | --- |
| 4 なるほど。 | High | The note does not warn that なるほど to a teacher, boss or older person can sound evaluative or condescending. Learners are likely to use it on exactly those people. |
| 39 しらない。 | High | It can sound cold or dismissive, roughly "no idea, not my problem". The note says "can sound blunt", but beginners will still reach for it as their everyday "I don't know". In most cases わからない／わかりません is the safer default. Even しりません can sound curt to a stranger. |
| 22 うそ！ | Medium | It is fine with friends. With others, it can sound like you are calling the speaker a liar. The note says "tone matters" but does not say who it is safe with. |
| 1 げんき？ | Medium | It is shown as the equivalent of "How are you?". In practice げんき？ is "Keeping well?" for someone you haven't seen for a while. It is not a daily greeting, and learners may overuse it with people they see every day. |
| 16 あつい！ | Medium | The round-two note narrowed the meaning to weather and feeling hot. Spoken あつい also covers hot food, drinks and objects (熱い), which beginners need for "Careful, it's hot!". |
| 32 なんで？ | Low | The note covers its challenging tone. どうして？ is the softer option and could be named. |
| 31 だれ？ | Low | The note covers its bluntness. Learners could also be told about どなた？ as the polite form. |

### Natural Japanese and English equivalents

| ID | Severity | Issue |
| --- | --- | --- |
| 1 | Medium | "How are you?" over-promises. See above. |
| 5 わたしも。 | Low | It is natural and gender-neutral. Among friends, male speakers often say ぼくも／おれも. The owner may want a note on this, or may prefer to keep わたし as the safe neutral form. |
| 21 たしかに。 | Low | "That's true." works, and "Good point." may be closer to how it is used in conversation. |
| 24, 25 | Low | Both are natural. 24 could also be glossed "Could you say that again?", which matches the usage note. |
| 27 | Low | The note "Point out the word or phrase you mean; ask gently" reads awkwardly. A pattern would be clearer: "Say the word first: 〇〇って、どういう いみですか？". |
| Others | — | No issues found. The equivalents are short and idiomatic. |

### Romaji accuracy and consistency

- The macrons are consistent: Arigatō, Ohayō, Tanoshisō, Mō, Dō, Daijōbu and Ikō. Ii and Oishii follow modified Hepburn. The small っ is written as Chotto. No errors found.
- **Word division is inconsistent (Low).** Particles are split off, as in Da yo ne, Mata ne, Watashi mo and Ii ne, which is fine. But それで and たしかに are single lexicalised words, and they are also split: "Sore de?" and "Tashika ni.". Options:
  - Keep the current form, which helps beginners spot それ and たしか.
  - Change to "Sorede?" and "Tashikani." for strict word division.
- **27 Dō iu (Low).** The romaji is correct, but beginners will read "i-u" literally. The usual pronunciation is close to "dō yū". Consider adding a pronunciation hint to the note.
- **Notes mix scripts (Low).** Notes 11, 13, 23 and 39 give the polite form in romaji only, for example "Arigatō gozaimasu". In a hiragana-first course, it may be better to show both: "ありがとうございます (arigatō gozaimasu)".
- **1 joke (Low).** "Two syllables" is true for English syllables, but げんき is three morae (げ・ん・き). A teacher-facing audience may notice. Alternative: "Three sounds."

### Suitability for absolute beginners

- **Register is mixed (Medium).** About 34 phrases are casual and 6 are polite: 24, 25, 26, 27, 33 and 34. Not every note starts with "Casual." or "Polite."; for example, 15, 19, 20 and 21 do not. A beginner talking to a shop assistant or a stranger needs to know which one to use. The suggestion is to start every note with one consistent register word.
- **Long kana strings without spaces (Medium).** Phrases 24, 25 and 27 are hard for a beginner to parse in all-hiragana. Spacing between words, as in children's books, would help: もう いちど おねがいします。 This is a display suggestion only. It would change neither the data nor the audio.
- Every other phrase is short, high-frequency and appropriate for beginners.

### Written phrase vs audio input

- The text is consistent: the audio speaks exactly the displayed hiragana, including ！ and ？.
- **Pitch accent (Medium, unverified).** Because the speech engine receives kana only, it cannot tell kanji meanings apart. あつい is the main risk: 暑い and 熱い are あつ\い, while 厚い (thick) is flat. Some engines may choose the wrong accent. One option is to send the original kanji form, which already exists in `phrases.ts`, to the speech engine while still displaying hiragana.
- **Question intonation (Medium, unverified).** Casual questions without か rely on rising intonation: 1, 2, 7, 28–32 and 35. Device voices often read these flat, which turns げんき？ into a statement.
- No audible output has been checked. It depends on the voice installed on each device, so it needs a listening check on macOS, iOS and Android.

### Separating humour from meaning

- Every joke is shown under a "not a translation" label, and the usage note is shown separately.
- No joke contradicts or redefines its phrase.
- 38's joke, "An ambitious description of your Japanese", is the only one that refers to the learner. It is affectionate.
- The **challenge feedback** puts the humour directly after the meaning on one line, for example "Yes — Really? A perfectly reasonable question…". This is acceptable, but the joke is not labelled the way it is on the cards.
- The wrong-answer text "Close, but…" is inaccurate when the choice is clearly wrong, for example "See you!" for surprise. "Not this one —" would be more neutral.

## 4. Suggested improvements

None of these has been applied. If approved, they would go into a new content file or an override, the same way round two layered its changes. The original data stays intact, and the favourite IDs stay stable.

| ID | Field | Current | Suggested |
| --- | --- | --- | --- |
| 1 | English | How are you? | Keeping well? *(or keep it and add a note)* |
| 1 | Note | Casual. Good when catching up with someone you know. | Casual. For someone you haven't seen for a while; not an everyday "How are you?". |
| 1 | Joke | A complete welfare check. Two syllables. | A complete welfare check. Three sounds. |
| 4 | Note | When an explanation makes sense. It doesn't mean you agree. | When an explanation makes sense. It doesn't mean you agree. To a teacher or boss, そうなんですね (sō nan desu ne) sounds more respectful. |
| 16 | Note | For hot weather or feeling hot. | For hot weather, hot food or drinks, or feeling hot. |
| 22 | Note | Casual surprise with friends. Literally 'a lie'; tone matters. | Friends only. Literally 'a lie'. To others it can sound like you are calling them a liar. |
| 27 | Note | Polite form. Point out the word or phrase you mean; ask gently. | Polite. Say the word first, then ask: 〇〇って、どういう いみですか？ Said roughly "dō yū". |
| 39 | Note | Casual. For information you don't have; can sound blunt. Shirimasen is polite. | Casual and can sound cold. For everyday "I don't know", わからない (wakaranai) or わかりません is usually safer. |
| 11, 13, 23, 39 | Note | Polite form in romaji only | Show kana plus romaji, e.g. ありがとうございます (arigatō gozaimasu). |
| All | Note | Register stated sometimes | Start every note with "Casual." or "Polite." |
| 7, 21 | Romaji | Sore de? · Tashika ni. | Owner decides: keep as now or use Sorede? · Tashikani. |
| 24, 25, 27 | Display | Unspaced kana | Space between words for display only: もう いちど おねがいします。 |
| Challenges | Feedback | Yes — {English} {joke} | Yes — {kana} ({romaji}) {English}. {joke} — this restores the original's reinforcement of the Japanese. |
| Challenges | Wrong answer | Close, but that one means … | Not this one — that one means … |
| Audio | Speech input | Hiragana | Optional: send the kanji form to the speech engine for correct pitch while displaying hiragana. Needs a listening test either way. |

## Not verified

- Audible pronunciation, pitch and question intonation on real devices.
- Native-speaker or teacher judgement. That review is the owner's.
