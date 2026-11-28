import { createContext, useContext, useState } from 'react'
import { api } from '../api.js'

const AuthContext = createContext(null)
const STORAGE_KEY = 'portfolio-auth'

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { token: null, user: null }
  } catch {
    return { token: null, user: null }
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadSaved)

  async function signin(email, password) {
    const data = await api('/auth/signin', { method: 'POST', body: { email, password } })
    const next = { token: data.token, user: data.user }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setAuth(next)
    return data.user
  }

  async function signout() {
    try {
      await api('/auth/signout')
    } catch {
      /* signing out locally is enough */
    }
    localStorage.removeItem(STORAGE_KEY)
    setAuth({ token: null, user: null })
  }

  const value = {
    token: auth.token,
    user: auth.user,
    isAdmin: auth.user?.role === 'admin',
    signin,
    signout,
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
