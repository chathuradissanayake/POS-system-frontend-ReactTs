import type { Branch } from "./branch";
import type { Company } from "./company";
import type { User } from "./user";

export interface Product {
  id: number;
  name: string;
  category: string;
  company?: Company;
  branch?: Branch;
  brand: string;
  status: "ACTIVE" | "INACTIVE" | "OUT_OF_STOCK" | "ARCHIVED";
  price: number;
  quantity: number;
  barcode: string;
  imageUrls: string[];
  createdBy: User;
}