import { useId, useState } from 'react';
import { Button } from '../../src/components';
// Data and learning behaviour are reused read-only from the existing exploration so all
// concepts share the same 40 phrases, favourites storage and audio fallbacks.
import { phrases, challenges } from '../fake-fluent/round-two/phrases';
import type { Learning } from '../fake-fluent/round-two/useLearning';

/** Hiragana → Hepburn romaji (optional) → short English. One renderer for every surface. */
export function Stack({ id, romaji, className = '' }: { id: number; romaji: boolean; className?: string }) {
  const [english, kana, reading] = phrases[id];
  return (
    <span className={'cf-stack ' + className} data-length={kana.length > 11 ? 'long' : kana.length > 6 ? 'mid' : 'short'}>
      <span className="cf-kana" lang="ja">{kana}</span>
      {romaji && <span className="cf-romaji" lang="ja-Latn">{reading}</span>}
      <span className="cf-english">{english}</span>
    </span>
  );
}

export function Status({ learning, className = '' }: { learning: Learning; className?: string }) {
  return <p role="status" className={'cf-status ' + className}>{learning.audio || learning.error}</p>;
}

export function RomajiToggle({ learning, className = '' }: { learning: Learning; className?: string }) {
  return (
    <button type="button" className={className} aria-pressed={learning.reading} onClick={learning.toggleReading}>
      Romaji {learning.reading ? 'on' : 'off'}
    </button>
  );
}

export function Practice({ learning, title, intro, className = '' }: {
  learning: Learning; title: string; intro: string; className?: string;
}) {
  const heading = useId();
  const [scene, setScene] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const challenge = challenges[scene];
  const correct = choice === challenge.answer;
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
            <Button variant="secondary" size="small" className="cf-listen" aria-label={'Listen to ' + phrases[id][0] + ' in Japanese'} onClick={() => learning.speak(id)}>
              Listen
            </Button>
          </li>
        ))}
      </ul>
      <p role="status" className="cf-feedback">
        {choice === null ? '' : correct
          ? 'Yes — ' + phrases[choice][0] + ' ' + challenge.feedback
          : 'Close, but that one means “' + phrases[choice][0] + '”. Try another.'}
      </p>
      {correct && <Button className="cf-next" onClick={next}>{scene < challenges.length - 1 ? 'Next scene' : 'Start again'}</Button>}
    </section>
  );
}
