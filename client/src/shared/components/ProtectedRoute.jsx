import { Navigate, useLocation, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const location = useLocation();
  
  // Check for auth token in localStorage
  const token = localStorage.getItem("authToken") || localStorage.getItem("drvx_token");
  const user = localStorage.getItem("user") || localStorage.getItem("drvx_user");
  
  if (!token && !user) {
    // Redirect to login with return URL
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  
  // Render child routes using Outlet
  return <Outlet />;
}
