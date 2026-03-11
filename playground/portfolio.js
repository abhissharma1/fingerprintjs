// Portfolio Data Model
const portfolioData = {
  holdings: [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      quantity: 50,
      currentPrice: 178.25,
      costBasis: 150.00,
      category: 'Technology'
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corporation',
      quantity: 30,
      currentPrice: 415.50,
      costBasis: 380.00,
      category: 'Technology'
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      quantity: 25,
      currentPrice: 142.80,
      costBasis: 130.00,
      category: 'Technology'
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      quantity: 15,
      currentPrice: 208.50,
      costBasis: 245.00,
      category: 'Automotive'
    },
    {
      symbol: 'JPM',
      name: 'JPMorgan Chase & Co.',
      quantity: 40,
      currentPrice: 185.75,
      costBasis: 165.00,
      category: 'Financial'
    },
    {
      symbol: 'JNJ',
      name: 'Johnson & Johnson',
      quantity: 35,
      currentPrice: 159.25,
      costBasis: 155.00,
      category: 'Healthcare'
    },
    {
      symbol: 'V',
      name: 'Visa Inc.',
      quantity: 20,
      currentPrice: 275.40,
      costBasis: 240.00,
      category: 'Financial'
    },
    {
      symbol: 'WMT',
      name: 'Walmart Inc.',
      quantity: 45,
      currentPrice: 165.80,
      costBasis: 158.00,
      category: 'Retail'
    },
    {
      symbol: 'DIS',
      name: 'The Walt Disney Company',
      quantity: 30,
      currentPrice: 105.60,
      costBasis: 118.00,
      category: 'Entertainment'
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corporation',
      quantity: 12,
      currentPrice: 785.25,
      costBasis: 650.00,
      category: 'Technology'
    }
  ]
};

// Calculate portfolio metrics
function calculatePortfolioMetrics() {
  let totalValue = 0;
  let totalInvested = 0;
  let categoryAllocation = {};

  portfolioData.holdings.forEach(holding => {
    const currentValue = holding.quantity * holding.currentPrice;
    const investedValue = holding.quantity * holding.costBasis;

    totalValue += currentValue;
    totalInvested += investedValue;

    if (!categoryAllocation[holding.category]) {
      categoryAllocation[holding.category] = 0;
    }
    categoryAllocation[holding.category] += currentValue;
  });

  const totalGainLoss = totalValue - totalInvested;
  const totalGainLossPercent = ((totalGainLoss / totalInvested) * 100);

  return {
    totalValue,
    totalInvested,
    totalGainLoss,
    totalGainLossPercent,
    categoryAllocation,
    numHoldings: portfolioData.holdings.length
  };
}

// Format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
}

// Format percentage
function formatPercent(percent) {
  const sign = percent >= 0 ? '+' : '';
  return `${sign}${percent.toFixed(2)}%`;
}

// Update summary cards
function updateSummaryCards() {
  const metrics = calculatePortfolioMetrics();

  document.getElementById('totalValue').textContent = formatCurrency(metrics.totalValue);
  document.getElementById('totalInvested').textContent = formatCurrency(metrics.totalInvested);
  document.getElementById('totalGainLoss').textContent = formatCurrency(metrics.totalGainLoss);
  document.getElementById('numHoldings').textContent = metrics.numHoldings;

  const totalChangeElement = document.getElementById('totalChange');
  totalChangeElement.textContent = `${formatCurrency(metrics.totalGainLoss)} (${formatPercent(metrics.totalGainLossPercent)})`;
  totalChangeElement.className = `change ${metrics.totalGainLoss >= 0 ? 'positive' : 'negative'}`;

  const gainLossPercentElement = document.getElementById('totalGainLossPercent');
  gainLossPercentElement.textContent = formatPercent(metrics.totalGainLossPercent);
  gainLossPercentElement.className = `change ${metrics.totalGainLoss >= 0 ? 'positive' : 'negative'}`;
}

