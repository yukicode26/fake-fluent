import { createRoot } from 'react-dom/client';
import '../../src/index.css';
import './kit.css';
import { OnigiriRefined } from './OnigiriRefined';
import { RiceCompare } from './RiceCompare';

// Separate entry so the approved baseline (index.html, main.tsx, Onigiri.tsx, onigiri.css) stays byte-identical.
const compare = new URLSearchParams(location.search).get('view') === 'compare';
document.title = 'FAKE FLUENT — ' + (compare ? 'Original vs refined rice ball' : 'One Rice Ball, refined');
createRoot(document.getElementById('root')!).render(compare ? <RiceCompare/> : <OnigiriRefined/>);
