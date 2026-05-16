export type UserRole = | "ADMIN" | "CASHIER" | "SUPER_ADMIN" | null;

export interface AuthContextType {
  token: string | null;
  role: UserRole;

  login: (
    token: string,
    role: UserRole
  ) => void;

  logout: () => void;
}