import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  // ✅ Wait until auth is restored
  if (loading) return <div>Loading...</div>;

  // ❌ Not logged in
  if (!user) return <Navigate to="/login" replace />;

  // ❌ Role mismatch
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}