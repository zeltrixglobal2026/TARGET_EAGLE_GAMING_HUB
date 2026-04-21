import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // <--- "./src/" ko hata kar sirf "./index.css" kar dein
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)