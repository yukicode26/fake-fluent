import { useEffect, useState } from 'react';
import { phraseById, phrases } from './curriculum';
import { browserSpeech, createSpeaker, type SpeakResult, type SpeechEnvironment } from './speech';
import { browserStorage, loadFavourites, saveFavourites, type StorageLike } from './storage';

const knownIds: ReadonlySet<number> = new Set(phrases.map(p => p.id));
export const allIds = phrases.map(p => p.id);

/** Next or previous ID in a deck, wrapping at both ends. */
export function stepIn(deck: readonly number[], current: number, direction: number): number {
  return deck[(deck.indexOf(current) + direction + deck.length) % deck.length];
}

/** A different ID from the deck, or the current one when it is the only choice. */
export function randomOther(deck: readonly number[], current: number, random = Math.random): number {
  const rest = deck.filter(id => id !== current);
  return rest.length ? rest[Math.floor(random() * rest.length)] : current;
}

const audioMessages: Record<Exclude<SpeakResult, 'started'>, string> = {
  unsupported: 'Audio is unavailable in this browser. Reading help is available.',
  'no-voice': 'No Japanese voice is available. Enable a Japanese device voice, or use reading help.',
  failed: 'Audio could not play. Try again, or use reading help.',
  stalled: "Audio isn't responding in this browser. Try another browser for audio. You can still read and practise here.",
};
const storageMessages = {
  unreadable: 'Your saved list could not be read. Keeping a sticker will start a new list.',
  unavailable: 'Local saving is unavailable. You can still browse the phrases.',
  blocked: 'Saved for this visit only. Your browser blocked local storage.',
};

/** Learning state for one visit: current phrase, reveal, romaji, favourites and audio. */
export function useLearning({ storage = browserStorage(), speech = browserSpeech(), onNavigate }: { storage?: StorageLike | null; speech?: SpeechEnvironment; onNavigate?: () => void } = {}) {
  const [initial] = useState(() => loadFavourites(storage, knownIds));
  const [saved, setSaved] = useState(initial.ids);
  const [storageMessage, setStorageMessage] = useState(initial.problem ? storageMessages[initial.problem] : '');
  const [savedOnly, setSavedOnly] = useState(false);
  const [index, setIndex] = useState(allIds[0]);
  const [revealed, setRevealed] = useState(false);
  const [reading, setReading] = useState(true);
  const [audio, setAudio] = useState('');
  const [talking, setTalking] = useState(false);
  const [speaker] = useState(() => createSpeaker(speech));

  useEffect(() => {
    speaker.warm();
    return () => speaker.cancel();
  }, [speaker]);

  const deck = savedOnly ? saved : allIds;
  const current = deck.includes(index) ? index : deck[0];
  const phrase = current === undefined ? undefined : phraseById.get(current);

  function silence() { speaker.cancel(); setTalking(false); setAudio(''); }
  function move(id: number) { onNavigate?.(); silence(); setIndex(id); setRevealed(false); }
  function speak(id: number | undefined = current) {
    if (id === undefined) return;
    setTalking(false);
    setAudio('Starting Japanese audio…');
    const result = speaker.speak(phraseById.get(id)!.kana, event => {
      setTalking(event === 'start');
      setAudio(event === 'start' ? 'Playing Japanese audio…' : event === 'end' ? 'Finished playing.' : event === 'timeout' ? audioMessages.stalled : 'Audio stopped. Try again, or use reading help.');
    });
    if (result !== 'started') setAudio(audioMessages[result]);
  }
  function save() {
    if (current === undefined) return;
    const next = saved.includes(current) ? saved.filter(id => id !== current) : [...saved, current];
    if (savedOnly) {
      onNavigate?.();
      if (!next.includes(current)) { silence(); setRevealed(false); }
    }
    setSaved(next);
    setStorageMessage(saveFavourites(storage, next) ? '' : storageMessages.blocked);
  }

  return {
    current, phrase, deck, saved, savedOnly, revealed, reading, audio, talking, storageMessage,
    counter: String(deck.indexOf(current ?? -1) + 1).padStart(2, '0') + ' / ' + deck.length,
    move, speak, save, silence,
    pick: (id: number) => { setSavedOnly(false); move(id); },
    step: (direction: number) => { if (current !== undefined) move(stepIn(deck, current, direction)); },
    random: () => { if (current !== undefined) move(randomOther(deck, current)); },
    reveal: () => setRevealed(!revealed),
    toggleReading: () => setReading(!reading),
    toggleSavedOnly: () => { onNavigate?.(); silence(); setSavedOnly(!savedOnly); setRevealed(false); },
    browse: () => { onNavigate?.(); silence(); setSavedOnly(false); setRevealed(false); },
  };
}
export type Learning = ReturnType<typeof useLearning>;
