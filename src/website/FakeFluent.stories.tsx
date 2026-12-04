import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { FakeFluent } from './FakeFluent';
import { SPEECH_TIMEOUT_MS, type SpeechEnvironment } from './speech';
import { FAVOURITES_KEY, LEGACY_FAVOURITES_KEYS, QUICK_MODE_KEY, type StorageLike } from './storage';

// Stories inject in-memory storage and a scripted speech engine, so tests never touch real localStorage or audio.
// These check playback behaviour only; pronunciation was verified by a person, not by these tests.
function memoryStorage(initial: Record<string, string> = {}): StorageLike & { data: Record<string, string> } {
  const data = { ...initial };
  return { data, getItem: key => data[key] ?? null, setItem: (key, value) => { data[key] = value; } };
}
function scriptedSpeech(voices = [{ lang: 'ja-JP' }]): SpeechEnvironment & { spoken: string[] } {
  const spoken: string[] = [];
  return {
    spoken,
    synth: {
      getVoices: () => voices,
      cancel: () => {},
      speak: (u: never) => {
        const utterance = u as { text: string; onstart: () => void; onend: () => void };
        spoken.push(utterance.text);
        setTimeout(() => utterance.onstart(), 20);
        setTimeout(() => utterance.onend(), 400);
      },
    },
    Utterance: class { voice = null; lang = ''; rate = 1; onstart = null; onend = null; onerror = null; text: string; constructor(text: string) { this.text = text; } },
  };
}
const mouthOpen = (root: HTMLElement) => root.querySelector('.og-ball ellipse.og-mouth[rx="9"]') !== null;

const meta = {
  title: 'Website/FAKE FLUENT',
  component: FakeFluent,
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    docs: { description: { component: 'The approved One Rice Ball page. Number shortcuts work only with a numbered learning button focused; arrows browse within the rice ball section. Navigation invalidates pending Eat transitions. Removing the current kept phrase or advancing practice cancels speech; practice focuses the new question. Audio requests have a 12-second total deadline; a stall stops further audio requests for this page visit and announces another-browser guidance while reading and practice remain available. Stories inject storage and scripted speech; pronunciation is verified by ear. Stall stories accelerate only the watchdog timer; Node tests verify the real deadline. This does not repair the native Firefox cancellation/replay failure.' } },
  },
  argTypes: { storage: { control: false }, speech: { control: false } },
} satisfies Meta<typeof FakeFluent>;
export default meta;
type Story = StoryObj<typeof meta>;

type PendingUtterance = { onstart: (() => void) | null; onend: (() => void) | null; onerror: (() => void) | null };
function controlledSpeech() {
  const pending: PendingUtterance[] = [];
  let cancellations = 0;
  const env: SpeechEnvironment = {
    synth: {
      getVoices: () => [{ lang: 'ja-JP' }],
      speak: utterance => { pending.push(utterance); },
      cancel: () => { cancellations++; },
    },
    Utterance: class { voice = null; lang = ''; rate = 1; onstart = null; onend = null; onerror = null; },
  };
  return { ...env, pending, cancellations: () => cancellations };
}

