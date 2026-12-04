import { useEffect, useRef, useState } from 'react';
import './compare.css';

const concepts = [
  {
    key: 'onigiri', letter: 'A', name: 'One Rice Ball',
    line: 'Every phrase is wrapped inside a convenience-store rice ball. Follow the numbered pull-tabs: 1 Pull, 2 Listen, 3 Eat.',
    visual: 'Flat three-ink snack print — nori green-black, film red, rice white on a salmon field. Dela Gothic One display.',
    interaction: 'One object, one numbered ritual. A shelf of 40 tiny rice balls for direct access; yellow discount-style stickers keep favourites.',
  },
  {
    key: 'lift', letter: 'B', name: 'The Lift',
    line: 'A Shōwa-era department-store elevator with forty floors. The English is etched on the doors; open them to find the Japanese.',
    visual: 'Walnut, brushed bronze, amber dot-matrix and an enamel directory. Mincho serif with DotGothic16 indicators.',
    interaction: 'Spatial navigation: floor buttons, a department directory, up/down arrows, an intercom for practice. Doors are the reveal.',
  },
  {
    key: 'daily', letter: 'C', name: 'The Daily Fake',
    line: 'A tear-off calendar on a sunlit wall. One phrase per day: turn up the corner for Japanese, tear the page off when done.',
    visual: 'Newsprint paper, sumi ink, vermilion Sundays, Bodoni numerals and Zen Old Mincho kana. Light, shadow and a floor of torn days.',
    interaction: 'A linear daily ritual that leaves physical traces: crossed-out dates, circled favourites, a growing pile of pages.',
  },
];

function Preview({ src, width, height, title }: { src: string; width: number; height: number; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    observer.observe(el);
    return () => observer.disconnect();
  }, [width]);
  return (
    <div ref={box} className="cp-frame" style={{ height: height * scale }}>
      <iframe src={src} title={title} loading="lazy" tabIndex={-1}
        style={{ width, height, transform: `scale(${scale})` }}/>
    </div>
  );
}

export function Compare() {
  return (
    <div className="cp">
      <header className="cp-head">
        <p className="cp-brand">FAKE FLUENT</p>
        <h1>Three explorations</h1>
        <p>Small vocabulary. Ridiculous confidence. The same 40 everyday phrases, hiragana first, romaji on by default, Japanese audio, favourites and a three-scene practice — in three very different worlds.</p>
        <p className="cp-meta">Exploration by Claude · Previews are live pages, scaled. Open a concept to interact with it properly.</p>
      </header>
      <main>
        {concepts.map(c => {
          const src = `./index.html?concept=${c.key}`;
          return (
            <section key={c.key} className="cp-concept" aria-labelledby={'cp-' + c.key}>
              <div className="cp-text">
                <p className="cp-letter" aria-hidden="true">{c.letter}</p>
                <h2 id={'cp-' + c.key}><span className="cf-sr">Concept {c.letter}: </span>{c.name}</h2>
                <p className="cp-line">{c.line}</p>
                <dl>
                  <dt>Visual language</dt><dd>{c.visual}</dd>
                  <dt>Interaction model</dt><dd>{c.interaction}</dd>
                </dl>
                <a className="cp-open" href={src}>Open {c.name} <span aria-hidden="true">→</span></a>
              </div>
              <figure className="cp-desktop">
                <Preview src={src} width={1440} height={900} title={c.name + ' — desktop preview at 1440 by 900'}/>
                <figcaption>Desktop · 1440</figcaption>
              </figure>
              <figure className="cp-mobile">
                <Preview src={src} width={390} height={844} title={c.name + ' — mobile preview at 390 by 844'}/>
                <figcaption>Mobile · 390</figcaption>
              </figure>
            </section>
          );
        })}
      </main>
      <footer className="cp-foot">Come for the jokes. Accidentally learn Japanese.</footer>
    </div>
  );
}
