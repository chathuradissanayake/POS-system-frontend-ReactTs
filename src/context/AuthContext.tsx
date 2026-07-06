/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useState,
  useMemo,
  type ReactNode,
} from "react";

import type { User } from "../types/user";

export interface AuthContextType {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;

  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  // -----------------------------
  // TOKEN
  // -----------------------------
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem("token");
  });

  // -----------------------------
  // USER (safe parse)
  // -----------------------------
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem("user");
      return stored ? (JSON.parse(stored) as User) : null;
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });

  // -----------------------------
  // LOGIN
  // -----------------------------
  const login = (token: string, user: User) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    setToken(token);
    setUser(user);
  };

  // -----------------------------
  // LOGOUT
  // -----------------------------
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  // -----------------------------
  // DERIVED STATE (optimized)
  // -----------------------------
  const isAuthenticated = useMemo(() => !!token, [token]);

  // -----------------------------
  // CONTEXT VALUE
  // -----------------------------
  const value: AuthContextType = {
    token,
    user,
    isAuthenticated,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// -----------------------------
// HOOK
// -----------------------------
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};