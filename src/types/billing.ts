// src/types/billing.ts

export interface BillItemRequest {
  productId: number;
  quantity: number;
}

export interface BillRequest {
  items: BillItemRequest[];
}

export interface BillItemResponse {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface BillResponse {
  billId: number;
  invoiceNumber: string;
  totalAmount: number;
  createdAt: string;
  items: BillItemResponse[];
}