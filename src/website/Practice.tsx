import { useId, useLayoutEffect, useRef, useState } from 'react';
import { Button } from '../components';
import { challenges, phraseById } from './curriculum';
import { PhraseStack } from './PhraseStack';
import type { Learning } from './useLearning';

/** Three short conversation scenes. Feedback is announced through a status region. */
export function Practice({ learning }: { learning: Pick<Learning, 'reading' | 'speak' | 'silence'> }) {
  const heading = useId();
  const [scene, setScene] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const question = useRef<HTMLParagraphElement>(null);
  const focusNext = useRef(false);
  useLayoutEffect(() => {
    if (focusNext.current) { question.current?.focus(); focusNext.current = false; }
  }, [scene]);
  const challenge = challenges[scene];
  const picked = choice === null ? undefined : phraseById.get(choice);
  const correct = choice === challenge.answer;
  function next() { learning.silence(); focusNext.current = true; setScene((scene + 1) % challenges.length); setChoice(null); }
  return (
    <section id="practice" className="cf-practice og-practice" aria-labelledby={heading}>
      <h2 id={heading}>The lunch rush</h2>
      <p className="cf-practice-intro">Three tiny situations. Pick the rice ball that says the right thing.</p>
      <p id={heading + '-scene'} className="cf-scene"><span>Scene {scene + 1} of {challenges.length}</span> {challenge.scene}</p>
      <p ref={question} className="cf-prompt" tabIndex={-1} aria-describedby={heading + '-scene'}>{challenge.prompt}</p>
      <ul className="cf-options" aria-label="Possible replies">
        {challenge.options.map(id => {
          const phrase = phraseById.get(id)!;
          return (
            <li key={id}>
              <Button variant="secondary" className="cf-option" aria-pressed={choice === id} onClick={() => setChoice(id)}>
                <PhraseStack phrase={phrase} romaji={learning.reading}/>
              </Button>
              <Button variant="secondary" size="small" className="cf-listen" aria-label={'Listen to ' + phrase.english + ' in Japanese'} onClick={() => learning.speak(id)}>
                Listen
              </Button>
            </li>
          );
        })}
      </ul>
      <p role="status" className="cf-feedback">
        {!picked ? '' : correct
          ? `Yes! ${picked.kana} (${picked.romaji}) means “${picked.english}” ${challenge.feedback}`
          : `Not this one. ${picked.kana} (${picked.romaji}) means “${picked.english}”. Try another.`}
      </p>
      {correct && <Button className="cf-next" onClick={next}>{scene < challenges.length - 1 ? 'Next scene' : 'Start again'}</Button>}
    </section>
  );
}
