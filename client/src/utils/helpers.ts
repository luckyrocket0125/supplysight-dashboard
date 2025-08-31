import { Product, ProductStatus } from '../types/index.ts';

export function getProductStatus(stock: number, demand: number): ProductStatus {
  const ratio = stock / demand;
  if (ratio < 0.5) return 'Critical';
  if (ratio < 1) return 'Low';
  return 'Healthy';
}

export function getStatusColor(stock: number, demand: number): string {
  const ratio = stock / demand;
  if (ratio < 0.5) return "bg-red-100 text-red-700";
  if (ratio < 1) return "bg-yellow-100 text-yellow-700";
  return "bg-green-100 text-green-700";
}

export function isProductCritical(stock: number, demand: number): boolean {
  return stock / demand < 0.5;
}

export function formatFillRate(fillRate: number): string {
  return `${(fillRate * 100).toFixed(1)}%`;
} 