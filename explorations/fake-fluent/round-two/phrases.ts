import { phrases as originals, challenges as originalChallenges } from '../phrases';

// Keep the original IDs stable so existing browser favourites still work.
const hiragana = [
  'げんき？', 'ほんと？', 'ひさしぶり！', 'なるほど。', 'わたしも。',
  'だよね。', 'それで？', 'おなかすいた。', 'つかれた。', 'またね！',
  'ありがとう！', 'ごめん。', 'おはよう！', 'おやすみ。', 'おいしい！',
  'あつい！', 'さむい！', 'ねむい。', 'いいね！', 'たのしそう！',
  'たしかに。', 'うそ！', 'ちょっとまって。', 'もういちどおねがいします。',
  'もうすこしゆっくりおねがいします。', 'わかりません。', 'どういういみですか？',
  'これ、なに？', 'どこ？', 'いつ？', 'だれ？', 'なんで？', 'これ、いくらですか？',
  'これ、ください。', 'だいじょうぶ？', 'だいじょうぶ。', 'いこう！', 'すこしだけ。',
  'しらない。', 'またあした！',
] as const;
const notes: Record<number, string> = {
  10: 'Casual. Arigatō gozaimasu is a more polite thank-you.',
  12: 'Casual morning greeting. Ohayō gozaimasu is polite.',
  15: 'For hot weather or feeling hot.',
  22: 'Casual request to pause. Add kudasai to be more polite.',
  38: "Casual. For information you don't have; can sound blunt. Shirimasen is polite.",
};
// Modified Hepburn: macrons for long o/u; retain ii in words such as oishii.
export const phrases = originals.map(([english, , romaji, note, joke], id) =>
  [english, hiragana[id], romaji, notes[id] ?? note, joke] as const,
);
export type BeginnerPhrase = (typeof phrases)[number];
const feedback = [
  'A perfectly reasonable question about an unreasonable café.',
  'Now you have a plan instead of a guess.',
  'Two hungry people. One very short conversation.',
];
export const challenges = originalChallenges.map((challenge, id) => ({ ...challenge, feedback: feedback[id] }));
