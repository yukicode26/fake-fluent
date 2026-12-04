import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { phrases } from '../fake-fluent/round-two/phrases';
import { useLearning } from '../fake-fluent/round-two/useLearning';
import { Practice, RomajiToggle, Stack, Status } from './Kit';
import './lift.css';

// The building directory: every one of the 40 phrases has its own floor, grouped by department.
const departments = [
  { name: 'Hellos & Goodbyes', aside: 'Entrances and exits only.', scene: 'door', ids: [0, 2, 9, 12, 13, 39] },
  { name: 'Reactions', aside: 'Gasps sold separately.', scene: 'eye', ids: [1, 3, 4, 5, 6, 18, 19, 20, 21] },
  { name: 'Feelings & Weather', aside: 'Climate-controlled. Mostly.', scene: 'cloud', ids: [7, 8, 14, 15, 16, 17] },
  { name: 'Manners', aside: 'Please mind the gap in etiquette.', scene: 'bow', ids: [10, 11, 34, 35, 36] },
  { name: 'Help Desk', aside: 'For when the conversation outruns you.', scene: 'lifebuoy', ids: [22, 23, 24, 25, 26, 37, 38] },
  { name: 'Questions', aside: 'Open late. Very curious staff.', scene: 'question', ids: [27, 28, 29, 30, 31] },
  { name: 'Shopping', aside: 'Two phrases. Unlimited pointing.', scene: 'bag', ids: [32, 33] },
] as const;
const order: number[] = departments.flatMap(d => [...d.ids]);
const floorOf = (id: number) => order.indexOf(id) + 1;
const deptOf = (id: number) => departments.find(d => (d.ids as readonly number[]).includes(id))!;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function chime() {
  try {
    const ctx = new AudioContext();
    [880, 660].forEach((hz, i) => {
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.frequency.value = hz; osc.connect(gain); gain.connect(ctx.destination);
      const t = ctx.currentTime + i * .22;
      gain.gain.setValueAtTime(.05, t); gain.gain.exponentialRampToValueAtTime(.0001, t + .6);
      osc.start(t); osc.stop(t + .65);
    });
    window.setTimeout(() => ctx.close(), 1200);
  } catch { /* A silent lift is still a lift. */ }
}

function Scene({ kind }: { kind: string }) {
  const art: Record<string, ReactNode> = {
    door: <><rect x="70" y="30" width="60" height="110" rx="2"/><circle cx="118" cy="88" r="4" className="lf-fill"/><path d="M40 140H160"/><path d="M130 30L150 40V150L130 140" className="lf-thin"/></>,
    eye: <><path d="M30 90C60 40 140 40 170 90C140 140 60 140 30 90Z"/><circle cx="100" cy="90" r="22"/><circle cx="100" cy="90" r="9" className="lf-fill"/><path d="M100 20V36M60 30L68 44M140 30L132 44" className="lf-thin"/></>,
    cloud: <><path d="M55 95C35 95 35 65 58 66C60 40 98 36 106 58C124 44 152 58 146 80C166 82 164 108 144 108H64C52 108 48 98 55 95Z"/><path d="M70 120L64 136M100 120L94 136M130 120L124 136" className="lf-thin"/><rect x="88" y="148" width="24" height="6" className="lf-fill"/></>,
    bow: <><circle cx="100" cy="44" r="14"/><path d="M100 58C100 58 124 70 132 96M100 58V110L84 150M100 110L118 150"/><path d="M70 160H130" className="lf-thin"/></>,
    lifebuoy: <><circle cx="100" cy="90" r="50"/><circle cx="100" cy="90" r="22"/><path d="M65 55L84 74M135 55L116 74M65 125L84 106M135 125L116 106" className="lf-thin"/></>,
    question: <><path d="M70 60C70 30 130 30 130 60C130 84 100 84 100 108"/><circle cx="100" cy="132" r="6" className="lf-fill"/><path d="M60 160C80 150 120 150 140 160" className="lf-thin"/></>,
    bag: <><path d="M58 70H142L150 156H50Z"/><path d="M80 70C80 40 120 40 120 70"/><path d="M78 110H122" className="lf-thin"/></>,
  };
  return <svg className="lf-scene-art" viewBox="0 0 200 180" aria-hidden="true">{art[kind]}</svg>;
}

