
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute() {
  const { user, loading } = useAuth();

  // Wait until Firebase checks authentication
  if (loading) {
    return (
  <div className="auth-loading">
    <div className="loading-content">
      <div className="loading-logo">M</div>
      <h2>MindSpace</h2>
      <div className="loading-spinner"></div>
      <p>Preparing your workspace...</p>
    </div>
  </div>
);
  }

  // Redirect users who are not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Allow authenticated users
  return <Outlet />;
}

export default ProtectedRoute;
