import React, { useState } from 'react';
import { Investment } from '../types';
import { InvestmentForm } from './InvestmentForm';

interface HoldingsListProps {
  investments: Investment[];
  onUpdate: (investment: Investment) => void;
  onDelete: (id: string) => void;
}

export const HoldingsList: React.FC<HoldingsListProps> = ({
  investments,
  onUpdate,
  onDelete,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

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

  const handleEdit = (investment: Investment) => {
    setEditingId(investment.id);
    setShowAddForm(false);
  };

  const handleSave = (investment: Investment) => {
    onUpdate(investment);
    setEditingId(null);
    setShowAddForm(false);
  };

  const handleCancel = () => {
    setEditingId(null);
    setShowAddForm(false);
  };

  return (
    <div className="holdings-section">
      <div className="section-header">
        <h2>Holdings</h2>
        <button className="btn-primary" onClick={() => setShowAddForm(true)}>
          + Add Investment
        </button>
      </div>

      {showAddForm && (
        <InvestmentForm
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      <div className="table-container">
        <table className="holdings-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Name</th>
              <th>Shares</th>
              <th>Purchase Price</th>
              <th>Current Price</th>
              <th>Cost Basis</th>
              <th>Current Value</th>
              <th>Gain/Loss</th>
              <th>Return %</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {investments.length === 0 ? (
              <tr>
                <td colSpan={11} className="empty-state">
                  No investments yet. Add your first investment to get started.
                </td>
              </tr>
            ) : (
              investments.map((investment) => {
                if (editingId === investment.id) {
                  return (
                    <tr key={investment.id}>
                      <td colSpan={11}>
                        <InvestmentForm
                          investment={investment}
                          onSave={handleSave}
                          onCancel={handleCancel}
                        />
                      </td>
                    </tr>
                  );
                }

                const costBasis = investment.shares * investment.purchasePrice;
                const currentValue = investment.shares * investment.currentPrice;
                const gainLoss = currentValue - costBasis;
                const returnPercent = (gainLoss / costBasis) * 100;

                return (
                  <tr key={investment.id}>
                    <td className="symbol">{investment.symbol}</td>
                    <td>{investment.name}</td>
                    <td>{investment.shares.toFixed(4)}</td>
                    <td>{formatCurrency(investment.purchasePrice)}</td>
                    <td>{formatCurrency(investment.currentPrice)}</td>
                    <td>{formatCurrency(costBasis)}</td>
                    <td>{formatCurrency(currentValue)}</td>
                    <td className={gainLoss >= 0 ? 'positive' : 'negative'}>
                      {formatCurrency(gainLoss)}
                    </td>
                    <td className={returnPercent >= 0 ? 'positive' : 'negative'}>
                      {formatPercent(returnPercent)}
                    </td>
                    <td>
                      <span className="category-badge">{investment.category}</span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-edit"
                          onClick={() => handleEdit(investment)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => onDelete(investment.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
