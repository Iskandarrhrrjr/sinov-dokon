import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ProdustProvider } from './Context/context.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ProdustProvider>
        <App />
      </ProdustProvider>
    </BrowserRouter>
  </StrictMode>,
)