export const PullListenEat: Story = {
  args: { storage: memoryStorage(), speech: scriptedSpeech() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const speech = args.speech as ReturnType<typeof scriptedSpeech>;
    await expect(canvas.getByText('How are you?', { selector: '.og-label-en' })).toBeInTheDocument();
    await expect(canvasElement.querySelector('main [lang="ja"]')).toBeNull();

    await userEvent.click(canvas.getByRole('button', { name: /Pull/ }));
    await expect(canvas.getByText('げんき？', { selector: 'main .cf-kana' })).toHaveAttribute('lang', 'ja');
    await expect(canvas.getByText('Genki?', { selector: 'main .cf-romaji' })).toHaveAttribute('lang', 'ja-Latn');
    await expect(canvas.getByRole('heading', { name: 'How to use' })).toBeInTheDocument();
    await expect(canvas.getByRole('heading', { name: /Tasting note/ })).toHaveTextContent('(not a translation)');

    await userEvent.click(canvas.getByRole('button', { name: /Listen Hear it/ }));
    await expect(speech.spoken).toEqual(['げんき？']);
    await waitFor(() => expect(mouthOpen(canvasElement)).toBe(true));
    await waitFor(() => expect(canvasElement.querySelector('.og-status')).toHaveTextContent('Finished playing.'));
    await expect(mouthOpen(canvasElement)).toBe(false);

    await userEvent.click(canvas.getByRole('button', { name: 'Romaji on' }));
    await expect(canvasElement.querySelector('.cf-romaji')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Romaji off' }));

    await userEvent.click(canvas.getByRole('button', { name: /Eat/ }));
    await expect(await canvas.findByText('Morning!', { selector: '.og-label-en' })).toBeInTheDocument();
    await expect(canvas.getByText(/Rice balls eaten:/)).toHaveTextContent('Rice balls eaten: 1.');
  },
};

export const KeyboardShortcuts: Story = {
  args: { storage: memoryStorage(), speech: scriptedSpeech() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const speech = args.speech as ReturnType<typeof scriptedSpeech>;
    await userEvent.keyboard('123');
    await expect(canvasElement.querySelector('main .cf-kana')).toBeNull();
    await expect(speech.spoken).toEqual([]);
    canvas.getByRole('button', { name: /Pull/ }).focus();
    await userEvent.keyboard('{Control>}1{/Control}');
    await expect(canvasElement.querySelector('main .cf-kana')).toBeNull(); // modifiers are left to the browser
    await userEvent.keyboard('1');
    await expect(canvas.getByText('げんき？', { selector: 'main .cf-kana' })).toBeInTheDocument();
    await userEvent.keyboard('2');
    await expect(speech.spoken.at(-1)).toBe('げんき？');
    await userEvent.keyboard('3');
    await expect(await canvas.findByText('Morning!', { selector: '.og-label-en' })).toBeInTheDocument();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(await canvas.findByText('How are you?', { selector: '.og-label-en' })).toBeInTheDocument();
    await userEvent.keyboard('{ArrowRight}');
    await expect(await canvas.findByText('Morning!', { selector: '.og-label-en' })).toBeInTheDocument();
    await userEvent.keyboard(' ');
    await expect(canvas.getByText('おはよう！', { selector: 'main .cf-kana' })).toBeInTheDocument();
    await userEvent.keyboard('{Enter}');
    await expect(canvasElement.querySelector('main .cf-kana')).toBeNull();
    canvas.getByRole('link', { name: 'Skip to the rice ball' }).focus();
    await userEvent.tab();
    await expect(canvas.getByRole('link', { name: 'FAKE FLUENT' })).toHaveFocus();
  },
};

export const QuickMode: Story = {
  args: { storage: memoryStorage(), speech: scriptedSpeech() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const storage = args.storage as ReturnType<typeof memoryStorage>;
    await userEvent.click(canvas.getByRole('button', { name: 'Quick mode off' }));
    await expect(canvas.getByText('げんき？', { selector: 'main .cf-kana' })).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: /Unwrapped/ })).toBeDisabled();
    await expect(storage.data[QUICK_MODE_KEY]).toBe('1');
    await userEvent.click(canvas.getByRole('button', { name: /Eat/ }));
    await expect(await canvas.findByText('おはよう！', { selector: 'main .cf-kana' })).toBeInTheDocument();
  },
};

