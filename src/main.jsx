import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { registerSW } from 'virtual:pwa-register'

// Automatically updates service worker when new version is available
const updateSW = registerSW({
  onNeedRefresh() {
    // Optional: you can show a toast here
    console.log("New content available. Click to refresh.")
  },
  onOfflineReady() {
    // Optional: notify user app can be used offline
    console.log("App ready to work offline.")
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
