import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import DoopAuditTool from './DoopAuditTool.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DoopAuditTool />
  </StrictMode>,
)