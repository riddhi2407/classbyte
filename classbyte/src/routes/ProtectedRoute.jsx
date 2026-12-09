import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// Checks the active session and the required role before showing a page.
export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  if (user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  return children;
}
