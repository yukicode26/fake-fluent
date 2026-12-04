import { useState } from 'react';
import type { CSSProperties } from 'react';
import { phrases } from '../fake-fluent/round-two/phrases';
import { useLearning } from '../fake-fluent/round-two/useLearning';
import { Practice, RomajiToggle, Stack, Status } from './Kit';
import './daily.css';

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const tilt = [-9, 6, -3, 11, -14, 4, -6, 9, -2];

function Circle() {
  return (
    <svg className="dy-circle" viewBox="0 0 200 160" aria-hidden="true">
      <path d="M150 22C110 2 30 12 18 72C8 126 80 152 132 140C184 128 196 70 168 40C150 20 112 14 88 18"/>
    </svg>
  );
}

export function Daily() {
  const learning = useLearning(0);
  const [torn, setTorn] = useState<number[]>([]);
  const id = learning.phrase ? learning.current : null;
  const day = id === null ? 0 : id + 1;
  const circled = id !== null && learning.saved.includes(id);
  const left = learning.deck.length - learning.deck.indexOf(learning.current);

  function tear() {
    if (id === null) return;
    setTorn([...torn.filter(t => t !== id), id]);
    learning.step(1);
  }

  return (
    <div className="cf-root dy">
      <a className="cf-skip" href="#dy-pad">Skip to today’s page</a>
      <div className="dy-light" aria-hidden="true"/>

      <header className="dy-top">
        <a className="dy-logo" href="./index.html" aria-label="FAKE FLUENT — back to the comparison">FAKE FLUENT</a>
        <p>The Daily Fake · Fake it till you speak it.</p>
      </header>

      <main className="dy-main">
        <div className="dy-intro">
          <h1>One phrase a day.<br/><em>Or forty, if you’re impatient.</em></h1>
          <p>Read today’s English. Turn up the corner for the Japanese. Tear the page off when you’ve said it out loud — or when you’ve simply had enough of today.</p>
          <div className="dy-actions">
            <button type="button" className="dy-tear" onClick={tear} disabled={id === null}>Tear off today <span aria-hidden="true">↘</span></button>
            <div className="dy-row">
              <button type="button" className="dy-link" onClick={() => learning.step(-1)} disabled={id === null}>← Tape yesterday back on</button>
              <button type="button" className="dy-link" onClick={learning.random} disabled={id === null}>Skip to a random day</button>
              <button type="button" className="dy-link" aria-pressed={circled} onClick={learning.save} disabled={id === null}>{circled ? 'Uncircle this day' : 'Circle this day'}</button>
              <button type="button" className="dy-link" aria-pressed={learning.savedOnly} onClick={learning.toggleSavedOnly}>Circled days only · {learning.saved.length}</button>
              <RomajiToggle learning={learning} className="dy-link"/>
            </div>
          </div>
        </div>

        <div className="dy-hang">
          <span className="dy-nail" aria-hidden="true"/>
          {id !== null && <div className="dy-shadow" aria-hidden="true"><span>{id + 2 > 40 ? 1 : id + 2}</span></div>}
          <section id="dy-pad" className="dy-pad" aria-label="Tear-off calendar">
            <div className="dy-binding" aria-hidden="true"><span>FAKE FLUENT</span><span>DAILY</span></div>
            {id === null ? (
              <div className="dy-page dy-empty">
                <h2>No circled days yet.</h2>
                <p>Circle a day you like and it will be kept on its own little pad.</p>
                <button type="button" className="dy-link" onClick={learning.browse}>Back to all forty days</button>
              </div>
            ) : (
              <article key={id} className="dy-page" aria-labelledby="dy-today">
                <div className="dy-meta"><span>December-ish</span><span>{weekdays[id % 7]}</span></div>
                <div className={'dy-number' + (day % 7 === 0 ? ' is-sunday' : '')}>
                  <span aria-hidden="true">{day}</span>{circled && <Circle/>}
                  <span className="cf-sr">Day {day}{circled ? ', circled' : ''}</span>
                </div>
                <p className="dy-kicker">Today you will say</p>
                <h2 id="dy-today" className="dy-english">{phrases[id][0]}</h2>
                <div className={'dy-fold' + (learning.revealed ? ' is-open' : '')}>
                  <div id="dy-answer" className="dy-answer">
                    {learning.revealed && <>
                      <Stack id={id} romaji={learning.reading}/>
                      <p className="dy-note">{phrases[id][3]}</p>
                      <button type="button" className="dy-listen" onClick={() => learning.speak()}>Listen <span aria-hidden="true">♪</span></button>
                    </>}
                  </div>
                  <button type="button" className="dy-flap" aria-expanded={learning.revealed} aria-controls="dy-answer" onClick={learning.reveal}>
                    <span>{learning.revealed ? 'Fold it back down' : 'Turn up the corner for Japanese'}</span>
                  </button>
                </div>
                <p className="dy-almanac"><span>Almanac · not a translation</span>{phrases[id][4]}</p>
                <p className="dy-foot"><span>{left} page{left === 1 ? '' : 's'} left on the pad</span><span>No. {learning.counter}</span></p>
              </article>
            )}
            <div className="dy-thickness" aria-hidden="true" style={{ height: Math.max(4, left * 0.6) + 'px' }}/>
          </section>
          <Status learning={learning} className="dy-status"/>
          <p className="dy-caption" aria-hidden="true">The shadow is always one day ahead.</p>
        </div>

        <aside className="dy-month" aria-labelledby="dy-month-title">
          <h2 id="dy-month-title">December-ish <span>40 days · tap any date</span></h2>
          <ol className="dy-grid">
            {weekdays.map(w => <li key={w} className="dy-wd" aria-hidden="true">{w[0]}</li>)}
            {phrases.map(([english], index) => {
              const isCircled = learning.saved.includes(index);
              const isTorn = torn.includes(index);
              return (
                <li key={index}>
                  <button type="button" onClick={() => learning.pick(index)} aria-current={index === id ? 'date' : undefined}
                    className={(isCircled ? 'is-circled ' : '') + (isTorn ? 'is-torn ' : '') + ((index + 1) % 7 === 0 ? 'is-sunday' : '')}
                    aria-label={`Day ${index + 1}: ${english}` + (isCircled ? ', circled' : '') + (isTorn ? ', torn off' : '')}>
                    {index + 1}
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>
      </main>

      <div className="dy-pile" aria-hidden="true">
        {torn.slice(-9).map((t, i, list) => (
          <span key={t} className={'dy-sheet' + (i === list.length - 1 ? ' is-new' : '')} style={{ '--r': tilt[t % tilt.length] + 'deg', '--x': ((t * 37) % 70) - 35 + 'vw' } as CSSProperties}>
            <b>{t + 1}</b><small>{phrases[t][0]}</small>
          </span>
        ))}
      </div>

      <Practice learning={learning} className="dy-practice" title="The weekend puzzle"
        intro="Three small scenes from the back page. Choose the reply that fits."/>

      <footer className="dy-footer">
        <p>FAKE FLUENT. Come for the jokes. Accidentally learn Japanese.</p>
        <a href="./index.html">Compare all three concepts</a>
      </footer>
    </div>
  );
}
