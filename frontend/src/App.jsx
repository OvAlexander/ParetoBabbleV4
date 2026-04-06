import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/health')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(data => {
        setMessage(data.message)
        setError('')
      })
      .catch(err => {
        console.error('Error connecting to backend:', err)
        setError('Failed to connect to backend')
        setMessage('')
      })
  }, [])

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Pareto Babble V4</h1>
      <p>Backend response: <strong>{message || 'Loading...'}</strong></p>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  )
}

export default App
