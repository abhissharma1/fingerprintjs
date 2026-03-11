import React, { useState, useEffect } from 'react';
import { Investment } from '../types';

interface InvestmentFormProps {
  investment?: Investment;
  onSave: (investment: Investment) => void;
  onCancel: () => void;
}

export const InvestmentForm: React.FC<InvestmentFormProps> = ({
  investment,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState<Omit<Investment, 'id'>>({
    symbol: '',
    name: '',
    shares: 0,
    purchasePrice: 0,
    currentPrice: 0,
    purchaseDate: new Date().toISOString().split('T')[0],
    category: 'Stock',
  });

  useEffect(() => {
    if (investment) {
      const { id, ...rest } = investment;
      setFormData(rest);
    }
  }, [investment]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = investment?.id || `inv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    onSave({ ...formData, id });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === 'shares' || name === 'purchasePrice' || name === 'currentPrice'
          ? parseFloat(value) || 0
          : value,
    }));
  };

  return (
    <form className="investment-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="symbol">Symbol *</label>
          <input
            type="text"
            id="symbol"
            name="symbol"
            value={formData.symbol}
            onChange={handleChange}
            required
            placeholder="AAPL"
          />
        </div>
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Apple Inc."
          />
        </div>
        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="Stock">Stock</option>
            <option value="Bond">Bond</option>
            <option value="ETF">ETF</option>
            <option value="Crypto">Crypto</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="shares">Shares *</label>
          <input
            type="number"
            id="shares"
            name="shares"
            value={formData.shares}
            onChange={handleChange}
            required
            min="0"
            step="0.0001"
          />
        </div>
        <div className="form-group">
          <label htmlFor="purchasePrice">Purchase Price *</label>
          <input
            type="number"
            id="purchasePrice"
            name="purchasePrice"
            value={formData.purchasePrice}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
          />
        </div>
        <div className="form-group">
          <label htmlFor="currentPrice">Current Price *</label>
          <input
            type="number"
            id="currentPrice"
            name="currentPrice"
            value={formData.currentPrice}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
          />
        </div>
        <div className="form-group">
          <label htmlFor="purchaseDate">Purchase Date *</label>
          <input
            type="date"
            id="purchaseDate"
            name="purchaseDate"
            value={formData.purchaseDate}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {investment ? 'Update' : 'Add'} Investment
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};
