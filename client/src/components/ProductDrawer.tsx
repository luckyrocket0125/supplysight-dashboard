import React, { useState } from 'react';
import { Product, Warehouse } from '../types/index.ts';

interface ProductDrawerProps {
  product: Product | null;
  warehouses: Warehouse[];
  onClose: () => void;
  onUpdateDemand: (productId: string, demand: number) => void;
  onTransferStock: (productId: string, toWarehouse: string, quantity: number) => void;
}

export const ProductDrawer: React.FC<ProductDrawerProps> = ({
  product,
  warehouses,
  onClose,
  onUpdateDemand,
  onTransferStock
}) => {
  const [demandInput, setDemandInput] = useState("");
  const [transferQty, setTransferQty] = useState("");
  const [transferWh, setTransferWh] = useState("");

  if (!product) return null;

  const handleUpdateDemand = () => {
    onUpdateDemand(product.id, parseInt(demandInput));
  };

  const handleTransferStock = () => {
    onTransferStock(product.id, transferWh, parseInt(transferQty));
  };

  return (
    <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg p-4 space-y-4">
      <button className="text-gray-500" onClick={onClose}>
        Close
      </button>
      <h2 className="text-lg font-bold">{product.name}</h2>

      {/* Update demand */}
      <div className="space-y-2">
        <p className="font-semibold">Update Demand</p>
        <input
          type="number"
          value={demandInput}
          onChange={(e) => setDemandInput(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={handleUpdateDemand}
        >
          Update
        </button>
      </div>

      {/* Transfer stock */}
      <div className="space-y-2">
        <p className="font-semibold">Transfer Stock</p>
        <input
          type="number"
          placeholder="Quantity"
          value={transferQty}
          onChange={(e) => setTransferQty(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <select
          value={transferWh}
          onChange={(e) => setTransferWh(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="">Select Warehouse</option>
          {warehouses.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name}
            </option>
          ))}
        </select>
        <button
          className="bg-green-500 text-white px-4 py-2 rounded"
          onClick={handleTransferStock}
        >
          Transfer
        </button>
      </div>
    </div>
  );
}; 