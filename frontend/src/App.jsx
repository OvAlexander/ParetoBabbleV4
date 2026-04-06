import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('http://localhost:3001/api/test')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => console.error('Error:', err))
  }, [])

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Monorepo Frontend</h1>
      <p>Backend response: {message || 'Loading...'}</p>
    </div>
  )
}

export default App
