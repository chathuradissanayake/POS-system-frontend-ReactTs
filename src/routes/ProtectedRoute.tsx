import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { JSX } from "react";

interface Props {
  children: JSX.Element;
  allowedRoles: string[];
}

const ProtectedRoute = ({
  children,
  allowedRoles,
}: Props) => {
  const { token, role } = useAuth();

  if (!token) {
    return <Navigate to="/" />;
  }

  if (!allowedRoles.includes(role || "")) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;