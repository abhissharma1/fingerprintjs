import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { Investment } from '../types';

interface PortfolioChartProps {
  investments: Investment[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

export const PortfolioChart: React.FC<PortfolioChartProps> = ({ investments }) => {
  const categoryData = investments.reduce((acc, inv) => {
    const value = inv.shares * inv.currentPrice;
    const existing = acc.find((item) => item.name === inv.category);
    if (existing) {
      existing.value += value;
    } else {
      acc.push({ name: inv.category, value });
    }
    return acc;
  }, [] as Array<{ name: string; value: number }>);

  const topHoldings = investments
    .map((inv) => ({
      symbol: inv.symbol,
      value: inv.shares * inv.currentPrice,
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="charts-section">
      <h2>Portfolio Analytics</h2>
      <div className="charts-grid">
        <div className="chart-card">
          <h3>Allocation by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Top Holdings</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topHoldings}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="symbol" />
              <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Bar dataKey="value" fill="#0088FE" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
