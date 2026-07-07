// src/types/user.ts
export type UserRole =  | "SUPER_ADMIN"  | "ADMIN"  | "BRANCH_MANAGER"  | "CASHIER";

export interface User {
  userId: string;
  email: string;
  role: UserRole;
  companyId: string;
  branchId: string | null;
}