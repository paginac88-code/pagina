import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import PaginaPrincipal from './Pages/pagina.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <PaginaPrincipal />
  </StrictMode>,
)
