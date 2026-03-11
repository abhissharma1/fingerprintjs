type AssetClass = 'Stocks' | 'ETFs' | 'Bonds' | 'Cash'

type Holding = {
  symbol: string
  name: string
  quantity: number
  avgCost: number
  currentPrice: number
  sector: string
  assetClass: AssetClass
}

type HoldingMetrics = Holding & {
  marketValue: number
  costBasis: number
  gainLoss: number
  gainLossPct: number
  weight: number
}

type AllocationRow = {
  label: string
  value: number
  weight: number
}

type PortfolioTotals = {
  marketValue: number
  costBasis: number
  gainLoss: number
  gainLossPct: number
  monthlyIncomeEstimate: number
  diversificationScore: number
}

const portfolio: Holding[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    quantity: 22,
    avgCost: 156.45,
    currentPrice: 193.12,
    sector: 'Technology',
    assetClass: 'Stocks',
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    quantity: 14,
    avgCost: 338.2,
    currentPrice: 412.54,
    sector: 'Technology',
    assetClass: 'Stocks',
  },
  {
    symbol: 'VOO',
    name: 'Vanguard S&P 500 ETF',
    quantity: 18,
    avgCost: 398.7,
    currentPrice: 451.18,
    sector: 'Broad Market',
    assetClass: 'ETFs',
  },
  {
    symbol: 'BND',
    name: 'Vanguard Total Bond Market ETF',
    quantity: 34,
    avgCost: 73.9,
    currentPrice: 72.66,
    sector: 'Fixed Income',
    assetClass: 'Bonds',
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    quantity: 9,
    avgCost: 711.4,
    currentPrice: 874.21,
    sector: 'Semiconductors',
    assetClass: 'Stocks',
  },
  {
    symbol: 'JPM',
    name: 'JPMorgan Chase & Co.',
    quantity: 15,
    avgCost: 158.15,
    currentPrice: 186.34,
    sector: 'Financials',
    assetClass: 'Stocks',
  },
  {
    symbol: 'USD',
    name: 'Cash Reserve',
    quantity: 1,
    avgCost: 6000,
    currentPrice: 6000,
    sector: 'Cash',
    assetClass: 'Cash',
  },
]

const targetAllocation: Record<AssetClass, number> = {
  Stocks: 0.5,
  ETFs: 0.3,
  Bonds: 0.15,
  Cash: 0.05,
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})

const percent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function calculateHoldingMetrics(holdings: Holding[]): HoldingMetrics[] {
  const totalValue = holdings.reduce((sum, holding) => sum + holding.quantity * holding.currentPrice, 0)

  return holdings.map((holding) => {
    const marketValue = holding.quantity * holding.currentPrice
    const costBasis = holding.quantity * holding.avgCost
    const gainLoss = marketValue - costBasis
    const gainLossPct = costBasis > 0 ? gainLoss / costBasis : 0
    const weight = totalValue > 0 ? marketValue / totalValue : 0

    return {
      ...holding,
      marketValue,
      costBasis,
      gainLoss,
      gainLossPct,
      weight,
    }
  })
}

function calculatePortfolioTotals(metrics: HoldingMetrics[]): PortfolioTotals {
  const marketValue = metrics.reduce((sum, row) => sum + row.marketValue, 0)
  const costBasis = metrics.reduce((sum, row) => sum + row.costBasis, 0)
  const gainLoss = marketValue - costBasis
  const gainLossPct = costBasis > 0 ? gainLoss / costBasis : 0

  const weightedDividendYield =
    metrics.reduce((sum, row) => {
      if (row.assetClass === 'Cash') {
        return sum + row.weight * 0.043
      }
      if (row.assetClass === 'Bonds') {
        return sum + row.weight * 0.035
      }
      if (row.assetClass === 'ETFs') {
        return sum + row.weight * 0.017
      }
      return sum + row.weight * 0.012
    }, 0) || 0

  const monthlyIncomeEstimate = (marketValue * weightedDividendYield) / 12
  const concentrationPenalty = Math.max(...metrics.map((row) => row.weight), 0)
  const diversificationScore = Math.max(0, Math.min(100, Math.round((1 - concentrationPenalty) * 100)))

  return {
    marketValue,
    costBasis,
    gainLoss,
    gainLossPct,
    monthlyIncomeEstimate,
    diversificationScore,
  }
}

function groupByAssetClass(metrics: HoldingMetrics[]): AllocationRow[] {
  const totalValue = metrics.reduce((sum, row) => sum + row.marketValue, 0)
  const grouped = new Map<string, number>()

  for (const row of metrics) {
    grouped.set(row.assetClass, (grouped.get(row.assetClass) || 0) + row.marketValue)
  }

  return Array.from(grouped.entries())
    .map(([label, value]) => ({
      label,
      value,
      weight: totalValue > 0 ? value / totalValue : 0,
    }))
    .sort((a, b) => b.value - a.value)
}

function getTopMovers(metrics: HoldingMetrics[], count = 4): HoldingMetrics[] {
  return [...metrics].sort((a, b) => b.gainLossPct - a.gainLossPct).slice(0, count)
}

