import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SPEECH_RATE, SPEECH_TIMEOUT_MS, createSpeaker, type SpeechEnvironment, type SpeechEvent } from './speech';

type FakeUtterance = { text: string; voice: unknown; lang: string; rate: number; onstart: (() => void) | null; onend: (() => void) | null; onerror: (() => void) | null };

function fakeSpeech(voices = [{ lang: 'en-GB' }, { lang: 'ja-JP' }]) {
  const spoken: FakeUtterance[] = [];
  let cancels = 0;
  const env: SpeechEnvironment = {
    synth: {
      getVoices: () => voices,
      speak: (u: never) => { spoken.push(u); },
      // Real browsers report an interrupted utterance as an error when it is cancelled.
      cancel: () => { cancels++; spoken.forEach(u => u.onerror?.()); },
    },
    Utterance: class { voice: unknown = null; lang = ''; rate = 1; onstart = null; onend = null; onerror = null; text: string; constructor(text: string) { this.text = text; } },
  };
  return { env, spoken, cancels: () => cancels };
}

describe('createSpeaker', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => { vi.clearAllTimers(); vi.useRealTimers(); });
  it('speaks the given kana with a Japanese voice at the approved rate', () => {
    const { env, spoken } = fakeSpeech();
    expect(createSpeaker(env).speak('わからない。', () => {})).toBe('started');
    expect(spoken[0]).toMatchObject({ text: 'わからない。', lang: 'ja-JP', rate: SPEECH_RATE, voice: { lang: 'ja-JP' } });
    expect(SPEECH_RATE).toBe(0.88);
    expect(SPEECH_TIMEOUT_MS).toBe(12_000);
  });

  it('reports start and end so the mouth can follow playback', () => {
    const { env, spoken } = fakeSpeech();
    const events: SpeechEvent[] = [];
    createSpeaker(env).speak('げんき？', e => events.push(e));
    spoken[0].onstart!();
    spoken[0].onend!();
    expect(events).toEqual(['start', 'end']);
  });

  it('ignores events from a replaced utterance so a stale end cannot close the new one', () => {
    const { env, spoken } = fakeSpeech();
    const speaker = createSpeaker(env);
    const events: string[] = [];
    speaker.speak('ほんと？', e => events.push('first:' + e));
    speaker.speak('まじで？', e => events.push('second:' + e)); // cancels the first (fake fires its onerror)
    spoken[0].onend!();
    spoken[1].onstart!();
    expect(events).toEqual(['second:start']);
  });

  it('cancel stops speech and silences pending events', () => {
    const { env, spoken, cancels } = fakeSpeech();
    const speaker = createSpeaker(env);
    const events: SpeechEvent[] = [];
    speaker.speak('いこう！', e => events.push(e));
    speaker.cancel();
    spoken[0].onstart!();
    expect(events).toEqual([]);
    expect(cancels()).toBeGreaterThan(0);
  });

  it('handles missing speech support, missing Japanese voices and engine errors', () => {
    expect(createSpeaker({}).speak('げんき？', () => {})).toBe('unsupported');
    expect(createSpeaker(fakeSpeech([{ lang: 'en-US' }]).env).speak('げんき？', () => {})).toBe('no-voice');
    const broken = fakeSpeech();
    broken.env.synth!.speak = () => { throw new Error('synthesis-failed'); };
    expect(createSpeaker(broken.env).speak('げんき？', () => {})).toBe('failed');
    expect(() => createSpeaker({}).cancel()).not.toThrow();
  });

  it('reports a playback error for the current utterance', () => {
    const { env, spoken } = fakeSpeech();
    const events: SpeechEvent[] = [];
    createSpeaker(env).speak('つかれた。', e => events.push(e));
    spoken[0].onerror!();
    expect(events).toEqual(['error']);
  });

  it('bounds a request that never starts, ignores its late events and stops adding utterances after timeout', () => {
    const { env, spoken } = fakeSpeech();
    const speaker = createSpeaker(env);
    const events: SpeechEvent[] = [];
    speaker.speak('げんき？', e => events.push(e));
    vi.advanceTimersByTime(SPEECH_TIMEOUT_MS - 1);
    expect(events).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(events).toEqual(['timeout']); // cancel's synchronous error must be ignored too
    spoken[0].onstart!(); spoken[0].onend!(); spoken[0].onerror!();
    for (let i = 0; i < 10; i++) expect(speaker.speak('ほんと？', e => events.push(e))).toBe('stalled');
    vi.advanceTimersByTime(120_000);
    expect(events).toEqual(['timeout']);
    expect(spoken).toHaveLength(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('also bounds playback that starts but never finishes, without extending the total deadline', () => {
    const { env, spoken } = fakeSpeech();
    const events: SpeechEvent[] = [];
    createSpeaker(env).speak('げんき？', e => events.push(e));
    vi.advanceTimersByTime(SPEECH_TIMEOUT_MS - 100);
    spoken[0].onstart!();
    vi.advanceTimersByTime(100);
    expect(events).toEqual(['start', 'timeout']);
    expect(vi.getTimerCount()).toBe(0);
  });

  it.each(['end', 'error'] as const)('clears the deadline on %s and ignores duplicate terminal events', event => {
    const { env, spoken } = fakeSpeech();
    const speaker = createSpeaker(env);
    const events: SpeechEvent[] = [];
    speaker.speak('げんき？', e => events.push(e));
    spoken[0][event === 'end' ? 'onend' : 'onerror']!();
    expect(vi.getTimerCount()).toBe(0);
    spoken[0].onstart!(); spoken[0].onend!(); spoken[0].onerror!();
    vi.advanceTimersByTime(SPEECH_TIMEOUT_MS);
    expect(events).toEqual([event]);
    expect(speaker.speak('ほんと？', () => {})).toBe('started');
  });

  it('cancels the deadline on navigation or unmount without disabling a later request', () => {
    const { env, spoken } = fakeSpeech();
    const speaker = createSpeaker(env);
    const events: SpeechEvent[] = [];
    speaker.speak('げんき？', e => events.push(e));
    speaker.cancel();
    vi.advanceTimersByTime(SPEECH_TIMEOUT_MS);
    spoken[0].onstart!(); spoken[0].onerror!();
    expect(events).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
    expect(speaker.speak('ほんと？', () => {})).toBe('started');
  });

  it('replaces the deadline and ignores old events without timing out newer content', () => {
    const { env, spoken } = fakeSpeech();
    const speaker = createSpeaker(env);
    const events: string[] = [];
    speaker.speak('げんき？', e => events.push('old:' + e));
    vi.advanceTimersByTime(6000);
    speaker.speak('ほんと？', e => events.push('new:' + e));
    spoken[1].onstart!();
    spoken[0].onstart!(); spoken[0].onend!(); spoken[0].onerror!();
    vi.advanceTimersByTime(6000);
    expect(events).toEqual(['new:start']);
    spoken[1].onend!();
    vi.advanceTimersByTime(SPEECH_TIMEOUT_MS);
    expect(events).toEqual(['new:start', 'new:end']);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('ignores a cancelled deadline callback even if it was already queued when newer speech began', () => {
    const schedule = vi.spyOn(globalThis, 'setTimeout');
    try {
      const { env, spoken } = fakeSpeech();
      const speaker = createSpeaker(env);
      const events: string[] = [];
      speaker.speak('げんき？', e => events.push('old:' + e));
      const oldDeadline = schedule.mock.calls.at(-1)![0] as () => void;
      speaker.cancel();
      speaker.speak('ほんと？', e => events.push('new:' + e));
      oldDeadline();
      spoken[1].onstart!(); spoken[1].onend!();
      expect(events).toEqual(['new:start', 'new:end']);
      expect(speaker.speak('わからない。', () => {})).toBe('started');
    } finally { schedule.mockRestore(); }
  });

  it('clears the timer when speak throws or completes synchronously', () => {
    const { env } = fakeSpeech();
    env.synth!.speak = () => { throw new Error('engine failed'); };
    expect(createSpeaker(env).speak('げんき？', () => {})).toBe('failed');
    expect(vi.getTimerCount()).toBe(0);
    env.synth!.speak = u => (u as FakeUtterance).onend!();
    const events: SpeechEvent[] = [];
    createSpeaker(env).speak('げんき？', e => events.push(e));
    vi.advanceTimersByTime(SPEECH_TIMEOUT_MS);
    expect(events).toEqual(['end']);
    expect(vi.getTimerCount()).toBe(0);
  });
});
