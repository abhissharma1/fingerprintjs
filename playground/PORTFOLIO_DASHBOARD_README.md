# Investment Portfolio Dashboard

A comprehensive, standalone web application for managing and tracking investment portfolios.

## Features

### 📊 Core Functionality
- **Add Investments**: Track stocks, ETFs, crypto, bonds, real estate, and other assets
- **Real-time Updates**: Update current prices and see instant calculations
- **Portfolio Analytics**: View total value, gains/losses, and returns
- **Visual Allocation**: See portfolio distribution by asset type with color-coded charts
- **Performance Tracking**: Identify best and worst performing investments

### 💼 Investment Management
- Track multiple investment types:
  - Stocks
  - ETFs (Exchange-Traded Funds)
  - Cryptocurrency
  - Bonds
  - Real Estate
  - Other assets
- Record essential data:
  - Symbol/Name
  - Number of shares/units
  - Purchase price
  - Current price
  - Purchase date
  - Automatic cost basis calculation
  - Automatic market value calculation
  - Automatic gain/loss tracking

### 🔍 Data Organization
- **Search**: Find specific investments quickly
- **Filter**: Filter by asset type
- **Sort**: Automatically sorted tables
- **Responsive Design**: Works on desktop, tablet, and mobile

### 📈 Analytics Dashboard
- **Total Portfolio Value**: Current market value of all holdings
- **Total Gain/Loss**: Overall profit or loss in dollars
- **Total Return**: Percentage return on investment
- **Total Invested**: Original cost basis
- **Best Performer**: Highest returning investment
- **Worst Performer**: Lowest returning investment
- **Diversification**: Number of asset types

### ⚡ Quick Actions
- **Export Data**: Download portfolio as JSON file
- **Import Data**: Load previously exported portfolio
- **Clear All**: Remove all investments
- **Refresh**: Reload and recalculate all data

## How to Use

### Opening the Dashboard
1. Open `portfolio-dashboard.html` in any modern web browser
2. No internet connection required - works completely offline
3. All data stored locally in browser's localStorage

### Adding an Investment
1. Fill in the form fields:
   - **Symbol/Name**: Ticker symbol or asset name (e.g., AAPL, Bitcoin)
   - **Type**: Select from dropdown (Stock, ETF, Crypto, Bond, Real Estate, Other)
   - **Shares/Units**: Number of shares or units owned
   - **Buy Price**: Price paid per share/unit
   - **Current Price**: Current market price per share/unit
   - **Purchase Date**: (Optional) Date of purchase
2. Click "Add to Portfolio" button
3. Investment appears in the holdings table

### Updating Prices
- Click on any current price in the holdings table
- Enter new price
- Press Enter or click outside the field
- All calculations update automatically

### Managing Holdings
- **Delete**: Click the 🗑️ button to remove an investment
- **Search**: Type in search box to filter by symbol
- **Filter**: Use dropdown to show only specific asset types

### Exporting/Importing Data
- **Export**: Click "Export Data" to save portfolio as JSON file
- **Import**: Click "Import Data" and select a previously exported JSON file
- Useful for backups and transferring between devices

## Technical Details

### Files
- `portfolio-dashboard.html` - Main HTML structure
- `portfolio-dashboard.css` - Styling and responsive design
- `portfolio-dashboard.js` - Application logic and data management

### Data Storage
- Uses browser's localStorage API
- Data persists between sessions
- No server required
- Privacy-focused (all data stays on your device)

### Browser Compatibility
Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

### Calculations
- **Cost Basis** = Shares × Buy Price
- **Market Value** = Shares × Current Price
- **Gain/Loss** = Market Value - Cost Basis
- **Return %** = (Gain/Loss ÷ Cost Basis) × 100

## Features in Detail

### Portfolio Allocation Chart
- Visual representation of portfolio distribution
- Color-coded by asset type
- Shows dollar amount and percentage for each type
- Automatically updates when investments are added/removed

### Performance Summary
- Real-time calculations
- Color-coded gains (green) and losses (red)
- Tracks diversification across asset types
- Identifies top and bottom performers

### Responsive Design
- Desktop: Full multi-column layout
- Tablet: Adaptive grid layout
- Mobile: Single column, touch-friendly
- Print-friendly for reports

### Data Management
- Automatic save on every change
- No manual save required
- Data survives browser restarts
- Export for backup purposes

## Sample Data

You can test the dashboard with sample investments:

| Symbol | Type | Shares | Buy Price | Current Price |
|--------|------|--------|-----------|---------------|
| AAPL | Stock | 10 | 150.00 | 180.00 |
| BTC | Crypto | 0.5 | 40000.00 | 45000.00 |
| VXUS | ETF | 25 | 60.00 | 65.00 |
| GOVT | Bond | 50 | 25.00 | 24.50 |

## Privacy & Security

- **No server communication**: All data stays on your device
- **No analytics**: No tracking or data collection
- **No account required**: No registration or login
- **Local storage only**: Uses browser's localStorage API
- **Offline capable**: Works without internet connection

## Customization

The dashboard can be easily customized:
- Edit CSS variables in `portfolio-dashboard.css` for colors
- Modify asset types in the HTML dropdown
- Adjust calculations in `portfolio-dashboard.js`
- Add custom fields or features as needed

## Limitations

- Data stored locally per browser (not synced across devices)
- Manual price updates (no automatic price feeds)
- No historical price tracking
- No dividend tracking
- Basic tax reporting (export raw data only)

## Tips

1. **Regular Backups**: Export your data weekly
2. **Price Updates**: Update prices regularly for accurate tracking
3. **Diversification**: Use multiple asset types to spread risk
4. **Long-term View**: Focus on overall portfolio performance
5. **Mobile Use**: Access on phone for quick price updates

## Troubleshooting

**Data not saving?**
- Check browser allows localStorage
- Try different browser
- Clear browser cache and reload

**Calculations incorrect?**
- Verify all prices entered correctly
- Check decimal places
- Refresh the page

**Export not working?**
- Check browser allows downloads
- Try different browser
- Ensure popup blocker is disabled

## Future Enhancements

Potential features for future versions:
- Automatic price updates via API
- Historical performance charts
- Dividend tracking
- Tax loss harvesting reports
- Multiple portfolio support
- Cloud sync option
- Currency conversion
- Transaction history

## License

This dashboard is provided as-is for personal use. Feel free to modify and enhance as needed.

## Support

This is a standalone tool with no official support. However, the code is well-commented for easy modification and extension.

---

**Version**: 1.0.0  
**Last Updated**: March 2026  
**Created**: Investment Portfolio Dashboard
