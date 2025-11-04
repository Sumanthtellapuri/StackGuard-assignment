import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/auth" replace />;
}

export function PrivateRoute({ children }) {
  const { user, configKey } = useAuth();
  const valid = configKey.length >= 100 && configKey.length <= 1000;

  if (!user) return <Navigate to="/auth" replace />;
  if (!valid) return <Navigate to="/config" replace />;
  return children;
}