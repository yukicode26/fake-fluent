import { createRoot } from 'react-dom/client';
import '../../src/index.css';
import './kit.css';
import * as candidate from './content-v2-wakaranai';
import { createPreview } from './CurriculumPreview';

// Candidate preview: わからない (ID 55) by device speech. No recorded clips, so no audio assets are bundled.
// Own favourites key, seeded from v2 (ID 51 drops out; 55 starts unsaved), so v2 favourites are never rewritten.
const CurriculumPreview = createPreview({ ...candidate, storageKey: 'fake-fluent-curriculum-v2-wakaranai-favourites' });
createRoot(document.getElementById('root')!).render(<CurriculumPreview/>);
