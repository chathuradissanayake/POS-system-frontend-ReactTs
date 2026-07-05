import { Navigate } from "react-router-dom";
import type { JSX } from "react";

import { useAuth } from "../context/AuthContext";
import type { UserRole } from "../types/user";

interface Props {
  children: JSX.Element;
  allowedRoles: UserRole[];
}

const ProtectedRoute = ({
  children,
  allowedRoles,
}: Props) => {

  const { token, user } = useAuth();

  // Not logged in
  if (!token || !user) {
    return <Navigate to="/" replace />;
  }

  // Logged in but role not allowed
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;