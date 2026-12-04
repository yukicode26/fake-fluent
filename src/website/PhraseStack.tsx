import type { Phrase } from './curriculum';

/** Hiragana, then optional Hepburn romaji, then short English. One renderer for the rice ball and practice. */
export function PhraseStack({ phrase, romaji }: { phrase: Phrase; romaji: boolean }) {
  const length = phrase.kana.length > 11 ? 'long' : phrase.kana.length > 6 ? 'mid' : 'short';
  return (
    <span className="cf-stack" data-length={length}>
      <span className="cf-kana" lang="ja">{phrase.kana}</span>
      {romaji && <span className="cf-romaji" lang="ja-Latn">{phrase.romaji}</span>}
      <span className="cf-english">{phrase.english}</span>
    </span>
  );
}