export const FavouritesAndKeptShelf: Story = {
  args: { storage: memoryStorage(), speech: scriptedSpeech() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const storage = args.storage as ReturnType<typeof memoryStorage>;
    await userEvent.click(canvas.getByRole('button', { name: /^Rice ball 32:/ }));
    await userEvent.click(canvas.getByRole('button', { name: 'Keep (sticker)' }));
    await expect(storage.data[FAVOURITES_KEY]).toBe('[55]');
    await expect(canvas.getByRole('button', { name: "Rice ball 32: I don't understand., kept" })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Kept only · 1' }));
    await expect(canvasElement.querySelector('.og-counter')).toHaveTextContent('No. 01 / 1');
    await userEvent.click(canvas.getByRole('button', { name: 'Remove sticker' }));
    await expect(canvas.getByRole('heading', { name: 'The kept shelf is empty.' })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Back to all 40' }));
    await expect(canvasElement.querySelector('.og-counter')).toHaveTextContent('No. 32 / 40');
  },
};

export const LegacyFavourites: Story = {
  args: { storage: memoryStorage({ [LEGACY_FAVOURITES_KEYS[1]]: '[0,51]' }), speech: scriptedSpeech() },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // わかんない (51) was retired: it is dropped, never mapped to わからない (55).
    await expect(canvas.getByRole('button', { name: 'Kept only · 1' })).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Rice ball 1: How are you?, kept' })).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: "Rice ball 32: I don't understand." })).toBeInTheDocument();
  },
};

export const UnreadableFavourites: Story = {
  args: { storage: memoryStorage({ [FAVOURITES_KEY]: '{not json' }), speech: scriptedSpeech() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const storage = args.storage as ReturnType<typeof memoryStorage>;
    await expect(canvasElement.querySelector('.og-status')).toHaveTextContent('Your saved list could not be read.');
    await expect(storage.data[FAVOURITES_KEY]).toBe('{not json');
    await userEvent.click(canvas.getByRole('button', { name: 'Keep (sticker)' }));
    await expect(storage.data[FAVOURITES_KEY]).toBe('[0]');
  },
};

export const StorageUnavailable: Story = {
  args: { storage: null, speech: scriptedSpeech() },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvasElement.querySelector('.og-status')).toHaveTextContent('Local saving is unavailable.');
    await userEvent.click(canvas.getByRole('button', { name: 'Keep (sticker)' }));
    await expect(canvas.getByRole('button', { name: 'Remove sticker' })).toBeInTheDocument(); // still works for this visit
    await expect(canvasElement.querySelector('.og-status')).toHaveTextContent('Saved for this visit only.');
  },
};

export const NoJapaneseVoice: Story = {
  args: { storage: memoryStorage(), speech: scriptedSpeech([{ lang: 'en-GB' }]) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /Listen Hear it/ }));
    await expect(canvasElement.querySelector('.og-status')).toHaveTextContent('No Japanese voice is available.');
    await expect(mouthOpen(canvasElement)).toBe(false);
  },
};

export const ConversationPractice: Story = {
  args: { storage: memoryStorage(), speech: scriptedSpeech() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const speech = args.speech as ReturnType<typeof scriptedSpeech>;
    const practice = within(canvas.getByRole('region', { name: 'The lunch rush' }));
    await userEvent.click(practice.getByRole('button', { name: 'Listen to Really? in Japanese' }));
    await expect(speech.spoken.at(-1)).toBe('ほんと？');
    await userEvent.click(practice.getByRole('button', { name: /^またね！/ }));
    await expect(practice.getByRole('status')).toHaveTextContent('Not this one. またね！ (Mata ne!) means “See you!”. Try another.');
    await userEvent.click(practice.getByRole('button', { name: /^ほんと？/ }));
    await expect(practice.getByRole('status')).toHaveTextContent('Yes! ほんと？ (Honto?) means “Really?”');
    await userEvent.click(practice.getByRole('button', { name: 'Next scene' }));
    await expect(practice.getByText('Scene 2 of 3')).toBeInTheDocument();
  },
};

export const FavouriteAudioCancellation: Story = {
  args: { storage: memoryStorage({ [FAVOURITES_KEY]: '[0,12]' }), speech: controlledSpeech() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const speech = args.speech as ReturnType<typeof controlledSpeech>;
    await userEvent.click(canvas.getByRole('button', { name: 'Kept only · 2' }));
    const listen = () => userEvent.click(canvas.getByRole('button', { name: /Listen Hear it/ }));
    await listen(); await listen();
    speech.pending.at(-1)!.onstart?.();
    await waitFor(() => expect(mouthOpen(canvasElement)).toBe(true));
    const before = speech.cancellations();
    await userEvent.click(canvas.getByRole('button', { name: 'Remove sticker' }));
    await expect(speech.cancellations()).toBeGreaterThan(before);
    await expect(canvas.getByText('Morning!', { selector: '.og-label-en' })).toBeInTheDocument();
    await expect(mouthOpen(canvasElement)).toBe(false);
    await listen();
    speech.pending.at(-1)!.onstart?.();
    for (const old of speech.pending.slice(0, -1)) { old.onstart?.(); old.onend?.(); old.onerror?.(); }
    await waitFor(() => expect(mouthOpen(canvasElement)).toBe(true));
    await expect(canvasElement.querySelector('.og-status')).toHaveTextContent('Playing Japanese audio');
    const last = speech.cancellations();
    await userEvent.click(canvas.getByRole('button', { name: 'Remove sticker' }));
    await expect(speech.cancellations()).toBeGreaterThan(last);
    for (const old of speech.pending) { old.onstart?.(); old.onend?.(); old.onerror?.(); }
    await expect(canvas.getByRole('heading', { name: 'The kept shelf is empty.' })).toBeInTheDocument();
    await expect(canvasElement.querySelector('.og-status')).toBeEmptyDOMElement();
    await expect(mouthOpen(canvasElement)).toBe(false);
  },
};

