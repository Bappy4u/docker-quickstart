import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Assuming the backend is running on localhost:5000
    // In a Docker environment, you might need to use the service name or a proxy
    fetch('http://localhost:5000/api/data')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then(json => {
        setData(json)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React + Express</h1>
      <div className="card">
        <h2>Backend Status:</h2>
        {loading && <p>Loading from backend...</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        {data && (
          <div>
            <p>Message: <strong>{data.message}</strong></p>
            <p>Timestamp: {new Date(data.timestamp).toLocaleString()}</p>
          </div>
        )}
      </div>
      <p className="read-the-docs">
        Connected to backend on port 5000
      </p>
    </>
  )
}

export default App
