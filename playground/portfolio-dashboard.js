// Investment Portfolio Dashboard - JavaScript
class PortfolioDashboard {
    constructor() {
        this.portfolio = this.loadPortfolio();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderPortfolio();
        this.updateAllStats();
    }

    setupEventListeners() {
        // Form submission
        document.getElementById('addInvestmentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addInvestment();
        });

        // Search and filter
        document.getElementById('searchInput').addEventListener('input', () => this.filterHoldings());
        document.getElementById('filterType').addEventListener('change', () => this.filterHoldings());

        // Quick actions
        document.getElementById('exportBtn').addEventListener('click', () => this.exportData());
        document.getElementById('importBtn').addEventListener('click', () => {
            document.getElementById('importFile').click();
        });
        document.getElementById('importFile').addEventListener('change', (e) => this.importData(e));
        document.getElementById('clearBtn').addEventListener('click', () => this.clearAll());
        document.getElementById('refreshBtn').addEventListener('click', () => this.refreshDashboard());
    }

    loadPortfolio() {
        const saved = localStorage.getItem('investmentPortfolio');
        return saved ? JSON.parse(saved) : [];
    }

    savePortfolio() {
        localStorage.setItem('investmentPortfolio', JSON.stringify(this.portfolio));
    }

    addInvestment() {
        const investment = {
            id: Date.now(),
            symbol: document.getElementById('symbol').value.toUpperCase(),
            type: document.getElementById('type').value,
            shares: parseFloat(document.getElementById('shares').value),
            buyPrice: parseFloat(document.getElementById('buyPrice').value),
            currentPrice: parseFloat(document.getElementById('currentPrice').value),
            purchaseDate: document.getElementById('purchaseDate').value || new Date().toISOString().split('T')[0]
        };

        // Calculate derived values
        investment.costBasis = investment.shares * investment.buyPrice;
        investment.marketValue = investment.shares * investment.currentPrice;
        investment.gainLoss = investment.marketValue - investment.costBasis;
        investment.returnPercent = (investment.gainLoss / investment.costBasis) * 100;

        this.portfolio.push(investment);
        this.savePortfolio();
        this.renderPortfolio();
        this.updateAllStats();
        
        // Reset form
        document.getElementById('addInvestmentForm').reset();
        
        this.showNotification('Investment added successfully!', 'success');
    }

    deleteInvestment(id) {
        if (confirm('Are you sure you want to delete this investment?')) {
            this.portfolio = this.portfolio.filter(inv => inv.id !== id);
            this.savePortfolio();
            this.renderPortfolio();
            this.updateAllStats();
            this.showNotification('Investment deleted', 'info');
        }
    }

    updateInvestmentPrice(id, newPrice) {
        const investment = this.portfolio.find(inv => inv.id === id);
        if (investment) {
            investment.currentPrice = parseFloat(newPrice);
            investment.marketValue = investment.shares * investment.currentPrice;
            investment.gainLoss = investment.marketValue - investment.costBasis;
            investment.returnPercent = (investment.gainLoss / investment.costBasis) * 100;
            
            this.savePortfolio();
            this.renderPortfolio();
            this.updateAllStats();
        }
    }

    renderPortfolio() {
        const tbody = document.getElementById('holdingsTableBody');
        
        if (this.portfolio.length === 0) {
            tbody.innerHTML = '<tr class="no-holdings"><td colspan="10">No holdings yet. Add your first investment above!</td></tr>';
            this.renderAllocationChart([]);
            return;
        }

        const filteredPortfolio = this.getFilteredPortfolio();
        
        if (filteredPortfolio.length === 0) {
            tbody.innerHTML = '<tr class="no-holdings"><td colspan="10">No holdings match your search/filter criteria.</td></tr>';
            this.renderAllocationChart(this.portfolio);
            return;
        }

        tbody.innerHTML = filteredPortfolio.map(inv => `
            <tr>
                <td class="symbol-cell"><strong>${inv.symbol}</strong></td>
                <td><span class="type-badge type-${inv.type.toLowerCase().replace(' ', '-')}">${inv.type}</span></td>
                <td>${this.formatNumber(inv.shares, 4)}</td>
                <td>$${this.formatNumber(inv.buyPrice)}</td>
                <td>
                    <input type="number" 
                           class="price-input" 
                           value="${inv.currentPrice}" 
                           step="0.01"
                           data-id="${inv.id}"
                           onchange="dashboard.updateInvestmentPrice(${inv.id}, this.value)">
                </td>
                <td>$${this.formatNumber(inv.costBasis)}</td>
                <td>$${this.formatNumber(inv.marketValue)}</td>
                <td class="${inv.gainLoss >= 0 ? 'positive' : 'negative'}">
                    ${inv.gainLoss >= 0 ? '+' : ''}$${this.formatNumber(inv.gainLoss)}
                </td>
                <td class="${inv.returnPercent >= 0 ? 'positive' : 'negative'}">
                    ${inv.returnPercent >= 0 ? '+' : ''}${this.formatNumber(inv.returnPercent)}%
                </td>
                <td>
                    <button class="btn-delete" onclick="dashboard.deleteInvestment(${inv.id})" title="Delete">🗑️</button>
                </td>
            </tr>
        `).join('');

        this.renderAllocationChart(this.portfolio);
    }

    getFilteredPortfolio() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const typeFilter = document.getElementById('filterType').value;

        return this.portfolio.filter(inv => {
            const matchesSearch = inv.symbol.toLowerCase().includes(searchTerm);
            const matchesType = !typeFilter || inv.type === typeFilter;
            return matchesSearch && matchesType;
        });
    }

    filterHoldings() {
        this.renderPortfolio();
    }

    renderAllocationChart(portfolio) {
        const chartDiv = document.getElementById('allocationChart');
        
        if (portfolio.length === 0) {
            chartDiv.innerHTML = '<div class="no-data">Add investments to see allocation</div>';
            return;
        }

        // Calculate allocation by type
        const allocation = {};
        let total = 0;

        portfolio.forEach(inv => {
            if (!allocation[inv.type]) {
                allocation[inv.type] = 0;
            }
            allocation[inv.type] += inv.marketValue;
            total += inv.marketValue;
        });

        // Create chart bars
        const colors = {
            'Stock': '#4CAF50',
            'ETF': '#2196F3',
            'Crypto': '#FF9800',
            'Bond': '#9C27B0',
            'Real Estate': '#F44336',
            'Other': '#607D8B'
        };

        const chartHTML = Object.entries(allocation)
            .sort((a, b) => b[1] - a[1])
            .map(([type, value]) => {
                const percentage = (value / total) * 100;
                return `
                    <div class="chart-item">
                        <div class="chart-label">
                            <span class="chart-type">${type}</span>
                            <span class="chart-value">$${this.formatNumber(value)} (${percentage.toFixed(1)}%)</span>
                        </div>
                        <div class="chart-bar-container">
                            <div class="chart-bar" style="width: ${percentage}%; background-color: ${colors[type] || '#607D8B'}"></div>
                        </div>
                    </div>
                `;
            }).join('');

        chartDiv.innerHTML = chartHTML;
    }

    updateAllStats() {
        if (this.portfolio.length === 0) {
            document.getElementById('totalValue').textContent = '$0.00';
            document.getElementById('totalGainLoss').textContent = '$0.00';
            document.getElementById('totalReturn').textContent = '0.00%';
            document.getElementById('totalInvested').textContent = '$0.00';
            document.getElementById('currentValue').textContent = '$0.00';
            document.getElementById('bestPerformer').textContent = '-';
            document.getElementById('worstPerformer').textContent = '-';
            document.getElementById('totalHoldings').textContent = '0';
            document.getElementById('diversification').textContent = '0 types';
            return;
        }

        const totalCostBasis = this.portfolio.reduce((sum, inv) => sum + inv.costBasis, 0);
        const totalMarketValue = this.portfolio.reduce((sum, inv) => sum + inv.marketValue, 0);
        const totalGainLoss = totalMarketValue - totalCostBasis;
        const totalReturn = (totalGainLoss / totalCostBasis) * 100;

        // Header stats
        document.getElementById('totalValue').textContent = '$' + this.formatNumber(totalMarketValue);
        const gainLossEl = document.getElementById('totalGainLoss');
        gainLossEl.textContent = (totalGainLoss >= 0 ? '+' : '') + '$' + this.formatNumber(totalGainLoss);
        gainLossEl.className = 'stat-value ' + (totalGainLoss >= 0 ? 'positive' : 'negative');
        
        const returnEl = document.getElementById('totalReturn');
        returnEl.textContent = (totalReturn >= 0 ? '+' : '') + this.formatNumber(totalReturn) + '%';
        returnEl.className = 'stat-value ' + (totalReturn >= 0 ? 'positive' : 'negative');

        // Performance section
        document.getElementById('totalInvested').textContent = '$' + this.formatNumber(totalCostBasis);
        document.getElementById('currentValue').textContent = '$' + this.formatNumber(totalMarketValue);
        document.getElementById('totalHoldings').textContent = this.portfolio.length;

        // Best and worst performers
        const sorted = [...this.portfolio].sort((a, b) => b.returnPercent - a.returnPercent);
        const best = sorted[0];
        const worst = sorted[sorted.length - 1];
        
        document.getElementById('bestPerformer').textContent = 
            `${best.symbol} (+${this.formatNumber(best.returnPercent)}%)`;
        document.getElementById('worstPerformer').textContent = 
            `${worst.symbol} (${this.formatNumber(worst.returnPercent)}%)`;

        // Diversification
        const uniqueTypes = new Set(this.portfolio.map(inv => inv.type));
        document.getElementById('diversification').textContent = `${uniqueTypes.size} type${uniqueTypes.size !== 1 ? 's' : ''}`;
    }

    formatNumber(num, decimals = 2) {
        return parseFloat(num).toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    exportData() {
        const dataStr = JSON.stringify(this.portfolio, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `portfolio-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
        this.showNotification('Portfolio exported successfully!', 'success');
    }

    importData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const imported = JSON.parse(e.target.result);
                if (Array.isArray(imported)) {
                    if (confirm('This will replace your current portfolio. Continue?')) {
                        this.portfolio = imported;
                        this.savePortfolio();
                        this.renderPortfolio();
                        this.updateAllStats();
                        this.showNotification('Portfolio imported successfully!', 'success');
                    }
                } else {
                    this.showNotification('Invalid file format', 'error');
                }
            } catch (error) {
                this.showNotification('Error importing file', 'error');
            }
        };
        reader.readAsText(file);
        event.target.value = '';
    }

    clearAll() {
        if (confirm('Are you sure you want to clear all investments? This cannot be undone.')) {
            this.portfolio = [];
            this.savePortfolio();
            this.renderPortfolio();
            this.updateAllStats();
            this.showNotification('Portfolio cleared', 'info');
        }
    }

    refreshDashboard() {
        this.renderPortfolio();
        this.updateAllStats();
        this.showNotification('Dashboard refreshed', 'success');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add to body
        document.body.appendChild(notification);
        
        // Trigger animation
        setTimeout(() => notification.classList.add('show'), 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize dashboard when DOM is loaded
let dashboard;
document.addEventListener('DOMContentLoaded', () => {
    dashboard = new PortfolioDashboard();
});
