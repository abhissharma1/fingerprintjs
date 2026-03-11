import React from 'react';
import { PortfolioStats as Stats } from '../types';

interface PortfolioStatsProps {
  stats: Stats;
}

export const PortfolioStats: React.FC<PortfolioStatsProps> = ({ stats }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-label">Total Portfolio Value</div>
        <div className="stat-value">{formatCurrency(stats.totalValue)}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Total Cost Basis</div>
        <div className="stat-value">{formatCurrency(stats.totalCost)}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Total Gain/Loss</div>
        <div className={`stat-value ${stats.totalGain >= 0 ? 'positive' : 'negative'}`}>
          {formatCurrency(stats.totalGain)}
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Total Return</div>
        <div className={`stat-value ${stats.totalGainPercent >= 0 ? 'positive' : 'negative'}`}>
          {formatPercent(stats.totalGainPercent)}
        </div>
      </div>
    </div>
  );
};
