import type { Branch } from "./branch";

export interface Product {
  id: number;
  name: string;
  category: string;
  company: string;
  branch?: Branch;
  brand: string;
  price: number;
  quantity: number;
  barcode: string;
  imageUrls: string[];
}