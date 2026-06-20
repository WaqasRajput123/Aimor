import { Navigate, useLocation } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import Loading from './Loading'

const PrivateRoute = ({ children }) => {
  const { user, initializing } = useAuth()
  const location = useLocation()

  if (initializing) return <Loading fullScreen />

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

export default PrivateRoute
