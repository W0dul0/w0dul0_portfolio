import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import HeaderMenu from './header_menu.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeaderMenu />
  </StrictMode>,
)
