import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { phrases, register } from './curriculum';
import { flavourAt, flavourName, moods, verdictFor, type Mood } from './packaging';
import { PhraseStack } from './PhraseStack';
import { Practice } from './Practice';
import { RiceBall } from './RiceBall';
import { browserStorage, loadQuickMode, saveQuickMode, type StorageLike } from './storage';
import type { SpeechEnvironment } from './speech';
import { useLearning } from './useLearning';
import './fonts.css';
import './fake-fluent.css';

const pad = (n: number) => String(n).padStart(2, '0');
const calm = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const EAT_MS = 340;

/** FAKE FLUENT — One Rice Ball. The approved design (frozen 4 December 2026); behaviour lives in useLearning. */
export function FakeFluent({ storage = browserStorage(), speech }: { storage?: StorageLike | null; speech?: SpeechEnvironment } = {}) {
  const [eaten, setEaten] = useState(false);
  const [count, setCount] = useState(0);
  const [quick, setQuick] = useState(() => loadQuickMode(storage));
  const eatTimer = useRef(0);
  const eatVersion = useRef(0);
  function cancelEat() {
    eatVersion.current++;
    window.clearTimeout(eatTimer.current);
    eatTimer.current = 0;
    setEaten(false);
  }
  const learning = useLearning({ storage, speech, onNavigate: cancelEat });
  useEffect(() => () => {
    eatVersion.current++;
    window.clearTimeout(eatTimer.current);
  }, []);

  const id = learning.current ?? null;
  const phrase = learning.phrase;
  const kept = id !== null && learning.saved.includes(id);
  const open = id !== null && (quick || learning.revealed);
  const position = Math.max(0, phrases.findIndex(p => p.id === id));
  const flavour = flavourAt(position);
  const mood: Mood = open && id !== null ? (moods[id] ?? 'plain') : 'plain';

  function eat() {
    if (eatTimer.current || id === null) return;
    setCount(count => count + 1);
    if (quick || calm()) { learning.step(1); return; }
    setEaten(true);
    const version = ++eatVersion.current;
    eatTimer.current = window.setTimeout(() => {
      if (version === eatVersion.current) learning.step(1);
    }, EAT_MS);
  }
  function toggleQuick() {
    cancelEat();
    setQuick(!quick);
    saveQuickMode(storage, !quick);
  }

  // Character shortcuts work only while a numbered learning button has focus.
  function onKey(event: KeyboardEvent<HTMLElement>) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
    if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]')) return;
    if (id === null) return;
    if (/^[123]$/.test(event.key) && !(event.target instanceof Element && event.target.closest('.og-steps button'))) return;
    const actions: Record<string, () => void> = {
      '1': () => { if (!quick) learning.reveal(); },
      '2': () => learning.speak(),
      '3': eat,
      ArrowRight: eat,
      ArrowLeft: () => learning.step(-1),
    };
    const action = actions[event.key];
    if (action) { event.preventDefault(); action(); }
  }

  return (
    <div className={'cf-root og og2 og2-' + flavour + (quick ? ' is-quick' : '')}>
      <a className="cf-skip" href="#og-stage">Skip to the rice ball</a>
      <header className="og-top">
        <a className="og-logo" href="/">
          <span>FAKE</span><span>FLUENT</span>
        </a>
        <p className="og-tagline">{register} · Small vocabulary. Ridiculous confidence.</p>
        <div className="og-top-tools">
          <span className="og-counter" aria-label={'Rice ball ' + learning.counter}>No. {learning.counter}</span>
          <button type="button" className="og-chip og2-quick" aria-pressed={quick} onClick={toggleQuick}>
            Quick mode {quick ? 'on' : 'off'}
          </button>
          <button type="button" className="og-chip" aria-pressed={learning.reading} onClick={learning.toggleReading}>
            Romaji {learning.reading ? 'on' : 'off'}
          </button>
        </div>
      </header>

      <main id="og-stage" className="og-stage" onKeyDown={onKey}>
        <div className="og-intro">
          <h1>Unwrap a sentence.</h1>
          <p>{quick
            ? 'Quick mode: no wrapper, no waiting. Read it, say it, eat it. Next.'
            : 'Forty rice balls. Each one filled with a short, casual phrase for chatting with friends. Follow the numbers.'}</p>
          <p id="og-shortcut-help" className="cf-sr">Number shortcuts work while a numbered learning button has focus. Arrow keys browse while focus is in the rice ball section.</p>
          <ol className="og-steps" aria-describedby="og-shortcut-help">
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
          <p className="og2-keys" aria-hidden="true" title="Focus a numbered learning button to use number shortcuts. Arrow keys browse within the rice ball section."><kbd>1</kbd> Pull <kbd>2</kbd> Listen <kbd>3</kbd> Eat <kbd>←</kbd><kbd>→</kbd> Browse</p>
          <p role="status" className="cf-status og-status">{learning.audio || learning.storageMessage}</p>
        </div>

        <div className="og-ball-wrap">
          {id === null || !phrase ? (
            <div className="og-empty">
              <h2>The kept shelf is empty.</h2>
              <p>Put a yellow sticker on a rice ball and it will wait for you here.</p>
              <button type="button" className="og-chip" onClick={learning.browse}>Back to all 40</button>
            </div>
          ) : (
            <figure key={id} className={'og-ball' + (open ? ' is-open' : '') + (eaten ? ' is-eaten' : '')}>
              <RiceBall open={open} eaten={eaten} mood={mood} bite={count} talking={learning.talking}/>
              {!quick && <button type="button" className="og-tab" tabIndex={-1} aria-hidden="true" onClick={learning.reveal}/>}
              {!open && (
                <div className="og-label">
                  <span className="og-label-kicker">{flavourName[flavour]} · No. {pad(position + 1)}</span>
                  <span className="og-label-en">{phrase.english}</span>
                </div>
              )}
              <div id="og-filling" className="og-filling" aria-live="polite">
                {open && <PhraseStack phrase={phrase} romaji={learning.reading}/>}
              </div>
              {kept && <span className="og-sticker" aria-hidden="true">KEEP</span>}
              <figcaption className="cf-sr">Rice ball {pad(position + 1)}, {flavourName[flavour]}. {open ? 'Unwrapped.' : 'Still wrapped.'}</figcaption>
            </figure>
          )}
        </div>

        <aside className="og-info" aria-label="Rice ball details">
          {phrase && <>
            <section className="og-note">
              <h2>Tasting note <span>(not a translation)</span></h2>
              <p>{phrase.joke}</p>
            </section>
            {open && (
              <section className="og-note og-usage">
                <h2>How to use</h2>
                <p>{phrase.note}</p>
              </section>
            )}
          </>}
          <div className="og-tools">
            <button type="button" className="og-chip" aria-keyshortcuts="ArrowLeft" onClick={() => learning.step(-1)} disabled={id === null}>← Previous</button>
            <button type="button" className="og-chip" onClick={learning.random} disabled={id === null}>Lucky dip</button>
            <button type="button" className="og-chip" aria-pressed={kept} onClick={learning.save} disabled={id === null}>{kept ? 'Remove sticker' : 'Keep (sticker)'}</button>
            <button type="button" className="og-chip" aria-pressed={learning.savedOnly} onClick={learning.toggleSavedOnly}>Kept only · {learning.saved.length}</button>
          </div>
          <p className="og2-tally">Rice balls eaten: <strong>{count}</strong>. Fluency: {verdictFor(count)}.</p>
          <p className="og-small">Contains: rice, seaweed, 2% vocabulary, 98% confidence. May contain traces of grammar. Best before you forget it.</p>
        </aside>
      </main>

      <nav className="og-shelf-wrap" aria-labelledby="og-shelf-title">
        <h2 id="og-shelf-title">The whole shelf <span>40 rice balls · tap any one</span></h2>
        <ol className="og-shelf">
          {phrases.map(({ english, id: pid }, index) => {
            const isKept = learning.saved.includes(pid);
            return (
              <li key={pid} className={'og2-' + flavourAt(index)}>
                <button type="button" aria-current={pid === id ? 'true' : undefined} onClick={() => learning.pick(pid)}
                  aria-label={'Rice ball ' + (index + 1) + ': ' + english + (isKept ? ', kept' : '')} className={isKept ? 'is-kept' : ''}>
                  <span aria-hidden="true">{index + 1}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <Practice learning={learning}/>

      <footer className="og-foot">
        <p>FAKE FLUENT. Come for the jokes. Accidentally learn Japanese.</p>
        <a href="#og-stage">Back to the rice ball</a>
      </footer>
    </div>
  );
}
