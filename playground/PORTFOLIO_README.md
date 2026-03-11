# Investment Portfolio Dashboard

A comprehensive web-based investment portfolio management dashboard built with vanilla HTML, CSS, and JavaScript.

## Features

### 1. Portfolio Summary Cards
- **Total Value**: Current market value of all holdings
- **Total Invested**: Total amount of capital invested
- **Total Gain/Loss**: Overall profit or loss with percentage
- **Number of Holdings**: Total number of assets in the portfolio

### 2. Asset Allocation Visualization
- Interactive pie chart showing portfolio distribution by category
- Color-coded categories (Technology, Financial, Healthcare, etc.)
- Percentage breakdown in the legend

### 3. Performance Metrics
- **Best Performer**: Top-performing asset with percentage gain
- **Worst Performer**: Lowest-performing asset with percentage loss
- **Average Return**: Overall portfolio return percentage

### 4. Holdings Table
Detailed view of all portfolio holdings with:
- Asset symbol and company name
- Quantity owned
- Current market price
- Total value
- Cost basis (original purchase price)
- Gain/Loss (both dollar amount and percentage)
- Color-coded positive (green) and negative (red) changes

### 5. Interactive Features
- **Refresh Data**: Simulates market price changes to update portfolio values
- **Export to CSV**: Downloads portfolio data as a CSV file for external analysis

## File Structure

```
playground/
├── portfolio.html      # Main HTML structure and styling
├── portfolio.js        # JavaScript logic and data model
└── PORTFOLIO_README.md # This documentation file
```

## How to Use

### Opening the Dashboard

1. Navigate to the `playground` directory
2. Open `portfolio.html` in a web browser:
   ```bash
   # Option 1: Direct file opening
   open playground/portfolio.html

   # Option 2: Using a local server (recommended)
   cd playground
   python -m http.server 8000
   # Then visit http://localhost:8000/portfolio.html
   ```

### Customizing Portfolio Data

Edit the `portfolioData` object in `portfolio.js`:

```javascript
const portfolioData = {
  holdings: [
    {
      symbol: 'AAPL',           // Stock ticker symbol
      name: 'Apple Inc.',       // Company name
      quantity: 50,             // Number of shares owned
      currentPrice: 178.25,     // Current market price
      costBasis: 150.00,        // Original purchase price
      category: 'Technology'    // Asset category
    },
    // Add more holdings...
  ]
};
```

### Adding New Holdings

To add a new investment to your portfolio:

```javascript
{
  symbol: 'SYMBOL',
  name: 'Company Name',
  quantity: 100,
  currentPrice: 50.00,
  costBasis: 45.00,
  category: 'Category'
}
```

### Supported Categories

The dashboard comes with pre-defined color schemes for:
- Technology (Purple)
- Financial (Orange)
- Healthcare (Green)
- Automotive (Dark Orange)
- Retail (Purple Violet)
- Entertainment (Red)

You can add new categories by updating the `colors` object in the `drawPieChart()` function.

## Features Explanation

### Automatic Calculations

The dashboard automatically calculates:
- Current market value: `quantity × currentPrice`
- Total cost: `quantity × costBasis`
- Gain/Loss: `currentValue - totalCost`
- Return percentage: `(gainLoss / totalCost) × 100`
- Category allocation percentages

### Color Coding

- **Green**: Positive returns or gains
- **Red**: Negative returns or losses

### Responsive Design

The dashboard is fully responsive and adapts to different screen sizes:
- Desktop: Two-column layout
- Tablet: Adaptive grid
- Mobile: Single-column stacked layout

## Technical Details

### Technologies Used
- **HTML5**: Structure and semantic markup
- **CSS3**: Styling with flexbox and grid layouts
- **JavaScript (ES6+)**: Dynamic data handling and visualization
- **Canvas API**: Pie chart rendering

### Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

### No Dependencies
This dashboard is built entirely with vanilla JavaScript and requires no external libraries or frameworks.

## Advanced Usage

### Integrating Live Data

To connect the dashboard to real-time market data, modify the `portfolioData.holdings` to fetch from an API:

```javascript
async function fetchLiveData() {
  const response = await fetch('YOUR_API_ENDPOINT');
  const data = await response.json();
  portfolioData.holdings = data.holdings;
  initializeDashboard();
}
```

### Customizing the Refresh Function

The `refreshData()` function currently simulates price changes. Replace it with actual API calls:

```javascript
async function refreshData() {
  await fetchLiveData();
  initializeDashboard();
  alert('Portfolio data refreshed!');
}
```

### Adding New Metrics

To add custom metrics, modify the `calculatePortfolioMetrics()` function:

```javascript
function calculatePortfolioMetrics() {
  // Existing calculations...

  // Add your custom metric
  const customMetric = yourCalculation();

  return {
    // Existing metrics...
    customMetric
  };
}
```

## Sample Data

The dashboard comes pre-loaded with sample data for 10 holdings across different sectors:
- AAPL (Apple)
- MSFT (Microsoft)
- GOOGL (Alphabet)
- TSLA (Tesla)
- JPM (JPMorgan Chase)
- JNJ (Johnson & Johnson)
- V (Visa)
- WMT (Walmart)
- DIS (Disney)
- NVDA (NVIDIA)

## Troubleshooting

### Chart Not Displaying
- Ensure the canvas element has proper dimensions
- Check browser console for JavaScript errors

### Data Not Updating
- Verify `portfolioData` is properly formatted
- Check that `initializeDashboard()` is called after data changes

### Export Not Working
- Ensure browser allows file downloads
- Check that the CSV export function has proper permissions

## Future Enhancements

Potential improvements for this dashboard:
- Real-time API integration (Alpha Vantage, Yahoo Finance, etc.)
- Historical performance charts
- Transaction history tracking
- Tax lot management
- Dividend tracking
- Multi-currency support
- Dark mode toggle
- User authentication and data persistence
- Mobile app version

## License

This dashboard is part of the FingerprintJS playground and follows the same MIT license as the parent project.
