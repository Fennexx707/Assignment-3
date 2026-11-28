import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api.js'

export default function SignUp() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    if (formData.password !== formData.confirm) {
      setError('Passwords do not match.')
      return
    }
    setBusy(true)
    try {
      const { name, email, password } = formData
      await api('/api/users', { method: 'POST', body: { name, email, password } })
      navigate('/signin')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="section narrow">
      <h1>Sign up</h1>
      <form className="contact-form" onSubmit={handleSubmit}>
        {error && <p className="form-error" role="alert">{error}</p>}
        <label>
          Name
          <input name="name" value={formData.name} onChange={handleChange} required autoComplete="name" />
        </label>
        <label>
          Email address
          <input type="email" name="email" value={formData.email} onChange={handleChange} required autoComplete="email" />
        </label>
        <label>
          Password (at least 6 characters)
          <input type="password" name="password" value={formData.password} onChange={handleChange} required minLength={6} autoComplete="new-password" />
        </label>
        <label>
          Confirm password
          <input type="password" name="confirm" value={formData.confirm} onChange={handleChange} required autoComplete="new-password" />
        </label>
        <button className="button primary" type="submit" disabled={busy}>{busy ? 'Creating...' : 'Create account'}</button>
      </form>
      <p>Already have an account? <Link to="/signin">Sign in</Link></p>
    </section>
  )
}
