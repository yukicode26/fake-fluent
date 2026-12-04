// Candidate content layer (4 December 2026): curriculum v2 with わかんない replaced by わからない,
// spoken by device speech like the other 39. v2 stays unchanged until the owner approves.
// わからない is a different expression from わかんない (ID 51), so it takes a new ID (55); 51 is not reused.
import * as v2 from './content-v2.ts';
import type { Phrase } from './content-v2.ts';

export const { version, register, groups, challenges } = v2;
const wakaranai: Phrase = {
  id: 55, group: 'Survive the Conversation', english: "I don't understand.", kana: 'わからない。', romaji: 'Wakaranai.',
  note: "Plain casual form. Also the safe way to say 'I don't know'. わかりません (wakarimasen) is polite.",
  joke: "The most useful thing to know when you don't know.",
};
export const phrases: Phrase[] = v2.phrases.map(p => p.id === 51 ? wakaranai : p);
