import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* HashRouter : les adresses prennent la forme /#/projets/mon-projet.
        GitHub Pages ne connaît que la page d'accueil : avec le « # », recharger
        une page projet fonctionne quand même. */}
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
