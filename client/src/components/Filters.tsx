import React from 'react';
import { Warehouse } from '../types/index.ts';

interface FiltersProps {
  search: string;
  warehouse: string;
  warehouses: Warehouse[];
  onSearchChange: (value: string) => void;
  onWarehouseChange: (value: string) => void;
  onApplyFilters: () => void;
}

export const Filters: React.FC<FiltersProps> = ({
  search,
  warehouse,
  warehouses,
  onSearchChange,
  onWarehouseChange,
  onApplyFilters
}) => {
  return (
    <div className="flex gap-4">
      <input
        className="border p-2 rounded w-1/3"
        placeholder="Search..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select
        className="border p-2 rounded"
        value={warehouse}
        onChange={(e) => onWarehouseChange(e.target.value)}
      >
        <option value="">All Warehouses</option>
        {warehouses.map((w) => (
          <option key={w.id} value={w.id}>
            {w.name}
          </option>
        ))}
      </select>
      <button
        className="bg-blue-500 text-white px-4 rounded"
        onClick={onApplyFilters}
      >
        Apply
      </button>
    </div>
  );
}; 