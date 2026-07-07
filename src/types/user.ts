// src/types/user.ts
import type { Branch } from "./branch";
import type { Company } from "./company";

export type UserRole =  | "SUPER_ADMIN"  | "ADMIN"  | "BRANCH_MANAGER"  | "CASHIER";

export interface User {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
  company?: Company;
  branch?: Branch;
}