# Investment Portfolio Dashboard

A modern, feature-rich dashboard to help manage and track your investment portfolio.

## Features

- **Portfolio Overview**: View total portfolio value, cost basis, gains/losses, and returns
- **Holdings Management**: Add, edit, and delete investments with detailed tracking
- **Performance Analytics**: Visual charts showing portfolio allocation by category and top holdings
- **Real-time Calculations**: Automatic calculation of gains, losses, and returns for each holding
- **Local Storage**: All data is persisted locally in your browser

## Getting Started

### Installation

```bash
cd dashboard
npm install
```

### Development

```bash
npm run dev
```

The dashboard will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Usage

1. **Add Investments**: Click the "+ Add Investment" button to add a new investment
2. **Edit Investments**: Click the "Edit" button on any holding to modify its details
3. **Update Prices**: Edit the current price of any investment to see updated gains/losses
4. **View Analytics**: Check the charts section to see portfolio allocation and top holdings
5. **Track Performance**: Monitor your total portfolio value and returns in the stats cards

## Investment Fields

- **Symbol**: Stock ticker or identifier (e.g., AAPL, TSLA)
- **Name**: Full name of the investment
- **Category**: Stock, Bond, ETF, Crypto, or Other
- **Shares**: Number of shares owned
- **Purchase Price**: Price per share when purchased
- **Current Price**: Current market price per share
- **Purchase Date**: Date when the investment was purchased

## Technology Stack

- React 18
- TypeScript
- Vite
- Recharts (for data visualization)
- CSS3 (modern styling with CSS variables)

## Data Storage

All investment data is stored locally in your browser's localStorage. No data is sent to any external servers.
