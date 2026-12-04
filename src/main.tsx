import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Global tokens and base styles first, then the page's own stylesheets (same cascade as the approved prototype).
import './index.css'
import { FakeFluent } from './website/FakeFluent'

// FAKE FLUENT is the production page. The component showcase (App.tsx) remains available in Storybook.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FakeFluent />
  </StrictMode>,
)
