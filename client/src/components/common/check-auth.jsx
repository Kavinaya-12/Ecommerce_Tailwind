import { Navigate, useLocation } from "react-router-dom";

function CheckAuth({ isAuthenticated, user, children }) {
  const location = useLocation();

  console.log(location.pathname, isAuthenticated, user?.role);

  // Redirect to login if not authenticated
  if (
    !isAuthenticated &&
    !(location.pathname.includes("/login") || location.pathname.includes("/register"))
  ) {
    return <Navigate to="/auth/login" />;
  }

  // Redirect authenticated users away from login/register pages
  if (
    isAuthenticated &&
    (location.pathname.includes("/login") || location.pathname.includes("/register"))
  ) {
    if (user?.role === "admin") {
      return <Navigate to="/admin/dashboard" />;
    } else {
      return <Navigate to="/shop/home" />;
    }
  }

  // Block user role from accessing admin routes
  if (
    isAuthenticated &&
    user?.role === "user" && // Explicitly check user role
    location.pathname.toLowerCase().includes("/admin") // Case-insensitive match
  ) {
    console.warn("Unauthorized user attempting to access admin route.");
    return <Navigate to="/unauth-page" />;
  }

  // Block admin role from accessing user routes
  if (
    isAuthenticated &&
    user?.role === "admin" &&
    location.pathname.toLowerCase().includes("/shop")
  ) {
    console.warn("Unauthorized admin attempting to access user route.");
    return <Navigate to="/unauth-page" />;
  }

  // Default: Render children if no redirects are triggered
  return <>{children}</>;
}

export default CheckAuth;

