import type { Branch } from "./branch";
import type { Company } from "./company";

export interface Product {
  id: number;
  name: string;
  category: string;
  company?: Company;
  branch?: Branch;
  brand: string;
  price: number;
  quantity: number;
  barcode: string;
  imageUrls: string[];
}