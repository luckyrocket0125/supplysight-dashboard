import React from 'react';
import { Product } from '../types/index.ts';
import { getStatusColor, getProductStatus, isProductCritical } from '../utils/helpers.ts';

interface ProductTableProps {
  products: Product[];
  total: number;
  offset: number;
  limit: number;
  onOffsetChange: (offset: number) => void;
  onProductSelect: (product: Product) => void;
}

export const ProductTable: React.FC<ProductTableProps> = ({
  products,
  total,
  offset,
  limit,
  onOffsetChange,
  onProductSelect
}) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left border-b">
            <th className="p-2">Name</th>
            <th className="p-2">SKU</th>
            <th className="p-2">Warehouse</th>
            <th className="p-2">Stock</th>
            <th className="p-2">Demand</th>
            <th className="p-2">Status</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const critical = isProductCritical(product.stock, product.demand);
            return (
              <tr key={product.id} className={critical ? "bg-red-50" : ""}>
                <td className="p-2">{product.name}</td>
                <td className="p-2">{product.sku}</td>
                <td className="p-2">{product.warehouse}</td>
                <td className="p-2">{product.stock}</td>
                <td className="p-2">{product.demand}</td>
                <td className="p-2">
                  <span className={`px-2 py-1 rounded text-sm ${getStatusColor(product.stock, product.demand)}`}>
                    {getProductStatus(product.stock, product.demand)}
                  </span>
                </td>
                <td className="p-2">
                  <button
                    className="text-blue-500 underline"
                    onClick={() => onProductSelect(product)}
                  >
                    Details
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-between mt-4">
        <button
          disabled={offset === 0}
          onClick={() => onOffsetChange(Math.max(0, offset - limit))}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <button
          disabled={offset + limit >= total}
          onClick={() => onOffsetChange(offset + limit)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}; 