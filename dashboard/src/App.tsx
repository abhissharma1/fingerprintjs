import React, { useState, useEffect } from 'react';
import { Investment, PortfolioStats } from './types';
import { loadInvestments, saveInvestments, calculateStats } from './utils/storage';
import { PortfolioStats as StatsComponent } from './components/PortfolioStats';
import { HoldingsList } from './components/HoldingsList';
import { PortfolioChart } from './components/PortfolioChart';
import './App.css';

function App() {
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [stats, setStats] = useState<PortfolioStats>({
    totalValue: 0,
    totalCost: 0,
    totalGain: 0,
    totalGainPercent: 0,
  });

  useEffect(() => {
    const loaded = loadInvestments();
    setInvestments(loaded);
    setStats(calculateStats(loaded));
  }, []);

  const handleUpdate = (investment: Investment) => {
    const updated = investment.id
      ? investments.map((inv) => (inv.id === investment.id ? investment : inv))
      : [...investments, investment];
    setInvestments(updated);
    saveInvestments(updated);
    setStats(calculateStats(updated));
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this investment?')) {
      const updated = investments.filter((inv) => inv.id !== id);
      setInvestments(updated);
      saveInvestments(updated);
      setStats(calculateStats(updated));
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📊 Investment Portfolio Dashboard</h1>
        <p>Manage and track your investments</p>
      </header>

      <main className="app-main">
        <StatsComponent stats={stats} />
        <PortfolioChart investments={investments} />
        <HoldingsList
          investments={investments}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}

export default App;
