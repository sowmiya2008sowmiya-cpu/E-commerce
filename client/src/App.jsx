import { useEffect, useState } from 'react'
import './App.css'

const API_HEALTH_URL = 'http://localhost:5000/api/health'

function App() {
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    let isMounted = true

    async function checkApiHealth() {
      try {
        const response = await fetch(API_HEALTH_URL)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()
        if (isMounted) {
          setApiStatus(data.ok === true ? 'connected' : 'disconnected')
        }
      } catch {
        if (isMounted) {
          setApiStatus('disconnected')
        }
      }
    }

    checkApiHealth()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <main className="app-container">
      <h1>EventHub</h1>
      <p className="subtitle">College Event Booking Platform</p>

      {apiStatus === 'checking' && (
        <span className="status-badge checking">Checking API...</span>
      )}
      {apiStatus === 'connected' && (
        <span className="status-badge connected">API Connected</span>
      )}
      {apiStatus === 'disconnected' && (
        <span className="status-badge disconnected">API Disconnected</span>
      )}
    </main>
  )
}

export default App
