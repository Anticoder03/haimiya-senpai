import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// GitHub Pages serves project sites from /<repo-name>/. Keep the blurred
// background image base-aware just like the rest of the public assets.
document.documentElement.style.setProperty(
  '--site-bg',
  `url("${import.meta.env.BASE_URL}bg.png")`
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
)