import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './styles/global.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App initialPath={window.location.pathname} />
  </StrictMode>
)

// Production pages are prerendered (see scripts/prerender.mjs). The dev server's are not.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
