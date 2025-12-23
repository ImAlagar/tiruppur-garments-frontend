import { Navigate } from "react-router-dom";
import { isAuthenticated, getUserRole } from "./auth.service";

const ProtectedRoute = ({ allowedRoles, children }) => {
  if (!isAuthenticated()) return <Navigate to="/login" />;

  const role = getUserRole();
  if (!allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default ProtectedRoute;
