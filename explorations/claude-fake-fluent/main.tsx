import { createRoot } from 'react-dom/client';
import '../../src/index.css';
import './kit.css';
import { Compare } from './Compare';
import { Onigiri } from './Onigiri';
import { Lift } from './Lift';
import { Daily } from './Daily';

const views = {
  onigiri: [Onigiri, 'One Rice Ball'],
  lift: [Lift, 'The Lift'],
  daily: [Daily, 'The Daily Fake'],
} as const;
const chosen = views[new URLSearchParams(location.search).get('concept') as keyof typeof views];
const View = chosen?.[0] ?? Compare;
document.title = 'FAKE FLUENT — ' + (chosen?.[1] ?? 'Three explorations by Claude');
createRoot(document.getElementById('root')!).render(<View/>);
