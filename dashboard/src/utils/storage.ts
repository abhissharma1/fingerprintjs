import { Investment } from '../types';

const STORAGE_KEY = 'portfolio_investments';

export const loadInvestments = (): Investment[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading investments:', error);
  }
  return [];
};

export const saveInvestments = (investments: Investment[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(investments));
  } catch (error) {
    console.error('Error saving investments:', error);
  }
};

export const calculateStats = (investments: Investment[]) => {
  const totalCost = investments.reduce(
    (sum, inv) => sum + inv.shares * inv.purchasePrice,
    0
  );
  const totalValue = investments.reduce(
    (sum, inv) => sum + inv.shares * inv.currentPrice,
    0
  );
  const totalGain = totalValue - totalCost;
  const totalGainPercent = totalCost > 0 ? (totalGain / totalCost) * 100 : 0;

  return {
    totalValue,
    totalCost,
    totalGain,
    totalGainPercent,
  };
};
