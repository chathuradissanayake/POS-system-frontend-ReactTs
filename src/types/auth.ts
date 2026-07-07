// src/types/auth.ts

import type { User } from "./user";

export interface LoginResponse {
  token: string;
  user: User;
}

export interface AuthContextType {
  token: string | null;
  user: User | null;

  login: (
    token: string,
    user: User
  ) => void;

  logout: () => void;

  isAuthenticated: boolean;
}