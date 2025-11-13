import { Navigate } from 'react-router-dom';
export default function ProtectedRoute({ user, allowedRoles, children }) {
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.some(r => user.roles?.includes(r))) return <Navigate to="/" replace />;
  return children;
}