export const PracticeFocusAndCancellation: Story = {
  args: { storage: memoryStorage(), speech: controlledSpeech() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const practice = within(canvas.getByRole('region', { name: 'The lunch rush' }));
    const speech = args.speech as ReturnType<typeof controlledSpeech>;
    for (const [answer, next, prompt] of [
      ['ほんと？', 'Next scene', 'Ask them to say it again.'],
      ['もういっかい。', 'Next scene', 'Keep it short. Agree with them.'],
      ['わたしも。', 'Start again', "You're surprised. What do you say?"],
    ]) {
      await userEvent.click(practice.getAllByRole('button', { name: /^Listen to/ })[0]);
      speech.pending.at(-1)!.onstart?.();
      await userEvent.click(practice.getByRole('button', { name: new RegExp('^' + answer) }));
      const before = speech.cancellations();
      practice.getByRole('button', { name: next }).focus();
      await userEvent.keyboard('{Enter}');
      await expect(speech.cancellations()).toBeGreaterThan(before);
      await expect(practice.getByText(prompt)).toHaveFocus();
      await expect(practice.getByText(prompt)).toHaveAttribute('aria-describedby');
      for (const old of speech.pending) { old.onstart?.(); old.onend?.(); old.onerror?.(); }
      await expect(mouthOpen(canvasElement)).toBe(false);
      await expect(canvasElement.querySelector('.og-status')).toBeEmptyDOMElement();
    }
  },
};

function UnmountExample(props: Parameters<typeof FakeFluent>[0]) {
  const [mounted, setMounted] = useState(true);
  return <><button type="button" onClick={() => setMounted(!mounted)}>{mounted ? 'Unmount learning' : 'Mount learning'}</button>{mounted && <FakeFluent {...props}/>}</>;
}

export const UnmountDuringEat: Story = {
  args: { storage: memoryStorage(), speech: controlledSpeech() },
  render: args => <UnmountExample {...args}/>,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const speech = args.speech as ReturnType<typeof controlledSpeech>;
    const schedule = window.setTimeout;
    const clear = window.clearTimeout;
    const timers: number[] = [];
    const cleared: number[] = [];
    window.setTimeout = ((handler: TimerHandler, timeout?: number, ...rest: unknown[]) => {
      const timer = schedule(handler, timeout, ...rest);
      if (timeout === 340) timers.push(timer);
      return timer;
    }) as typeof window.setTimeout;
    window.clearTimeout = timer => { if (typeof timer === 'number') cleared.push(timer); clear(timer); };
    try {
      await userEvent.click(canvas.getByRole('button', { name: /Listen Hear it/ }));
      const before = speech.cancellations();
      await userEvent.click(canvas.getByRole('button', { name: /Eat Next rice ball/ }));
      await userEvent.click(canvas.getByRole('button', { name: 'Unmount learning' }));
      await expect(speech.cancellations()).toBeGreaterThan(before);
      // With normal motion there must be a timer, and unmount must clear it.
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        await expect(timers).toHaveLength(1);
        await expect(cleared).toContain(timers[0]);
      }
      await userEvent.click(canvas.getByRole('button', { name: 'Mount learning' }));
      for (const old of speech.pending) { old.onstart?.(); old.onend?.(); old.onerror?.(); }
      await new Promise(resolve => schedule(resolve, 400));
      await expect(canvasElement.querySelector('.og-counter')).toHaveTextContent('No. 01 / 40');
      await expect(mouthOpen(canvasElement)).toBe(false);
    } finally { window.setTimeout = schedule; window.clearTimeout = clear; }
  },
};

