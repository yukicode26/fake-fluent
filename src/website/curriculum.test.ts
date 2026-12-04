import { describe, expect, it } from 'vitest';
import { challenges, groups, phraseById, phrases, retiredIds } from './curriculum';
import { moods } from './packaging';

// v1 hiragana by ID (the expressions favourites saved before curriculum v2). An ID below 40 may only
// appear in the curriculum with exactly this expression; anything else must have a new ID.
const v1Kana = [
  'げんき？', 'ほんと？', 'ひさしぶり！', 'なるほど。', 'わたしも。', 'だよね。', 'それで？', 'おなかすいた。', 'つかれた。', 'またね！',
  'ありがとう！', 'ごめん。', 'おはよう！', 'おやすみ。', 'おいしい！', 'あつい！', 'さむい！', 'ねむい。', 'いいね！', 'たのしそう！',
  'たしかに。', 'うそ！', 'ちょっとまって。', 'もういちどおねがいします。', 'もうすこしゆっくりおねがいします。', 'わかりません。', 'どういういみですか？',
  'これ、なに？', 'どこ？', 'いつ？', 'だれ？', 'なんで？', 'これ、いくらですか？', 'これ、ください。', 'だいじょうぶ？', 'だいじょうぶ。', 'いこう！', 'すこしだけ。',
  'しらない。', 'またあした！',
];

describe('curriculum', () => {
  it('has 40 phrases with unique IDs, 10 per group', () => {
    expect(phrases).toHaveLength(40);
    expect(new Set(phrases.map(p => p.id)).size).toBe(40);
    for (const group of groups) expect(phrases.filter(p => p.group === group)).toHaveLength(10);
  });

  it('keeps v1 IDs only for unchanged expressions and gives new expressions new IDs', () => {
    for (const p of phrases) {
      if (p.id < 40) expect(p.kana).toBe(v1Kana[p.id]);
      else expect(v1Kana).not.toContain(p.kana);
    }
  });

  it('never reuses a retired ID; わかんない (51) is retired and わからない is 55', () => {
    for (const id of retiredIds) expect(phraseById.has(id)).toBe(false);
    expect(phraseById.get(55)).toMatchObject({ kana: 'わからない。', romaji: 'Wakaranai.', english: "I don't understand." });
    expect(phrases.some(p => p.kana === 'わかんない。')).toBe(false);
  });

  it('writes Japanese in hiragana with matching punctuation and Hepburn romaji', () => {
    const end = { '.': '。', '!': '！', '?': '？' } as Record<string, string>;
    for (const p of phrases) {
      expect(p.kana).toMatch(/^[ぁ-ゟ、]+[。！？]$/);
      expect(p.romaji).toMatch(/^[A-Z][a-zāō]*,?( [a-zāō]+,?)*[.!?]$/);
      expect(p.kana.at(-1)).toBe(end[p.romaji.at(-1)!]);
    }
  });

  it('keeps humour separate from meaning', () => {
    for (const p of phrases) {
      expect(p.english && p.note && p.joke).toBeTruthy();
      expect(p.joke).not.toBe(p.note);
    }
  });

  it('builds every challenge from current phrases with the answer among the options', () => {
    expect(challenges).toHaveLength(3);
    for (const c of challenges) {
      expect(c.options).toContain(c.answer);
      for (const id of c.options) expect(phraseById.has(id)).toBe(true);
    }
  });

  it('assigns expressions only to current phrases', () => {
    for (const id of Object.keys(moods).map(Number)) expect(phraseById.has(id)).toBe(true);
  });
});