// Update holdings table
function updateHoldingsTable() {
  const tbody = document.getElementById('holdingsTableBody');
  tbody.innerHTML = '';

  portfolioData.holdings.forEach(holding => {
    const totalValue = holding.quantity * holding.currentPrice;
    const totalCost = holding.quantity * holding.costBasis;
    const gainLoss = totalValue - totalCost;
    const gainLossPercent = ((gainLoss / totalCost) * 100);

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <div class="symbol">${holding.symbol}</div>
        <div class="name">${holding.name}</div>
      </td>
      <td>${holding.quantity}</td>
      <td>${formatCurrency(holding.currentPrice)}</td>
      <td>${formatCurrency(totalValue)}</td>
      <td>${formatCurrency(totalCost)}</td>
      <td>
        <span class="change ${gainLoss >= 0 ? 'positive' : 'negative'}">
          ${formatCurrency(gainLoss)}
        </span>
      </td>
      <td>
        <span class="change ${gainLoss >= 0 ? 'positive' : 'negative'}">
          ${formatPercent(gainLossPercent)}
        </span>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Draw pie chart
function drawPieChart() {
  const metrics = calculatePortfolioMetrics();
  const canvas = document.getElementById('pieChart');
  const ctx = canvas.getContext('2d');
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = Math.min(centerX, centerY) - 10;

  // Colors for different categories
  const colors = {
    'Technology': '#667eea',
    'Financial': '#f6ad55',
    'Healthcare': '#48bb78',
    'Automotive': '#ed8936',
    'Retail': '#9f7aea',
    'Entertainment': '#fc8181'
  };

  let startAngle = -Math.PI / 2;
  const legendContainer = document.getElementById('legend');
  legendContainer.innerHTML = '';

  Object.entries(metrics.categoryAllocation).forEach(([category, value]) => {
    const percent = (value / metrics.totalValue) * 100;
    const sliceAngle = (value / metrics.totalValue) * 2 * Math.PI;

    // Draw pie slice
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
    ctx.lineTo(centerX, centerY);
    ctx.fillStyle = colors[category] || '#cbd5e0';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Create legend item
    const legendItem = document.createElement('div');
    legendItem.className = 'legend-item';
    legendItem.innerHTML = `
      <div class="legend-color" style="background: ${colors[category] || '#cbd5e0'}"></div>
      <span class="legend-label">${category}</span>
      <span class="legend-value">${percent.toFixed(1)}%</span>
    `;
    legendContainer.appendChild(legendItem);

    startAngle += sliceAngle;
  });
}

// Update performance metrics
function updatePerformanceMetrics() {
  const metrics = calculatePortfolioMetrics();
  const container = document.getElementById('performanceMetrics');

  // Calculate best and worst performers
  const holdings = portfolioData.holdings.map(holding => {
    const totalValue = holding.quantity * holding.currentPrice;
    const totalCost = holding.quantity * holding.costBasis;
    const gainLoss = totalValue - totalCost;
    const gainLossPercent = ((gainLoss / totalCost) * 100);
    return { ...holding, gainLoss, gainLossPercent };
  });

  holdings.sort((a, b) => b.gainLossPercent - a.gainLossPercent);
  const bestPerformer = holdings[0];
  const worstPerformer = holdings[holdings.length - 1];

  container.innerHTML = `
    <div style="margin-bottom: 25px;">
      <div style="color: #718096; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Best Performer</div>
      <div style="font-weight: 600; font-size: 18px; color: #1a202c; margin-bottom: 4px;">${bestPerformer.symbol}</div>
      <div style="font-size: 14px; color: #718096; margin-bottom: 8px;">${bestPerformer.name}</div>
      <span class="change positive" style="font-size: 16px;">
        ${formatPercent(bestPerformer.gainLossPercent)}
      </span>
    </div>
    <div style="margin-bottom: 25px;">
      <div style="color: #718096; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Worst Performer</div>
      <div style="font-weight: 600; font-size: 18px; color: #1a202c; margin-bottom: 4px;">${worstPerformer.symbol}</div>
      <div style="font-size: 14px; color: #718096; margin-bottom: 8px;">${worstPerformer.name}</div>
      <span class="change negative" style="font-size: 16px;">
        ${formatPercent(worstPerformer.gainLossPercent)}
      </span>
    </div>
    <div>
      <div style="color: #718096; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Average Return</div>
      <div style="font-size: 24px; font-weight: bold; color: #1a202c;">
        ${formatPercent(metrics.totalGainLossPercent)}
      </div>
    </div>
  `;
}

// Update last updated time
function updateLastUpdatedTime() {
  const now = new Date();
  document.getElementById('lastUpdate').textContent = now.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Refresh data with simulated price changes
function refreshData() {
  portfolioData.holdings.forEach(holding => {
    const priceChange = (Math.random() - 0.5) * 10;
    holding.currentPrice = Math.max(holding.currentPrice + priceChange, 1);
  });

  initializeDashboard();
  alert('Portfolio data refreshed!');
}

// Export data to CSV
function exportData() {
  const metrics = calculatePortfolioMetrics();

  let csv = 'Symbol,Name,Quantity,Current Price,Total Value,Cost Basis,Gain/Loss,% Change\n';

  portfolioData.holdings.forEach(holding => {
    const totalValue = holding.quantity * holding.currentPrice;
    const totalCost = holding.quantity * holding.costBasis;
    const gainLoss = totalValue - totalCost;
    const gainLossPercent = ((gainLoss / totalCost) * 100);

    csv += `${holding.symbol},${holding.name},${holding.quantity},${holding.currentPrice},${totalValue},${totalCost},${gainLoss},${gainLossPercent.toFixed(2)}\n`;
  });

  csv += `\nSummary\n`;
  csv += `Total Value,${metrics.totalValue}\n`;
  csv += `Total Invested,${metrics.totalInvested}\n`;
  csv += `Total Gain/Loss,${metrics.totalGainLoss}\n`;
  csv += `Total Return %,${metrics.totalGainLossPercent.toFixed(2)}\n`;

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `portfolio_${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}

// Initialize dashboard
function initializeDashboard() {
  updateSummaryCards();
  updateHoldingsTable();
  drawPieChart();
  updatePerformanceMetrics();
  updateLastUpdatedTime();
}

// Initialize when page loads
window.addEventListener('load', initializeDashboard);