const stalledPlay = (started: boolean): NonNullable<Story['play']> => async ({ canvasElement, args }) => {
  const canvas = within(canvasElement);
  const speech = args.speech as ReturnType<typeof controlledSpeech>;
  const schedule = window.setTimeout;
  // Only accelerate the watchdog; exact production timing is tested with Node's fake clock.
  window.setTimeout = ((handler: TimerHandler, timeout?: number, ...rest: unknown[]) => schedule(handler, timeout === SPEECH_TIMEOUT_MS ? 200 : timeout, ...rest)) as typeof window.setTimeout;
  try {
    const listen = canvas.getByRole('button', { name: /Listen Hear it/ });
    await userEvent.click(listen);
    if (started) {
      speech.pending[0].onstart?.();
      await waitFor(() => expect(mouthOpen(canvasElement)).toBe(true));
    } else {
      await expect(canvasElement.querySelector('.og-status')).toHaveTextContent('Starting Japanese audio');
    }
    const status = canvasElement.querySelector('.og-status');
    await waitFor(() => expect(status).toHaveTextContent('Try another browser for audio.'));
    await expect(status).toHaveAttribute('role', 'status');
    await expect(status).toHaveTextContent('You can still read and practise here.');
    await expect(mouthOpen(canvasElement)).toBe(false);
    for (let i = 0; i < 3; i++) await userEvent.click(listen);
    await expect(speech.pending).toHaveLength(1);
    for (const old of speech.pending) { old.onstart?.(); old.onend?.(); old.onerror?.(); }
    await expect(status).toHaveTextContent('Try another browser for audio.');
    await userEvent.click(canvas.getByRole('button', { name: /Pull/ }));
    await expect(canvas.getByText('げんき？', { selector: 'main .cf-kana' })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Keep (sticker)' }));
    await expect(canvas.getByRole('button', { name: 'Remove sticker' })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: '← Previous' }));
    await expect(status).toBeEmptyDOMElement();
    speech.pending[0].onstart?.(); speech.pending[0].onerror?.();
    await expect(status).toBeEmptyDOMElement();
    await userEvent.click(listen);
    await expect(status).toHaveTextContent('Try another browser for audio.');
    await expect(speech.pending).toHaveLength(1);
    const practice = within(canvas.getByRole('region', { name: 'The lunch rush' }));
    await userEvent.click(practice.getByRole('button', { name: /^ほんと？/ }));
    await userEvent.click(practice.getByRole('button', { name: 'Next scene' }));
    await expect(practice.getByText('Ask them to say it again.')).toHaveFocus();
  } finally { window.setTimeout = schedule; }
};

export const AudioNeverStarts: Story = {
  args: { storage: memoryStorage(), speech: controlledSpeech() },
  play: stalledPlay(false),
};

export const AudioNeverFinishes: Story = {
  args: { storage: memoryStorage(), speech: controlledSpeech() },
  play: stalledPlay(true),
};

export const CancelledAudioDeadline: Story = {
  args: { storage: memoryStorage(), speech: controlledSpeech() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const speech = args.speech as ReturnType<typeof controlledSpeech>;
    const schedule = window.setTimeout;
    window.setTimeout = ((handler: TimerHandler, timeout?: number, ...rest: unknown[]) => schedule(handler, timeout === SPEECH_TIMEOUT_MS ? 200 : timeout, ...rest)) as typeof window.setTimeout;
    try {
      await userEvent.click(canvas.getByRole('button', { name: /Listen Hear it/ }));
      await userEvent.click(canvas.getByRole('button', { name: /^Rice ball 2:/ }));
      await new Promise(resolve => schedule(resolve, 250));
      await expect(canvasElement.querySelector('.og-status')).toBeEmptyDOMElement();
      await userEvent.click(canvas.getByRole('button', { name: /Listen Hear it/ }));
      speech.pending[1].onstart?.(); speech.pending[1].onend?.();
      speech.pending[0].onstart?.(); speech.pending[0].onerror?.();
      await new Promise(resolve => schedule(resolve, 250));
      await expect(canvasElement.querySelector('.og-status')).toHaveTextContent('Finished playing.');
      await expect(mouthOpen(canvasElement)).toBe(false);
      await expect(canvas.getByText('Morning!', { selector: '.og-label-en' })).toBeInTheDocument();
    } finally { window.setTimeout = schedule; }
  },
};
