import { useEffect, useRef, useState } from 'react';
import './compare.css';

const changes = [
  ['Flavours', 'Four packaging colourways — salmon, pickled plum, tuna mayo, kelp — rotate with each rice ball. Same inks, same layout.'],
  ['Faces', 'The deadpan face reacts once unwrapped: pleased, shocked, sleepy, puzzled or sorry, matched to the phrase.'],
  ['Readability', 'Kana in a rounded gothic, more letter-spacing and a larger seaweed area. Romaji upright, bold and bigger.'],
  ['Pace', 'Eating takes about a third of a second instead of half a second. Bites alternate sides.'],
  ['Quick mode', 'Optional. Skips the wrapper and animations: read, listen, next. Remembered on this device.'],
  ['Keys', '1 Pull, 2 Listen, 3 Eat, ← and → to browse. Printed under the steps on desktop.'],
  ['Unchanged', '40 phrases, the 1-2-3 ritual, the shelf, stickers, notes, jokes, practice and every control label.'],
];

function Preview({ src, width, height, title }: { src: string; width: number; height: number; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, [width]);
  return (
    <div ref={box} className="cp-frame" style={{ height: height * scale }}>
      <iframe src={src} title={title} loading="lazy" tabIndex={-1} style={{ width, height, transform: `scale(${scale})` }}/>
    </div>
  );
}

export function RiceCompare() {
  const pairs = [['Original (approved baseline)', './index.html?concept=onigiri'], ['Refined', './refined.html']] as const;
  return (
    <div className="cp">
      <header className="cp-head">
        <p className="cp-brand">FAKE FLUENT · A</p>
        <h1>One Rice Ball, refined</h1>
        <p>Same object, same ritual. Small changes to make the fortieth rice ball as enjoyable as the first, and the Japanese easier to read.</p>
      </header>
      <main>
        <section className="cp-concept rc-pair" aria-label="Previews">
          {pairs.map(([label, src]) => (
            <div key={label} className="rc-col">
              <h2>{label}</h2>
              <figure className="cp-desktop">
                <Preview src={src} width={1440} height={900} title={label + ' — desktop preview'}/>
                <figcaption>Desktop · 1440</figcaption>
              </figure>
              <figure className="cp-mobile">
                <Preview src={src} width={390} height={844} title={label + ' — mobile preview'}/>
                <figcaption>Mobile · 390</figcaption>
              </figure>
              <a className="cp-open" href={src}>Open {label.split(' ')[0].toLowerCase()} <span aria-hidden="true">→</span></a>
            </div>
          ))}
        </section>
        <section className="cp-concept" aria-labelledby="rc-changes">
          <div className="cp-text">
            <h2 id="rc-changes">What changed</h2>
            <dl>{changes.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </section>
      </main>
      <footer className="cp-foot"><a href="./index.html" style={{ color: 'inherit' }}>All three original concepts</a></footer>
    </div>
  );
}
