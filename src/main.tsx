import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import App from './App.tsx'
import { applyStoredOverrides } from './showcase/playground/overrides'

// Re-apply a returning visitor's playground choices before the first paint.
applyStoredOverrides()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
