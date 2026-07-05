// src/types/dashboard.ts

export interface LowStockProduct {
  productId: number;
  name: string;
  quantity: number;
}

export interface CompanyDashboard {
  totalRevenue: number;
  totalBills: number;
  totalProducts: number;
  totalCashiers: number;
  lowStockProducts: LowStockProduct[];
}

export interface BranchDashboard {
  totalRevenue: number;
  totalBills: number;
  totalProducts: number;
  totalCashiers: number;
  lowStockProducts: LowStockProduct[];
}

export interface CashierDashboard {
  cashierName: string;
  billsCreatedToday: number;
  salesToday: number;
}