export function Lift() {
  const learning = useLearning(order[0]);
  const id = learning.current;
  const floor = floorOf(id);
  const dept = deptOf(id);
  const saved = learning.saved.includes(id);
  const [shown, setShown] = useState(floor);
  const at = useRef(floor);

  // Count the indicator from the old floor to the new one, then chime. Reduced motion jumps straight there.
  useEffect(() => {
    if (calm()) { at.current = floor; return; }
    if (at.current === floor) return;
    const stepMs = Math.max(28, Math.min(110, 900 / Math.abs(floor - at.current)));
    const timer = window.setInterval(() => {
      at.current += floor > at.current ? 1 : -1;
      setShown(at.current);
      if (at.current === floor) { window.clearInterval(timer); chime(); }
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [floor]);

  const display = calm() ? floor : shown;
  const moving = display !== floor;
  const go = (target: number) => learning.move(target);
  const ride = (delta: number) => go(order[(floor - 1 + delta + order.length) % order.length]);
  const open = learning.revealed && !moving;
  const direction = moving ? (floor > display ? '▲' : '▼') : '';

  return (
    <div className="cf-root lf">
      <a className="cf-skip" href="#lf-car">Skip to the lift</a>
      <header className="lf-top">
        <a className="lf-logo" href="./index.html" aria-label="FAKE FLUENT — back to the comparison">FAKE FLUENT <span>Department Store of Phrases</span></a>
        <p>Going up. Vocabulary staying roughly the same.</p>
      </header>

      <main className="lf-main">
        <h1 className="cf-sr">FAKE FLUENT lift: forty floors, one useful Japanese phrase on each</h1>
        <section id="lf-car" className="lf-car" aria-label="Lift car">
          <div className="lf-indicator" aria-hidden="true">
            <span className="lf-arrow">{direction}</span>
            <span className="lf-floor">{display}F</span>
            <span className="lf-dept">{dept.name}</span>
          </div>
          <p className="cf-sr" aria-live="polite">{moving ? '' : `Floor ${floor}, ${dept.name}. ${phrases[id][0]}`}</p>

          <div className={'lf-shaft' + (open ? ' is-open' : '')} data-scene={dept.scene}>
            <div className="lf-floorroom" id="lf-placard">
              <Scene kind={dept.scene}/>
              {open && (
                <div className="lf-placard">
                  <Stack id={id} romaji={learning.reading}/>
                  <p className="lf-usage">{phrases[id][3]}</p>
                </div>
              )}
            </div>
            <div className="lf-door lf-door-l" aria-hidden="true"><span className="lf-etch">{phrases[id][0]}</span></div>
            <div className="lf-door lf-door-r" aria-hidden="true"><span className="lf-etch">{phrases[id][0]}</span></div>
            {!open && <p className="cf-sr">Doors closed. Today on this floor: {phrases[id][0]}</p>}
          </div>
          <div className="lf-sill" aria-hidden="true"/>
          <p className="lf-aside"><span>Floor announcement · not a translation</span>{phrases[id][4]}</p>
        </section>

        <section className="lf-panel" aria-label="Lift controls">
          <div className="lf-plate">FAKE FLUENT ELEVATOR CO. · CAPACITY 1 PERSON, 40 PHRASES</div>
          <div className="lf-keys">
            <button type="button" className="lf-key lf-key-wide" aria-expanded={learning.revealed} aria-controls="lf-placard" onClick={learning.reveal} disabled={moving}>
              <span aria-hidden="true">{learning.revealed ? '▸◂' : '◂▸'}</span>{learning.revealed ? 'Close doors' : 'Open doors (Japanese)'}
            </button>
            <button type="button" className="lf-key" onClick={() => learning.speak()}><span aria-hidden="true">◉</span>Announce</button>
            <button type="button" className="lf-key" onClick={() => ride(1)}><span aria-hidden="true">▲</span>Up a floor</button>
            <button type="button" className="lf-key" onClick={() => ride(-1)}><span aria-hidden="true">▼</span>Down a floor</button>
            <button type="button" className="lf-key" onClick={learning.random}><span aria-hidden="true">✦</span>Express (random)</button>
            <button type="button" className="lf-key" aria-pressed={saved} onClick={learning.save}><span aria-hidden="true">★</span>{saved ? 'Floor remembered' : 'Remember floor'}</button>
            <RomajiToggle learning={learning} className="lf-key"/>
            <a className="lf-key lf-alarm" href="#practice"><span aria-hidden="true">☎</span>Intercom practice</a>
          </div>
          <Status learning={learning} className="lf-status"/>
          <nav aria-label="Floor buttons">
            <ol className="lf-buttons">
              {order.map((pid, i) => (
                <li key={pid}>
                  <button type="button" className={'lf-btn' + (learning.saved.includes(pid) ? ' is-saved' : '')}
                    aria-current={pid === id ? 'true' : undefined} onClick={() => go(pid)}
                    aria-label={`Floor ${i + 1}: ${phrases[pid][0]}` + (learning.saved.includes(pid) ? ', remembered' : '')}>
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </section>

        <aside className="lf-directory" aria-labelledby="lf-dir-title">
          <h2 id="lf-dir-title"><span>Floor guide</span>Directory</h2>
          <ul>
            {departments.map(d => {
              const first = floorOf(d.ids[0]);
              return (
                <li key={d.name}>
                  <button type="button" onClick={() => go(d.ids[0])} aria-current={d === dept ? 'true' : undefined}>
                    <span className="lf-range">{first}{d.ids.length > 1 ? '–' + (first + d.ids.length - 1) : ''}F</span>
                    <span className="lf-name">{d.name}</span>
                    <span className="lf-note">{d.aside}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {learning.saved.length > 0 && (
            <p className="lf-remembered">Remembered floors: {order.filter(pid => learning.saved.includes(pid)).map(pid => (
              <button type="button" key={pid} onClick={() => go(pid)} aria-label={`Go to remembered floor ${floorOf(pid)}: ${phrases[pid][0]}`}>{floorOf(pid)}F</button>
            ))}</p>
          )}
        </aside>
      </main>

      <Practice learning={learning} className="lf-practice" title="Intercom"
        intro="This is the lift intercom. Someone on the other end has a situation. Answer them in Japanese."/>

      <footer className="lf-foot">
        <p>FAKE FLUENT. Come for the jokes. Accidentally learn Japanese.</p>
        <a href="./index.html">Compare all three concepts</a>
      </footer>
    </div>
  );
}
