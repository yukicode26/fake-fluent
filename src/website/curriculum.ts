// FAKE FLUENT curriculum — final, human-approved 4 December 2026 (casual Japanese for friends).
// Source of truth for production. Generated once from the approved preview layer
// (explorations/claude-fake-fluent/content-v2-wakaranai.ts); edit here from now on.
//
// IDs are favourites-storage IDs and must never be reused for a different expression:
// - 0–39: v1 IDs, kept only where the Japanese is unchanged.
// - 40–55: expressions introduced after v1. 51 (わかんない) was replaced by 55 (わからない).
// Romaji: modified Hepburn, macrons for long vowels, particles written as separate words.
// Audio: every phrase is spoken from `kana` by the browser's Japanese voice (approved by ear).

export const register = 'Casual Japanese for friends';
export const groups = ['Hello & Goodbye', 'Fake a Conversation', 'Feel Something', 'Survive the Conversation'] as const;
export type Group = (typeof groups)[number];

export type Phrase = {
  id: number; group: Group; english: string; kana: string; romaji: string;
  note: string; // usage context, shown after reveal
  joke: string; // humour, always presented as "not a translation"
};
export type Challenge = { scene: string; prompt: string; options: number[]; answer: number; feedback: string };

/** IDs that existed once and must never be reused. */
export const retiredIds = [15, 16, 18, 23, 24, 25, 26, 28, 29, 30, 32, 33, 35, 37, 38, 51] as const;

const [hello, chat, feel, survive] = groups;

