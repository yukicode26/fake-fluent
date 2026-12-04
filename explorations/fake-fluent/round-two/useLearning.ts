import { useEffect, useState } from 'react';
import { phrases } from './phrases';

const key = 'fake-fluent-exploration-favourites-v1';
function readSaved() {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (!Array.isArray(value) || !value.every(id => Number.isInteger(id) && id >= 0 && id < phrases.length)) {
      return { ids: [] as number[], error: 'Your saved list could not be read. All 40 phrases are still available.' };
    }
    return { ids: [...new Set(value)] as number[], error: '' };
  } catch {
    return { ids: [] as number[], error: 'Local saving is unavailable. You can still browse the phrases.' };
  }
}
export function useLearning(start: number) {
  const [initial] = useState(readSaved);
  const [saved, setSaved] = useState(initial.ids);
  const [error, setError] = useState(initial.error);
  const [savedOnly, setSavedOnly] = useState(false);
  const [index, setIndex] = useState(start);
  const [revealed, setRevealed] = useState(false);
  const [reading, setReading] = useState(true);
  const [audio, setAudio] = useState('');
  const deck = savedOnly ? saved : phrases.map((_, id) => id);
  const current = deck.includes(index) ? index : deck[0];
  const phrase = phrases[current];
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return () => window.speechSynthesis?.cancel();
  }, []);
  function move(id: number) {
    window.speechSynthesis?.cancel();
    setIndex(id);
    setRevealed(false);
    setAudio('');
  }
  function pick(id: number) { setSavedOnly(false); move(id); }
  function step(direction: number) {
    move(deck[(deck.indexOf(current) + direction + deck.length) % deck.length]);
  }
  function random() {
    const rest = deck.filter(id => id !== current);
    if (rest.length) move(rest[Math.floor(Math.random() * rest.length)]);
  }
  function toggleSavedOnly() { setSavedOnly(!savedOnly); setRevealed(false); setAudio(''); }
  function save() {
    const next = saved.includes(current) ? saved.filter(id => id !== current) : [...saved, current];
    setSaved(next);
    try { localStorage.setItem(key, JSON.stringify(next)); setError(''); }
    catch { setError('Saved for this visit only. Your browser blocked local storage.'); }
  }
  function speak(id: number = current) {
    const synth = window.speechSynthesis;
    if (!synth || !('SpeechSynthesisUtterance' in window)) {
      setAudio('Audio is unavailable in this browser. Reading help is available.');
      return;
    }
    const voice = synth.getVoices().find(item => item.lang.toLowerCase().startsWith('ja'));
    if (!voice) { setAudio('No Japanese voice is available. Enable a Japanese device voice, or use reading help.'); return; }
    try {
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(phrases[id][1]);
      utterance.voice = voice;
      utterance.lang = 'ja-JP';
      utterance.rate = .88;
      utterance.onend = () => setAudio('Finished playing.');
      utterance.onerror = () => setAudio('Audio stopped. Try again, or use reading help.');
      setAudio('Playing Japanese audio…');
      synth.speak(utterance);
    } catch { setAudio('Audio could not play. Try again, or use reading help.'); }
  }
  return { current, phrase, deck, saved, error, savedOnly, revealed, reading, audio,
    counter: String(deck.indexOf(current) + 1).padStart(2, '0') + ' / ' + deck.length,
    move, pick, step, random, save, speak, toggleSavedOnly,
    reveal: () => setRevealed(!revealed), toggleReading: () => setReading(!reading),
    browse: () => setSavedOnly(false) };
}
export type Learning = ReturnType<typeof useLearning>;
