import { Navigate, useLocation } from 'react-router-dom';
import { useAuth, dashboardPath } from '../../context/AuthContext.jsx';
import Loader from '../ui/Loader.jsx';

// Sends visitors to the login page, and each role to its own dashboard
export default function ProtectedRoute({ role, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loader />;
  if (!user) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?next=${next}&as=${role}`} replace />;
  }
  if (role && user.role !== role) return <Navigate to={dashboardPath(user)} replace />;
  return children;
}
