import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'

  const fetchItems = async () => {
    try {
      const res = await fetch(`${backendUrl}/api/items`)
      if (!res.ok) throw new Error('Failed to fetch items')
      const data = await res.json()
      setItems(data)
      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  const addItem = async (e) => {
    e.preventDefault()
    if (!name) return

    try {
      const res = await fetch(`${backendUrl}/api/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description })
      })
      if (!res.ok) throw new Error('Failed to add item')
      setName('')
      setDescription('')
      fetchItems()
    } catch (err) {
      alert(err.message)
    }
  }

  const deleteItem = async (id) => {
    try {
      const res = await fetch(`${backendUrl}/api/items/${id}`, {
        method: 'DELETE'
      })
      if (!res.ok) throw new Error('Failed to delete item')
      fetchItems()
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <>
      <div>
        <a href="https://bappy4u.github.io/" target="_blank" className="baps-logo">
          BAPS
        </a>
      </div>
      <h1>Fullstack CRUD</h1>

      <div className="card">
        <form onSubmit={addItem} className="item-form">
          <input
            placeholder="Item Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit">Add Item</button>
        </form>

        {loading ? (
          <p>Loading items...</p>
        ) : error ? (
          <p style={{ color: 'red' }}>Error: {error}</p>
        ) : (
          <ul className="item-list">
            {items.map(item => (
              <li key={item._id} className="item-card">
                <div>
                  <strong>{item.name}</strong>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#888' }}>
                    {item.description}
                  </p>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => deleteItem(item._id)}
                >
                  Delete
                </button>
              </li>
            ))}
            {items.length === 0 && <p>No items found. Add one above!</p>}
          </ul>
        )}
      </div>

      <p className="read-the-docs">
        Backend URL: {backendUrl}
      </p>
    </>
  )
}

export default App
