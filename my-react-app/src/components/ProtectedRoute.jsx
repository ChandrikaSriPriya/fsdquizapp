import { Navigate } from "react-router-dom";
import { authAPI } from "../utils/api";

export default function ProtectedRoute({ children, role }) {
  const user = authAPI.getCurrentUser();

  if (!user.isAuthenticated) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/login" />;

  return children;
}