/** Display order is shelf order. */
export const phrases: Phrase[] = [
  { id: 0, group: hello, english: 'How are you?', kana: 'げんき？', romaji: 'Genki?', note: "To a friend you haven't seen for a while. Not an everyday hello for someone you see daily.", joke: 'A complete welfare check. Three sounds.' },
  { id: 12, group: hello, english: 'Morning!', kana: 'おはよう！', romaji: 'Ohayō!', note: 'Morning greeting for friends. おはようございます (ohayō gozaimasu) is the polite version.', joke: 'Proof you have made it out of bed.' },
  { id: 2, group: hello, english: 'Long time no see!', kana: 'ひさしぶり！', romaji: 'Hisashiburi!', note: "When you haven't seen someone for a while, whether it's weeks or years.", joke: 'Three months. Six years. Same opening line.' },
  { id: 40, group: hello, english: 'Not bad.', kana: 'まあまあ。', romaji: 'Māmā.', note: 'A modest "not bad", often the reply to げんき？ (genki?). Also for food, films and exam results.', joke: 'Neither a complaint nor a compliment. Diplomatically perfect.' },
  { id: 10, group: hello, english: 'Thanks!', kana: 'ありがとう！', romaji: 'Arigatō!', note: 'Everyday thanks between friends. ありがとうございます (arigatō gozaimasu) is the polite version.', joke: 'Small word. Considerable mileage.' },
  { id: 11, group: hello, english: 'Sorry.', kana: 'ごめん。', romaji: 'Gomen.', note: 'For small things with friends. ごめんね (gomen ne) sounds softer.', joke: 'For the small things. The big things need more words.' },
  { id: 9, group: hello, english: 'See you!', kana: 'またね！', romaji: 'Mata ne!', note: 'Goodbye to a friend you expect to see again.', joke: 'A warm exit. No calendar invite required.' },
  { id: 39, group: hello, english: 'See you tomorrow!', kana: 'またあした！', romaji: 'Mata ashita!', note: 'When you expect to meet again tomorrow.', joke: 'A goodbye with a small sequel.' },
  { id: 13, group: hello, english: 'Good night.', kana: 'おやすみ。', romaji: 'Oyasumi.', note: 'When going to bed, or saying goodbye late at night.', joke: 'A strong finish to a very horizontal plan.' },
  { id: 41, group: hello, english: 'Take care!', kana: 'きをつけてね！', romaji: 'Ki o tsukete ne!', note: "When a friend heads home or sets off on a trip. Literally 'be careful'.", joke: 'A small safety briefing, delivered at the door.' },

  { id: 1, group: chat, english: 'Really?', kana: 'ほんと？', romaji: 'Honto?', note: 'Surprise. Your tone can also make it sound doubtful.', joke: 'For news ranging from lunch plans to a second moon.' },
  { id: 42, group: chat, english: 'Seriously?', kana: 'まじで？', romaji: 'Maji de?', note: 'Slang, stronger than ほんと？ (honto?). Friends only; avoid it with teachers or at work.', joke: 'For news that needs both eyebrows.' },
  { id: 3, group: chat, english: 'I see.', kana: 'なるほど。', romaji: 'Naruhodo.', note: "When an explanation makes sense. It doesn't mean you agree. Fine with friends, but to a teacher or boss it can sound like you're grading them.", joke: 'The information has landed. Unpacking may take a moment.' },
  { id: 43, group: chat, english: 'Oh, I see.', kana: 'そうなんだ。', romaji: 'Sō nan da.', note: "When you've just learned something new. Shows you're listening.", joke: "You didn't know. Now you do. Very gracefully." },
  { id: 5, group: chat, english: 'I know, right?', kana: 'だよね。', romaji: 'Da yo ne.', note: 'Agree when a friend says what you were already thinking.', joke: 'A tiny committee. A unanimous decision.' },
  { id: 20, group: chat, english: "That's true.", kana: 'たしかに。', romaji: 'Tashika ni.', note: "Agree with a friend's point, even one you hadn't considered.", joke: 'They have a point. Annoying, but fair.' },
  { id: 4, group: chat, english: 'Me too.', kana: 'わたしも。', romaji: 'Watashi mo.', note: 'When the same applies to you. Anyone can say it; with friends many men say ぼくも (boku mo) or おれも (ore mo).', joke: 'Someone else did the talking. Excellent teamwork.' },
  { id: 6, group: chat, english: 'And then?', kana: 'それで？', romaji: 'Sore de?', note: 'Invite a friend to continue their story. Tone matters.', joke: 'You are now officially invested in the plot.' },
  { id: 21, group: chat, english: 'No way!', kana: 'うそ！', romaji: 'Uso!', note: "Surprise between friends. Literally 'a lie', so with anyone else it can sound like you're calling them a liar.", joke: 'Surprise, with a very short delivery time.' },
  { id: 44, group: chat, english: 'Of course!', kana: 'もちろん！', romaji: 'Mochiron!', note: "A cheerful yes. Said flatly, it can sound like 'obviously'.", joke: 'Confidence, available before the question has finished.' },

  { id: 45, group: feel, english: 'Amazing!', kana: 'すごい！', romaji: 'Sugoi!', note: 'For anything impressive: a view, a skill, some news. Your tone carries the meaning.', joke: 'Works on fireworks, mountains and a friend who parallel parked.' },
  { id: 46, group: feel, english: 'Cute!', kana: 'かわいい！', romaji: 'Kawaii!', note: 'For people, animals and things. Very common and always positive.', joke: 'Applies to puppies, erasers and, occasionally, small trucks.' },
  { id: 14, group: feel, english: 'Delicious!', kana: 'おいしい！', romaji: 'Oishii!', note: 'For food or drink you enjoy.', joke: 'A food review without a six-paragraph backstory.' },
  { id: 47, group: feel, english: 'Lucky you!', kana: 'いいなあ！', romaji: 'Ii nā!', note: "Friendly envy at a friend's good news, never bitter.", joke: 'Envy, but make it friendly.' },
  { id: 48, group: feel, english: "That's good!", kana: 'よかった！', romaji: 'Yokatta!', note: "Relief or happiness about how something turned out. Also 'Glad to hear it!'.", joke: 'The sound of a problem leaving the room.' },
  { id: 7, group: feel, english: "I'm hungry.", kana: 'おなかすいた。', romaji: 'Onaka suita.', note: 'A statement, not automatically a request for food.', joke: 'At last. A feeling with a practical solution.' },
  { id: 8, group: feel, english: "I'm tired.", kana: 'つかれた。', romaji: 'Tsukareta.', note: 'For feeling worn out after doing something.', joke: 'Your most transferable skill.' },
  { id: 17, group: feel, english: "I'm sleepy.", kana: 'ねむい。', romaji: 'Nemui.', note: 'You want to sleep. Different from being tired after effort.', joke: 'Your eyelids have submitted their notice.' },
  { id: 19, group: feel, english: 'Sounds fun!', kana: 'たのしそう！', romaji: 'Tanoshisō!', note: 'For something that looks or sounds enjoyable.', joke: 'Optimism. Before the group chat picks a date.' },
  { id: 49, group: feel, english: 'What a pain.', kana: 'めんどくさい。', romaji: 'Mendokusai.', note: "About chores or hassle. Said about a friend's request, it sounds rude.", joke: 'Effort spent complaining about effort.' },

  { id: 50, group: survive, english: 'Probably.', kana: 'たぶん。', romaji: 'Tabun.', note: "More sure than 'maybe', softer than a firm yes.", joke: 'A commitment with a generous exit.' },
  { id: 55, group: survive, english: "I don't understand.", kana: 'わからない。', romaji: 'Wakaranai.', note: "Plain casual form. Also the safe way to say 'I don't know'. わかりません (wakarimasen) is polite.", joke: "The most useful thing to know when you don't know." },
  { id: 22, group: survive, english: 'Hang on.', kana: 'ちょっとまって。', romaji: 'Chotto matte.', note: 'Ask a friend to pause. ちょっとまってください (chotto matte kudasai) is polite.', joke: 'Your brain is still putting its shoes on.' },
  { id: 52, group: survive, english: 'One more time.', kana: 'もういっかい。', romaji: 'Mō ikkai.', note: 'Ask a friend to say it again. もういっかい おねがい (mō ikkai onegai) is softer.', joke: 'Cheaper than guessing the meeting time.' },
  { id: 31, group: survive, english: 'Why?', kana: 'なんで？', romaji: 'Nande?', note: 'Tone can express curiosity or a challenge. どうして？ (dōshite?) is softer.', joke: 'One question. Potentially a very long answer.' },
  { id: 27, group: survive, english: "What's this?", kana: 'これ、なに？', romaji: 'Kore, nani?', note: 'Ask about something near you.', joke: 'Curiosity, with very little paperwork.' },
  { id: 34, group: survive, english: 'Are you OK?', kana: 'だいじょうぶ？', romaji: 'Daijōbu?', note: "Check on someone's condition. Not the same as 'How are you?'.", joke: "For when a chair makes a noise it shouldn't." },
  { id: 36, group: survive, english: "Let's go!", kana: 'いこう！', romaji: 'Ikō!', note: 'Invite someone to go together.', joke: 'A plan with excellent forward momentum.' },
  { id: 53, group: survive, english: 'Just kidding!', kana: 'うそだよ！', romaji: 'Uso da yo!', note: "Right after a joke or a tease. Literally 'it's a lie'.", joke: "The emergency exit for a joke that didn't land." },
  { id: 54, group: survive, english: 'Oh well.', kana: 'しょうがない。', romaji: 'Shō ga nai.', note: "Accepting something you can't change. Literally 'there's no way around it'.", joke: 'A shrug, in words. Fits in any pocket.' },
];

/** Options and answers are phrase IDs. Feedback is the joke shown after the kana, romaji and English. */
export const challenges: Challenge[] = [
  { scene: 'Your friend says the tiny café has a rooftop pool.', prompt: "You're surprised. What do you say?", options: [1, 9, 7], answer: 1, feedback: 'A perfectly reasonable question about an unreasonable café.' },
  { scene: 'You heard the meeting place. The time escaped.', prompt: 'Ask them to say it again.', options: [50, 52, 10], answer: 52, feedback: 'Now you have a plan instead of a guess.' },
  { scene: "Your friend says they're hungry. So are you.", prompt: 'Keep it short. Agree with them.', options: [4, 2, 13], answer: 4, feedback: 'Two hungry people. One very short conversation.' },
];

export const phraseById = new Map(phrases.map(p => [p.id, p]));
