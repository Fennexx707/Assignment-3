import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// only lets admins see the page; everyone else is sent to the sign in page
export default function AdminRoute({ children }) {
  const { user, isAdmin } = useAuth()
  if (!user) return <Navigate to="/signin" replace />
  if (!isAdmin) return <Navigate to="/" replace />
  return children
}
