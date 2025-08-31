import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { KPI } from '../types/index.ts';

interface ChartProps {
  kpis: KPI;
}

export const Chart: React.FC<ChartProps> = ({ kpis }) => {
  const chartData = [{ 
    day: 1, 
    stock: kpis.totalStock, 
    demand: kpis.totalDemand 
  }];

  return (
    <div className="bg-white p-4 rounded-xl shadow h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="stock" stroke="#82ca9d" />
          <Line type="monotone" dataKey="demand" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}; 