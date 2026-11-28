import { useEffect, useState } from 'react'
import { api } from '../api.js'
import { useAuth } from '../context/AuthContext.jsx'

// Shared list + create/edit/delete screen for Projects, Education and Contact messages.
// Everyone sees the list (if the API allows it); only admins see the form and buttons.
export default function ResourceManager({ endpoint, fields, renderItem, emptyText, itemName }) {
  const { token, isAdmin } = useAuth()
  const blank = Object.fromEntries(fields.map((f) => [f.name, '']))

  const [items, setItems] = useState([])
  const [formData, setFormData] = useState(blank)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function load() {
    try {
      setItems(await api(endpoint, { token }))
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, token])

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  function startEdit(item) {
    const values = {}
    fields.forEach((f) => {
      const v = item[f.name] ?? ''
      values[f.name] = f.type === 'date' && v ? String(v).slice(0, 10) : v
    })
    setFormData(values)
    setEditingId(item._id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEdit() {
    setFormData(blank)
    setEditingId(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    try {
      if (editingId) {
        await api(`${endpoint}/${editingId}`, { method: 'PUT', body: formData, token })
      } else {
        await api(endpoint, { method: 'POST', body: formData, token })
      }
      cancelEdit()
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Delete this ${itemName}?`)) return
    try {
      await api(`${endpoint}/${item._id}`, { method: 'DELETE', token })
      if (editingId === item._id) cancelEdit()
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      {error && <p className="form-error" role="alert">{error}</p>}

      {isAdmin && (
        <form className="contact-form admin-form" onSubmit={handleSubmit}>
          <h2>{editingId ? `Edit ${itemName}` : `Add ${itemName}`}</h2>
          {fields.map((f) => (
            <label key={f.name}>
              {f.label}
              {f.type === 'textarea' ? (
                <textarea name={f.name} rows="4" value={formData[f.name]} onChange={handleChange} required={f.required} />
              ) : (
                <input type={f.type || 'text'} name={f.name} value={formData[f.name]} onChange={handleChange} required={f.required} />
              )}
            </label>
          ))}
          <div className="button-row">
            <button className="button primary" type="submit">{editingId ? 'Save changes' : `Add ${itemName}`}</button>
            {editingId && <button className="button" type="button" onClick={cancelEdit}>Cancel</button>}
          </div>
        </form>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : items.length === 0 ? (
        <p>{emptyText}</p>
      ) : (
        <div className="record-list">
          {items.map((item) => (
            <article className="record-card" key={item._id}>
              {renderItem(item)}
              {isAdmin && (
                <div className="button-row">
                  <button className="button" type="button" onClick={() => startEdit(item)}>Edit</button>
                  <button className="button danger" type="button" onClick={() => handleDelete(item)}>Delete</button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  )
}
