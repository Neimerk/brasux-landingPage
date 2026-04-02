import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css' // Centralização do Tailwind e estilos BrasUX
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)