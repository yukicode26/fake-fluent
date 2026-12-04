// Browser speech synthesis for every phrase (approved by ear on 4 December 2026).
// One utterance at a time; events from an utterance that was replaced or cancelled are ignored,
// so a late "end" or "error" can never close the mouth on the phrase that is playing now.

/** Approved playback speed. */
export const SPEECH_RATE = 0.88;
/** Total deadline for these short curriculum phrases, including engine startup. */
export const SPEECH_TIMEOUT_MS = 12_000;

export type SpeechEvent = 'start' | 'end' | 'error' | 'timeout';
export type SpeakResult = 'started' | 'unsupported' | 'no-voice' | 'failed' | 'stalled';

type VoiceLike = { lang: string };
type UtteranceLike = {
  voice: unknown; lang: string; rate: number;
  onstart: (() => void) | null; onend: (() => void) | null; onerror: (() => void) | null;
};
export type SpeechEnvironment = {
  synth?: { getVoices(): VoiceLike[]; speak(utterance: never): void; cancel(): void };
  Utterance?: new (text: string) => UtteranceLike;
};

export function browserSpeech(): SpeechEnvironment {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return {};
  return { synth: window.speechSynthesis as unknown as SpeechEnvironment['synth'], Utterance: window.SpeechSynthesisUtterance as unknown as SpeechEnvironment['Utterance'] };
}

export function createSpeaker(env: SpeechEnvironment) {
  let current = 0;
  let watchdog: ReturnType<typeof setTimeout> | undefined;
  let stalled = false;
  function clearWatchdog() { clearTimeout(watchdog); watchdog = undefined; }
  function cancel() {
    current++;
    clearWatchdog();
    if (stalled) return;
    try { env.synth?.cancel(); } catch { /* ignore */ }
  }
  return {
    /** Some browsers load voices lazily; asking early makes the first Listen more reliable. */
    warm() { try { env.synth?.getVoices(); } catch { /* ignore */ } },
    /** Stops any speech and invalidates its pending events. Safe to call at any time. */
    cancel,
    speak(text: string, onEvent: (event: SpeechEvent) => void): SpeakResult {
      cancel();
      const id = current;
      // A timed-out engine may still hold a broken native queue. Do not add more requests this visit.
      if (stalled) return 'stalled';
      const { synth, Utterance } = env;
      if (!synth || !Utterance) return 'unsupported';
      try {
        const voice = synth.getVoices().find(item => item.lang.toLowerCase().startsWith('ja'));
        if (!voice) return 'no-voice';
        const utterance = new Utterance(text);
        utterance.voice = voice;
        utterance.lang = 'ja-JP';
        utterance.rate = SPEECH_RATE;
        const report = (event: SpeechEvent) => () => {
          if (id !== current) return;
          if (event !== 'start') { current++; clearWatchdog(); }
          onEvent(event);
        };
        utterance.onstart = report('start');
        utterance.onend = report('end');
        utterance.onerror = report('error');
        watchdog = setTimeout(() => {
          if (id !== current) return;
          cancel(); // invalidate events before native cancellation can report an interruption
          stalled = true;
          onEvent('timeout');
        }, SPEECH_TIMEOUT_MS);
        synth.speak(utterance as never);
        return 'started';
      } catch {
        cancel();
        return 'failed';
      }
    },
  };
}
export type Speaker = ReturnType<typeof createSpeaker>;
