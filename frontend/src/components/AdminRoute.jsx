import { Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import Loading from './Loading'

const AdminRoute = ({ children }) => {
  const { user, isAdmin, initializing } = useAuth()

  if (initializing) return <Loading fullScreen />

  if (!user) return <Navigate to="/login" replace />

  if (!isAdmin) return <Navigate to="/" replace />

  return children
}

export default AdminRoute
