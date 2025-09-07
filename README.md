# Mortgage Calculator Website

A modern, responsive mortgage calculator built with HTML, CSS, and JavaScript. This static website allows users to calculate mortgage repayments with both Principal & Interest and Interest-Only payment options.

## Features

- **Real-time Calculations**: Instant updates as you type
- **Multiple Payment Types**: Support for Principal & Interest and Interest-Only mortgages
- **Interactive Charts**: Visual representation of principal vs interest breakdown
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark Mode**: Toggle between light and dark themes
- **Modern UI**: Clean, professional design using Tailwind CSS
- **Form Validation**: Input validation with helpful error messages
- **Sample Data**: Quick load button for testing with sample values

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Custom styles with Tailwind CSS framework
- **JavaScript (ES6+)**: Interactive functionality and calculations
- **Chart.js**: Data visualization library
- **Inter Font**: Modern typography from Google Fonts

## File Structure

```
Mortgage Calculator/
├── index.html          # Main HTML file
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
├── README.md           # Project documentation
└── Mortgage Calculator.html  # Original file (reference)
```

## How to Use

1. **Open the Website**: Simply open `index.html` in any modern web browser
2. **Enter Loan Details**:
   - Loan Amount (in dollars)
   - Interest Rate (percentage)
   - Loan Term (in years)
3. **Choose Payment Type**:
   - Principal & Interest: Standard mortgage payments
   - Interest Only: Interest-only payments for a specified period
4. **View Results**: See your monthly payment, total costs, and visual breakdown

## Features in Detail

### Calculation Methods

**Principal & Interest (P&I)**
- Standard amortization formula
- Equal monthly payments throughout the loan term
- Principal and interest portions change over time

**Interest Only (IO)**
- Interest-only payments for a specified period
- Followed by standard P&I payments for the remainder
- Useful for investment properties or temporary financial situations

### Visual Elements

- **Doughnut Chart**: Shows the proportion of principal vs interest
- **Animated Results**: Smooth transitions when displaying calculations
- **Responsive Layout**: Adapts to different screen sizes
- **Interactive Form**: Real-time validation and updates

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with ES6+ support

## Local Development

To run this website locally:

1. Download all files to a folder
2. Open `index.html` in your web browser
3. No server setup required - it's a static website!

## Customization

### Styling
- Modify `styles.css` to change colors, fonts, and animations
- The website uses Tailwind CSS classes for layout and basic styling

### Functionality
- Edit `script.js` to modify calculations or add new features
- Chart.js configuration can be adjusted in the `updateChart()` function

### Content
- Update `index.html` to change text, labels, or structure

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to fork this project and submit pull requests for improvements!

---

**Note**: This calculator provides estimates for educational purposes. For actual mortgage decisions, please consult with a qualified financial advisor or mortgage professional.
