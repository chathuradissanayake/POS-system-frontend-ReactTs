import {createContext, useContext, useState, ReactNode} from "react";

type UserRole = "ADMIN" | "CASHIER" | "SUPER_ADMIN" | null;

interface AuthContextType {
  token: string | null;
  role: UserRole;
  login: (token: string, role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );

  const [role, setRole] = useState<UserRole>(
    localStorage.getItem("role") as UserRole
  );

  const login = (token: string, role: UserRole) => {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role || "");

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
      value={{
        token,
        role,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};