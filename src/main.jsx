import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Il CSS di Bootstrap va importato PRIMA del nostro, così le nostre regole possono sovrascriverlo
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
