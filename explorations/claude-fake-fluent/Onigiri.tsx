import { useState } from 'react';
import { phrases } from '../fake-fluent/round-two/phrases';
import { useLearning } from '../fake-fluent/round-two/useLearning';
import { Practice, RomajiToggle, Stack, Status } from './Kit';
import './onigiri.css';

const RICE = 'M200 22C228 22 248 40 268 74L376 266C402 316 372 360 318 360H82C28 360-2 316 24 266L132 74C152 40 172 22 200 22Z';
const FILM_L = 'M200 10C164 10 142 32 120 70L12 264C-18 322 20 372 80 372H200Z';
const FILM_R = 'M200 10C236 10 258 32 280 70L388 264C418 322 380 372 320 372H200Z';
const pad = (n: number) => String(n).padStart(2, '0');
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function Ball({ open, eaten, talking }: { open: boolean; eaten: boolean; talking: boolean }) {
  return (
    <svg className="og-svg" viewBox="-20 -40 440 440" aria-hidden="true">
      <defs><clipPath id="og-clip"><path d={RICE}/></clipPath></defs>
      <ellipse className="og-shadow" cx="200" cy="384" rx="170" ry="14"/>
      <path className="og-rice" d={RICE}/>
      <g className="og-grains">
        {[[150, 120], [236, 104], [196, 160], [118, 196], [278, 186], [214, 70], [170, 214], [250, 226]].map(([x, y], i) =>
          <ellipse key={i} cx={x} cy={y} rx="7" ry="3.4" transform={`rotate(${i * 37} ${x} ${y})`}/>)}
      </g>
      <g className="og-face">
        <circle cx="176" cy="168" r="5.5"/><circle cx="224" cy="168" r="5.5"/>
        {talking ? <ellipse className="og-mouth" cx="200" cy="190" rx="9" ry="11"/> : <path className="og-mouth" d="M190 188H210"/>}
      </g>
      <g clipPath="url(#og-clip)">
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
        <circle cx="300" cy="78" r="40"/><circle cx="338" cy="128" r="34"/><circle cx="262" cy="46" r="30"/>
      </g>
    </svg>
  );
}

export function Onigiri() {
  const learning = useLearning(7);
  const [eaten, setEaten] = useState(false);
  const id = learning.phrase ? learning.current : null;
  const kept = id !== null && learning.saved.includes(id);

  function eat() {
    if (eaten) return;
    if (calm()) { learning.step(1); return; }
    setEaten(true);
    window.setTimeout(() => { setEaten(false); learning.step(1); }, 560);
  }

  return (
    <div className="cf-root og">
      <a className="cf-skip" href="#og-stage">Skip to the rice ball</a>
      <header className="og-top">
        <a className="og-logo" href="./index.html" aria-label="FAKE FLUENT — back to the comparison">
          <span>FAKE</span><span>FLUENT</span>
        </a>
        <p className="og-tagline">Convenience phrases · Small vocabulary. Ridiculous confidence.</p>
        <div className="og-top-tools">
          <span className="og-counter" aria-label={'Rice ball ' + learning.counter}>No. {learning.counter}</span>
          <RomajiToggle learning={learning} className="og-chip"/>
        </div>
      </header>

      <main id="og-stage" className="og-stage">
        <div className="og-intro">
          <h1>Unwrap a sentence.</h1>
          <p>Forty rice balls. Each one filled with a small Japanese phrase you can actually use. Follow the numbers.</p>
          <ol className="og-steps">
            <li>
              <button type="button" className="og-step" aria-expanded={learning.revealed} aria-controls="og-filling" onClick={learning.reveal} disabled={id === null}>
                <span className="og-num" aria-hidden="true">1</span>
                <span><strong>{learning.revealed ? 'Wrap' : 'Pull'}</strong><small>{learning.revealed ? 'Hide the Japanese' : 'Reveal the Japanese'}</small></span>
              </button>
            </li>
            <li>
              <button type="button" className="og-step" onClick={() => learning.speak()} disabled={id === null}>
                <span className="og-num" aria-hidden="true">2</span>
                <span><strong>Listen</strong><small>Hear it in Japanese</small></span>
              </button>
            </li>
            <li>
              <button type="button" className="og-step" onClick={eat} disabled={id === null}>
                <span className="og-num" aria-hidden="true">3</span>
                <span><strong>Eat</strong><small>Next rice ball</small></span>
              </button>
            </li>
          </ol>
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
            <figure key={id} className={'og-ball' + (learning.revealed ? ' is-open' : '') + (eaten ? ' is-eaten' : '')}>
              <Ball open={learning.revealed} eaten={eaten} talking={learning.audio.startsWith('Playing')}/>
              <button type="button" className="og-tab" tabIndex={-1} aria-hidden="true" onClick={learning.reveal}/>
              {!learning.revealed && (
                <div className="og-label">
                  <span className="og-label-kicker">Filling · No. {pad(id + 1)}</span>
                  <span className="og-label-en">{phrases[id][0]}</span>
                </div>
              )}
              <div id="og-filling" className="og-filling" aria-live="polite">
                {learning.revealed && <Stack id={id} romaji={learning.reading}/>}
              </div>
              {kept && <span className="og-sticker" aria-hidden="true">KEEP</span>}
              <figcaption className="cf-sr">Rice ball {pad(id + 1)}. {learning.revealed ? 'Unwrapped.' : 'Still wrapped.'}</figcaption>
            </figure>
          )}
        </div>

        <aside className="og-info" aria-label="Rice ball details">
          {id !== null && <>
            <section className="og-note">
              <h2>Tasting note <span>(not a translation)</span></h2>
              <p>{phrases[id][4]}</p>
            </section>
            {learning.revealed && (
              <section className="og-note og-usage">
                <h2>How to use</h2>
                <p>{phrases[id][3]}</p>
              </section>
            )}
          </>}
          <div className="og-tools">
            <button type="button" className="og-chip" onClick={() => learning.step(-1)} disabled={id === null}>← Previous</button>
            <button type="button" className="og-chip" onClick={learning.random} disabled={id === null}>Lucky dip</button>
            <button type="button" className="og-chip" aria-pressed={kept} onClick={learning.save} disabled={id === null}>{kept ? 'Remove sticker' : 'Keep (sticker)'}</button>
            <button type="button" className="og-chip" aria-pressed={learning.savedOnly} onClick={learning.toggleSavedOnly}>Kept only · {learning.saved.length}</button>
          </div>
          <p className="og-small">Contains: rice, seaweed, 2% vocabulary, 98% confidence. May contain traces of grammar. Best before you forget it.</p>
        </aside>
      </main>

      <nav className="og-shelf-wrap" aria-labelledby="og-shelf-title">
        <h2 id="og-shelf-title">The whole shelf <span>40 rice balls · tap any one</span></h2>
        <ol className="og-shelf">
          {phrases.map(([english], index) => {
            const isKept = learning.saved.includes(index);
            return (
              <li key={index}>
                <button type="button" aria-current={index === id ? 'true' : undefined} onClick={() => learning.pick(index)}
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
        <p>FAKE FLUENT. Come for the jokes. Accidentally learn Japanese.</p>
        <a href="./index.html">Compare all three concepts</a>
      </footer>
    </div>
  );
}
