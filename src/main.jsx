import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/archivo'
import '@fontsource-variable/dm-sans'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import './styles/index.css'
import App from './App.jsx'

const container = document.getElementById('root')
const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Hydrate prerendered pages only when the HTML was rendered for this exact URL.
const route = container.dataset.route
const path = window.location.pathname.replace(/\/+$/, '') || '/'
if (container.firstElementChild && route === path) hydrateRoot(container, tree)
else {
  container.textContent = ''
  createRoot(container).render(tree)
}
