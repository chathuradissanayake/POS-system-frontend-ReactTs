import {createContext, useContext, useState, type ReactNode,} from "react";
import type {AuthContextType, UserRole } from "../types/auth";

const AuthContext = createContext< AuthContextType | undefined >(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({children}: AuthProviderProps) => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );

  const [role, setRole] = useState<UserRole>(
    localStorage.getItem("role") as UserRole
  );

  const login = ( token: string, role: UserRole) => {
    localStorage.setItem("token", token);
    if (role) {
      localStorage.setItem("role", role);
    }

    setToken(token);
    setRole(role);
  };

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    setToken(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider
      value={{ token, role, login, logout,}}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within AuthProvider"
    );
  }

  return context;
};