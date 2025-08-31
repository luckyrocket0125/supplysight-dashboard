export interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
}

export interface Warehouse {
  id: string;
  name: string;
  city: string;
  country: string;
}

export interface KPI {
  totalStock: number;
  totalDemand: number;
  fillRate: number;
}

export interface ProductsResponse {
  total: number;
  items: Product[];
}

export interface ProductsData {
  products: ProductsResponse;
  warehouses: Warehouse[];
  kpis: KPI;
}

export type ProductStatus = 'Critical' | 'Low' | 'Healthy'; 