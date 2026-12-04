import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '../../src/components';
import type { challenges as v2Challenges, Phrase } from './content-v2';
import './onigiri.css';
import './onigiri-refined.css';
import './curriculum.css';

// Content-review preview for curriculum v2. A copy of the frozen OnigiriRefined.tsx with the data source swapped
// (stable IDs) and copy naming the casual register. Design and interaction model are unchanged.
// createPreview takes the content so candidate content layers can be previewed side by side with v2.
export type Content = {
  phrases: Phrase[]; challenges: typeof v2Challenges; register: string;
  storageKey: string; // favourites key for this content layer
  clips?: Record<number, string>; // recorded audio by phrase ID, played instead of device speech
};
export function createPreview({ phrases, challenges, register, storageKey, clips = {} }: Content) {
  const byId = Object.fromEntries(phrases.map(p => [p.id, p]));
  const position = (id: number) => phrases.findIndex(p => p.id === id);
  const RICE = 'M200 22C228 22 248 40 268 74L376 266C402 316 372 360 318 360H82C28 360-2 316 24 266L132 74C152 40 172 22 200 22Z';
  const FILM_L = 'M200 10C164 10 142 32 120 70L12 264C-18 322 20 372 80 372H200Z';
  const FILM_R = 'M200 10C236 10 258 32 280 70L388 264C418 322 380 372 320 372H200Z';
  const flavours = ['salmon', 'ume', 'tuna-mayo', 'kombu'] as const;
  const flavourName = { salmon: 'Salmon', ume: 'Pickled plum', 'tuna-mayo': 'Tuna mayo', kombu: 'Kelp' };
  type Mood = 'plain' | 'happy' | 'shocked' | 'sleepy' | 'puzzled' | 'sorry';
  // Keyed by stable ID. Kept phrases keep their approved v1 mood; new IDs (40+) are added. 55 is the わからない candidate.
  const moods: Record<number, Mood> = {
    1: 'shocked', 2: 'shocked', 21: 'shocked', 3: 'puzzled', 6: 'puzzled',
    9: 'happy', 10: 'happy', 12: 'happy', 14: 'happy', 19: 'happy', 36: 'happy', 39: 'happy',
    8: 'sleepy', 13: 'sleepy', 17: 'sleepy', 11: 'sorry', 34: 'sorry', 22: 'puzzled', 27: 'puzzled', 31: 'puzzled',
    41: 'happy', 42: 'shocked', 43: 'puzzled', 44: 'happy', 45: 'shocked', 46: 'happy', 47: 'happy', 48: 'happy',
    49: 'sleepy', 50: 'puzzled', 51: 'puzzled', 52: 'puzzled', 53: 'happy', 54: 'sorry', 55: 'puzzled',
  };
  const verdicts = ['pending', 'pending', 'loading', 'loading', 'suspiciously close', 'alarmingly confident'];
  const pad = (n: number) => String(n).padStart(2, '0');
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const QUICK_KEY = 'fake-fluent-claude-quick-v1';
  function readQuick() { try { return localStorage.getItem(QUICK_KEY) === '1'; } catch { return false; } }

  // Copy of round-two useLearning over stable IDs. Favourites live under a v2 key, seeded once from the shared v1 key
  // with only the IDs that still exist, so v1 storage is never rewritten and a dropped ID can't resurface.
  const V1_KEY = 'fake-fluent-exploration-favourites-v1';
  const V2_KEY = 'fake-fluent-curriculum-v2-favourites'; // seeds candidate layers
  function readSaved() {
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(storageKey) ?? localStorage.getItem(V2_KEY) ?? localStorage.getItem(V1_KEY) ?? '[]');
      if (!Array.isArray(raw)) return { ids: [] as number[], error: 'Your saved list could not be read. All 40 phrases are still available.' };
      return { ids: [...new Set(raw)].filter(id => id in byId) as number[], error: '' };
    } catch {
      return { ids: [] as number[], error: 'Local saving is unavailable. You can still browse the phrases.' };
    }
  }
  function useCurriculum() {
    const [initial] = useState(readSaved);
    const [saved, setSaved] = useState(initial.ids);
    const [error, setError] = useState(initial.error);
    const [savedOnly, setSavedOnly] = useState(false);
    const [index, setIndex] = useState(phrases[0].id);
    const [revealed, setRevealed] = useState(false);
    const [reading, setReading] = useState(true);
    const [audio, setAudio] = useState('');
    const deck = savedOnly ? saved : phrases.map(p => p.id);
    const current = deck.includes(index) ? index : deck[0];
    const phrase = byId[current];
    // One playback at a time. Each speak() takes a new token; callbacks from an older playback are ignored,
    // so a stale end/error event can't close the mouth on the newer one.
    const clip = useRef<HTMLAudioElement | null>(null);
    const token = useRef(0);
    function stop() {
      token.current++;
      clip.current?.pause();
      clip.current = null;
      window.speechSynthesis?.cancel();
    }
    useEffect(() => {
      window.speechSynthesis?.getVoices();
      return stop;
    }, []);
    function move(id: number) {
      stop();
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
      try { localStorage.setItem(storageKey, JSON.stringify(next)); setError(''); }
      catch { setError('Saved for this visit only. Your browser blocked local storage.'); }
    }
    function speak(id: number = current) {
      stop();
      const mine = token.current;
      const src = clips[id];
      if (!src) { synthesise(id, mine); return; }
      // Recorded clip: the mouth opens when sound actually starts and closes when it ends.
      // If the file is missing or can't play, fall back to the device voice.
      const a = new Audio(src);
      clip.current = a;
      const fail = () => { if (token.current !== mine || clip.current !== a) return; clip.current = null; synthesise(id, mine); };
      a.onplaying = () => { if (token.current === mine) setAudio('Playing Japanese audio…'); };
      a.onended = () => { if (token.current === mine) { clip.current = null; setAudio('Finished playing.'); } };
      a.onerror = fail;
      a.play().catch(error => { if ((error as Error).name !== 'AbortError') fail(); });
    }
    function synthesise(id: number, mine: number) {
      const synth = window.speechSynthesis;
      if (!synth || !('SpeechSynthesisUtterance' in window)) {
        setAudio('Audio is unavailable in this browser. Reading help is available.');
        return;
      }
      const voice = synth.getVoices().find(item => item.lang.toLowerCase().startsWith('ja'));
      if (!voice) { setAudio('No Japanese voice is available. Enable a Japanese device voice, or use reading help.'); return; }
      try {
        synth.cancel();
        const utterance = new SpeechSynthesisUtterance(byId[id].kana);
        utterance.voice = voice;
        utterance.lang = 'ja-JP';
        utterance.rate = .88;
        utterance.onend = () => { if (token.current === mine) setAudio('Finished playing.'); };
        utterance.onerror = () => { if (token.current === mine) setAudio('Audio stopped. Try again, or use reading help.'); };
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
  type Learning = ReturnType<typeof useCurriculum>;

  // Kit's Status, RomajiToggle, Stack and Practice, typed for v2. Status and RomajiToggle are unchanged.
  function Status({ learning, className = '' }: { learning: Learning; className?: string }) {
    return <p role="status" className={'cf-status ' + className}>{learning.audio || learning.error}</p>;
  }
  function RomajiToggle({ learning, className = '' }: { learning: Learning; className?: string }) {
    return (
      <button type="button" className={className} aria-pressed={learning.reading} onClick={learning.toggleReading}>
        Romaji {learning.reading ? 'on' : 'off'}
      </button>
    );
  }
  // Feedback now repeats the kana and romaji, and a wrong pick says so plainly.
  function Stack({ id, romaji, className = '' }: { id: number; romaji: boolean; className?: string }) {
    const { english, kana, romaji: reading } = byId[id];
    return (
      <span className={'cf-stack ' + className} data-length={kana.length > 11 ? 'long' : kana.length > 6 ? 'mid' : 'short'}>
        <span className="cf-kana" lang="ja">{kana}</span>
        {romaji && <span className="cf-romaji" lang="ja-Latn">{reading}</span>}
        <span className="cf-english">{english}</span>
      </span>
    );
  }
  function Practice({ learning, title, intro, className = '' }: { learning: Learning; title: string; intro: string; className?: string }) {
    const heading = useId();
    const [scene, setScene] = useState(0);
    const [choice, setChoice] = useState<number | null>(null);
    const challenge = challenges[scene];
    const correct = choice === challenge.answer;
    const picked = choice === null ? null : byId[choice];
    function next() { setScene((scene + 1) % challenges.length); setChoice(null); }
    return (
      <section id="practice" className={'cf-practice ' + className} aria-labelledby={heading}>
        <h2 id={heading}>{title}</h2>
        <p className="cf-practice-intro">{intro}</p>
        <p className="cf-scene"><span>Scene {scene + 1} of {challenges.length}</span> {challenge.scene}</p>
        <p className="cf-prompt">{challenge.prompt}</p>
        <ul className="cf-options" aria-label="Possible replies">
          {challenge.options.map(id => (
            <li key={id}>
              <Button variant="secondary" className="cf-option" aria-pressed={choice === id} onClick={() => setChoice(id)}>
                <Stack id={id} romaji={learning.reading}/>
              </Button>
              <Button variant="secondary" size="small" className="cf-listen" aria-label={'Listen to ' + byId[id].english + ' in Japanese'} onClick={() => learning.speak(id)}>
                Listen
              </Button>
            </li>
          ))}
        </ul>
        <p role="status" className="cf-feedback">
          {picked === null ? '' : correct
            ? `Yes! ${picked.kana} (${picked.romaji}) means “${picked.english}” ${challenge.feedback}`
            : `Not this one. ${picked.kana} (${picked.romaji}) means “${picked.english}”. Try another.`}
        </p>
        {correct && <Button className="cf-next" onClick={next}>{scene < challenges.length - 1 ? 'Next scene' : 'Start again'}</Button>}
      </section>
    );
  }

  function Face({ mood, talking, open }: { mood: Mood; talking: boolean; open: boolean }) {
    const eyes = {
      plain: <><circle cx="176" cy="168" r="5.5"/><circle cx="224" cy="168" r="5.5"/></>,
      happy: <path className="og2-line" d="M168 170Q176 160 184 170M216 170Q224 160 232 170"/>,
      shocked: <><circle cx="176" cy="166" r="8"/><circle cx="224" cy="166" r="8"/><circle className="og2-shine" cx="178" cy="163" r="2.5"/><circle className="og2-shine" cx="226" cy="163" r="2.5"/></>,
      sleepy: <path className="og2-line" d="M168 169H184M216 169H232"/>,
      puzzled: <><circle cx="176" cy="168" r="5.5"/><circle cx="224" cy="168" r="4"/><path className="og2-line" d="M214 152L234 156"/></>,
      sorry: <><circle cx="176" cy="170" r="5"/><circle cx="224" cy="170" r="5"/><path className="og2-line" d="M166 156L184 160M234 156L216 160"/></>,
    }[mood];
    const mouth = talking ? <ellipse className="og-mouth" cx="200" cy="190" rx="9" ry="11"/> : {
      plain: <path className="og-mouth" d="M190 188H210"/>,
      happy: <path className="og-mouth" d="M188 186Q200 198 212 186"/>,
      shocked: <ellipse className="og-mouth" cx="200" cy="191" rx="6" ry="8"/>,
      sleepy: <path className="og-mouth" d="M193 189Q200 186 207 189"/>,
      puzzled: <path className="og-mouth" d="M190 190Q195 185 200 190T210 188"/>,
      sorry: <path className="og-mouth" d="M190 192Q200 184 210 192"/>,
    }[mood];
    return (
      <g className="og-face">
        {eyes}{mouth}
        {open && <g className="og2-blush"><ellipse cx="160" cy="184" rx="10" ry="5"/><ellipse cx="240" cy="184" rx="10" ry="5"/></g>}
        {mood === 'sleepy' && <text className="og2-z" x="246" y="140">z</text>}
        {mood === 'sorry' && <path className="og2-drop" d="M246 150Q252 162 246 166Q240 162 246 150Z"/>}
      </g>
    );
  }

  function Ball({ open, eaten, talking, mood, bite }: { open: boolean; eaten: boolean; talking: boolean; mood: Mood; bite: number }) {
    // Bites land on alternate corners so repeated eating does not feel identical.
    const bites = bite % 2 ? [[100, 78, 40], [62, 128, 34], [138, 46, 30]] : [[300, 78, 40], [338, 128, 34], [262, 46, 30]];
    return (
      <svg className="og-svg" viewBox="-20 -40 440 440" aria-hidden="true">
        <defs><clipPath id="og2-clip"><path d={RICE}/></clipPath></defs>
        <ellipse className="og-shadow" cx="200" cy="384" rx="170" ry="14"/>
        <path className="og-rice" d={RICE}/>
        <g className="og-grains">
          {[[150, 120], [236, 104], [196, 140], [118, 196], [278, 186], [214, 70], [130, 160], [262, 150]].map(([x, y], i) =>
            <ellipse key={i} cx={x} cy={y} rx="7" ry="3.4" transform={`rotate(${i * 37} ${x} ${y})`}/>)}
        </g>
        <Face mood={mood} talking={talking} open={open}/>
        <g clipPath="url(#og2-clip)">
          <rect className="og-nori" x="-20" y="208" width="440" height="180"/>
          <path className="og-nori-line" d="M-20 222H420M-20 346H420"/>
        </g>
        <g className={'og-film og-film-l' + (open ? ' is-off' : '')}>
          <path d={FILM_L}/>
          <path className="og-glint" d="M70 250L150 100"/>
          <circle className="og-corner" cx="44" cy="344" r="15"/><text x="44" y="350">2</text>
        </g>
        <g className={'og-film og-film-r' + (open ? ' is-off' : '')}>
          <path d={FILM_R}/>
          <path className="og-glint" d="M300 120L322 160"/>
          <circle className="og-corner" cx="356" cy="344" r="15"/><text x="356" y="350">3</text>
        </g>
        <g className={'og-strip' + (open ? ' is-off' : '')}>
          <rect x="186" y="4" width="28" height="372" rx="3"/>
          <path d="M186 4H214V-24C214-32 186-32 186-24Z"/>
          <text x="200" y="-8">1</text>
        </g>
        <g className={'og-bites' + (eaten ? ' is-on' : '')}>
          {bites.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r}/>)}
        </g>
      </svg>
    );
  }

  function CurriculumPreview() {
    const learning = useCurriculum();
    const [eaten, setEaten] = useState(false);
    const [count, setCount] = useState(0);
    const [quick, setQuick] = useState(readQuick);
    const id = learning.phrase ? learning.current : null;
    const kept = id !== null && learning.saved.includes(id);
    const open = id !== null && (quick || learning.revealed);
    const pos = position(id ?? phrases[0].id);
    const flavour = flavours[(pos + 1) % flavours.length]; // same rotation by shelf position as approved
    const mood: Mood = open ? (moods[id ?? 0] ?? 'plain') : 'plain';

    function eat() {
      if (eaten || id === null) return;
      setCount(count + 1);
      if (quick || calm()) { learning.step(1); return; }
      setEaten(true);
      window.setTimeout(() => { setEaten(false); learning.step(1); }, 340);
    }
    function toggleQuick() {
      const next = !quick;
      setQuick(next);
      try { localStorage.setItem(QUICK_KEY, next ? '1' : '0'); } catch { /* Quick mode still works for this visit. */ }
    }

    // Keyboard shortcuts mirror the printed steps: 1 Pull, 2 Listen, 3 Eat, arrows to browse.
    const keys = useRef({ learning, eat, quick, id });
    useEffect(() => { keys.current = { learning, eat, quick, id }; });
    useEffect(() => {
      function onKey(event: KeyboardEvent) {
        if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
        const target = event.target as HTMLElement;
        if (target.closest('input, textarea, select, [contenteditable]')) return;
        const k = keys.current;
        if (k.id === null) return;
        const actions: Record<string, () => void> = {
          '1': () => { if (!k.quick) k.learning.reveal(); },
          '2': () => k.learning.speak(),
          '3': k.eat,
          ArrowRight: k.eat,
          ArrowLeft: () => k.learning.step(-1),
        };
        const action = actions[event.key];
        if (action) { event.preventDefault(); action(); }
      }
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
      <div className={'cf-root og og2 og2-' + flavour + (quick ? ' is-quick' : '')}>
        <a className="cf-skip" href="#og-stage">Skip to the rice ball</a>
        <header className="og-top">
          <a className="og-logo" href="./curriculum.html" aria-label="FAKE FLUENT — curriculum v2 preview">
            <span>FAKE</span><span>FLUENT</span>
          </a>
          <p className="og-tagline">{register} · Small vocabulary. Ridiculous confidence.</p>
          <div className="og-top-tools">
            <span className="og-counter" aria-label={'Rice ball ' + learning.counter}>No. {learning.counter}</span>
            <button type="button" className="og-chip og2-quick" aria-pressed={quick} onClick={toggleQuick}>
              Quick mode {quick ? 'on' : 'off'}
            </button>
            <RomajiToggle learning={learning} className="og-chip"/>
          </div>
        </header>

        <main id="og-stage" className="og-stage">
          <div className="og-intro">
            <h1>Unwrap a sentence.</h1>
            <p>{quick
              ? 'Quick mode: no wrapper, no waiting. Read it, say it, eat it. Next.'
              : 'Forty rice balls. Each one filled with a short, casual phrase for chatting with friends. Follow the numbers.'}</p>
            <ol className="og-steps">
              <li>
                <button type="button" className="og-step" aria-expanded={open} aria-controls="og-filling" aria-keyshortcuts="1"
                  onClick={learning.reveal} disabled={id === null || quick}>
                  <span className="og-num" aria-hidden="true">1</span>
                  <span><strong>{quick ? 'Unwrapped' : open ? 'Wrap' : 'Pull'}</strong>
                    <small>{quick ? 'Quick mode skips the wrapper' : open ? 'Hide the Japanese' : 'Reveal the Japanese'}</small></span>
                </button>
              </li>
              <li>
                <button type="button" className="og-step" aria-keyshortcuts="2" onClick={() => learning.speak()} disabled={id === null}>
                  <span className="og-num" aria-hidden="true">2</span>
                  <span><strong>Listen</strong><small>Hear it in Japanese</small></span>
                </button>
              </li>
              <li>
                <button type="button" className="og-step" aria-keyshortcuts="3 ArrowRight" onClick={eat} disabled={id === null}>
                  <span className="og-num" aria-hidden="true">3</span>
                  <span><strong>Eat</strong><small>Next rice ball</small></span>
                </button>
              </li>
            </ol>
            <p className="og2-keys" aria-hidden="true"><kbd>1</kbd> Pull <kbd>2</kbd> Listen <kbd>3</kbd> Eat <kbd>←</kbd><kbd>→</kbd> Browse</p>
            <Status learning={learning} className="og-status"/>
          </div>

          <div className="og-ball-wrap">
            {id === null ? (
              <div className="og-empty">
                <h2>The kept shelf is empty.</h2>
                <p>Put a yellow sticker on a rice ball and it will wait for you here.</p>
                <button type="button" className="og-chip" onClick={learning.browse}>Back to all 40</button>
              </div>
            ) : (
              <figure key={id} className={'og-ball' + (open ? ' is-open' : '') + (eaten ? ' is-eaten' : '')}>
                <Ball open={open} eaten={eaten} mood={mood} bite={count} talking={learning.audio.startsWith('Playing')}/>
                {!quick && <button type="button" className="og-tab" tabIndex={-1} aria-hidden="true" onClick={learning.reveal}/>}
                {!open && (
                  <div className="og-label">
                    <span className="og-label-kicker">{flavourName[flavour]} · No. {pad(pos + 1)}</span>
                    <span className="og-label-en">{byId[id].english}</span>
                  </div>
                )}
                <div id="og-filling" className="og-filling" aria-live="polite">
                  {open && <Stack id={id} romaji={learning.reading}/>}
                </div>
                {kept && <span className="og-sticker" aria-hidden="true">KEEP</span>}
                <figcaption className="cf-sr">Rice ball {pad(pos + 1)}, {flavourName[flavour]}. {open ? 'Unwrapped.' : 'Still wrapped.'}</figcaption>
              </figure>
            )}
          </div>

          <aside className="og-info" aria-label="Rice ball details">
            {id !== null && <>
              <section className="og-note">
                <h2>Tasting note <span>(not a translation)</span></h2>
                <p>{byId[id].joke}</p>
              </section>
              {open && (
                <section className="og-note og-usage">
                  <h2>How to use</h2>
                  <p>{byId[id].note}</p>
                </section>
              )}
            </>}
            <div className="og-tools">
              <button type="button" className="og-chip" aria-keyshortcuts="ArrowLeft" onClick={() => learning.step(-1)} disabled={id === null}>← Previous</button>
              <button type="button" className="og-chip" onClick={learning.random} disabled={id === null}>Lucky dip</button>
              <button type="button" className="og-chip" aria-pressed={kept} onClick={learning.save} disabled={id === null}>{kept ? 'Remove sticker' : 'Keep (sticker)'}</button>
              <button type="button" className="og-chip" aria-pressed={learning.savedOnly} onClick={learning.toggleSavedOnly}>Kept only · {learning.saved.length}</button>
            </div>
            <p className="og2-tally">Rice balls eaten: <strong>{count}</strong>. Fluency: {verdicts[Math.min(Math.floor(count / 4), verdicts.length - 1)]}.</p>
            <p className="og-small">Contains: rice, seaweed, 2% vocabulary, 98% confidence. May contain traces of grammar. Best before you forget it.</p>
          </aside>
        </main>

        <nav className="og-shelf-wrap" aria-labelledby="og-shelf-title">
          <h2 id="og-shelf-title">The whole shelf <span>40 rice balls · tap any one</span></h2>
          <ol className="og-shelf">
            {phrases.map(({ english, id: pid }, index) => {
              const isKept = learning.saved.includes(pid);
              return (
                <li key={pid} className={'og2-' + flavours[(index + 1) % flavours.length]}>
                  <button type="button" aria-current={pid === id ? 'true' : undefined} onClick={() => learning.pick(pid)}
                    aria-label={'Rice ball ' + (index + 1) + ': ' + english + (isKept ? ', kept' : '')} className={isKept ? 'is-kept' : ''}>
                    <span aria-hidden="true">{index + 1}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <Practice learning={learning} className="og-practice" title="The lunch rush"
          intro="Three tiny situations. Pick the rice ball that says the right thing."/>

        <footer className="og-foot">
          <p>FAKE FLUENT. Come for the jokes. Accidentally learn Japanese. Content review preview: curriculum v2.</p>
          <a href="./refined.html">Approved prototype (v1 content)</a>
        </footer>
      </div>
    );
  }
  return CurriculumPreview;
}
