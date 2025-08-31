import React from 'react';
import { KPI } from '../types/index.ts';
import { formatFillRate } from '../utils/helpers.ts';

interface KPICardsProps {
  kpis: KPI;
}

export const KPICards: React.FC<KPICardsProps> = ({ kpis }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded-xl shadow">
        <p>Total Stock</p>
        <p className="text-xl font-bold">{kpis.totalStock}</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow">
        <p>Total Demand</p>
        <p className="text-xl font-bold">{kpis.totalDemand}</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow">
        <p>Fill Rate</p>
        <p className="text-xl font-bold">{formatFillRate(kpis.fillRate)}</p>
      </div>
    </div>
  );
}; 