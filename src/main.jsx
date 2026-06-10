import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LeadForm from './LeadForm.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LeadForm />
  </StrictMode>,
)