function getRebalanceHints(allocation: AllocationRow[]): string[] {
  const hints: string[] = []

  for (const row of allocation) {
    const target = targetAllocation[row.label as AssetClass] ?? 0
    const delta = row.weight - target

    if (Math.abs(delta) < 0.03) {
      continue
    }

    if (delta > 0) {
      hints.push(`Trim ${row.label} by ${percent.format(delta)} to approach target ${percent.format(target)}.`)
    } else {
      hints.push(`Increase ${row.label} by ${percent.format(Math.abs(delta))} to approach target ${percent.format(target)}.`)
    }
  }

  if (hints.length === 0) {
    hints.push('Portfolio allocation is close to target mix. Continue periodic contributions.')
  }

  return hints
}

function classForSignedValue(value: number): 'positive' | 'negative' {
  return value >= 0 ? 'positive' : 'negative'
}

function renderKpis(totals: PortfolioTotals, metrics: HoldingMetrics[]) {
  const kpiGrid = document.getElementById('kpiGrid')
  if (!kpiGrid) {
    return
  }

  const best = [...metrics].sort((a, b) => b.gainLossPct - a.gainLossPct)[0]

  kpiGrid.innerHTML = [
    {
      label: 'Portfolio Value',
      value: currency.format(totals.marketValue),
      meta: `Cost Basis: ${currency.format(totals.costBasis)}`,
    },
    {
      label: 'Unrealized P/L',
      value: `${currency.format(totals.gainLoss)} (${percent.format(totals.gainLossPct)})`,
      meta: 'Overall performance',
      className: classForSignedValue(totals.gainLoss),
    },
    {
      label: 'Estimated Monthly Income',
      value: currency.format(totals.monthlyIncomeEstimate),
      meta: 'Dividends + coupon approximation',
    },
    {
      label: 'Diversification Score',
      value: `${totals.diversificationScore}/100`,
      meta: best ? `Top mover: ${best.symbol} ${percent.format(best.gainLossPct)}` : 'No holdings',
    },
  ]
    .map(
      (kpi) => `
      <article class="card">
        <div class="kpi-label">${kpi.label}</div>
        <p class="kpi-value ${kpi.className || ''}">${kpi.value}</p>
        <div class="muted">${kpi.meta}</div>
      </article>
    `,
    )
    .join('')
}

function renderHoldingsTable(metrics: HoldingMetrics[]) {
  const holder = document.getElementById('holdingsTable')
  if (!holder) {
    return
  }

  const rows = metrics
    .sort((a, b) => b.marketValue - a.marketValue)
    .map(
      (row) => `
      <tr>
        <td>${row.symbol}</td>
        <td>${row.name}</td>
        <td>${row.assetClass}</td>
        <td>${currency.format(row.marketValue)}</td>
        <td>${currency.format(row.costBasis)}</td>
        <td class="${classForSignedValue(row.gainLoss)}">${currency.format(row.gainLoss)}</td>
        <td class="${classForSignedValue(row.gainLossPct)}">${percent.format(row.gainLossPct)}</td>
        <td>${percent.format(row.weight)}</td>
      </tr>
    `,
    )
    .join('')

  holder.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Symbol</th>
          <th>Name</th>
          <th>Class</th>
          <th>Market Value</th>
          <th>Cost Basis</th>
          <th>Unrealized P/L</th>
          <th>P/L %</th>
          <th>Weight</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `
}

function renderAllocationBars(allocation: AllocationRow[]) {
  const panel = document.getElementById('allocationBars')
  if (!panel) {
    return
  }

  panel.innerHTML = allocation
    .map(
      (row) => `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${row.label}</span>
          <span>${percent.format(row.weight)} · ${currency.format(row.value)}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${Math.max(0, Math.min(100, row.weight * 100)).toFixed(2)}%"></div>
        </div>
      </div>
    `,
    )
    .join('')
}

function renderTopMovers(movers: HoldingMetrics[]) {
  const holder = document.getElementById('topMovers')
  if (!holder) {
    return
  }

  holder.innerHTML = movers
    .map(
      (row) => `
      <li class="list-item">
        <div>
          <strong>${row.symbol}</strong>
          <div>${row.name}</div>
        </div>
        <div class="${classForSignedValue(row.gainLossPct)}">${percent.format(row.gainLossPct)}</div>
      </li>
    `,
    )
    .join('')
}

function renderRebalanceHints(hints: string[]) {
  const holder = document.getElementById('rebalanceHints')
  if (!holder) {
    return
  }

  holder.innerHTML = hints
    .map(
      (hint) => `
      <li class="list-item">
        <span>${hint}</span>
      </li>
    `,
    )
    .join('')
}

function renderLastUpdated() {
  const updated = document.getElementById('lastUpdated')
  if (!updated) {
    return
  }

  updated.textContent = `Last updated ${new Date().toLocaleString()}`
}

function bootDashboard() {
  try {
    const metrics = calculateHoldingMetrics(portfolio)
    const totals = calculatePortfolioTotals(metrics)
    const allocation = groupByAssetClass(metrics)

    renderLastUpdated()
    renderKpis(totals, metrics)
    renderHoldingsTable(metrics)
    renderAllocationBars(allocation)
    renderTopMovers(getTopMovers(metrics))
    renderRebalanceHints(getRebalanceHints(allocation))
  } catch (error) {
    const body = document.body
    if (body) {
      body.innerHTML = '<main style="padding:20px;color:#ff7f8e;font-family:sans-serif;">Dashboard failed to load.</main>'
    }
    console.error('Portfolio dashboard error:', error)
  }
}

bootDashboard()
