import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Loading...')
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetch('http://localhost:8080/api/welcome', { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }
        const data = await res.json()
        setMessage(data.message ?? 'Welcome!')
      })
      .catch((err) => {
        setError(String(err))
        setMessage('')
      })
    return () => controller.abort()
  }, [])

  return (
    <div className="welcome">
      <h1>{message}</h1>
      {error && <p style={{ color: 'crimson' }}>Error: {error}</p>}
    </div>
  )
}

export default App
