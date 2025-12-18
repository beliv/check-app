# Check, please! - Bill Splitter App

A clean and intuitive bill-splitting calculator web application built with React and Tailwind CSS.

## Features

- **Simple Interface**: Clean, minimalist design for easy bill splitting
- **Real-time Calculation**: Automatically calculates total as you enter individual amounts
- **Progress Tracking**: Visual progress bar showing how much of the check has been allocated
- **Budget Awareness**: Color-coded alerts when over budget or when split is complete
- **Multiple People**: Add as many people as needed to split the bill
- **Clear Functionality**: Reset all inputs with a confirmation dialog
- **Mobile Responsive**: Works seamlessly on all device sizes
- **Accessible**: Built with accessibility in mind using proper ARIA labels

## Demo

The app displays:
- Total check amount input
- Running total of all individual amounts
- Progress bar (green when on track, red when over budget)
- Remaining amount or over-budget notification
- Individual person entries with name and amount fields
- Clear button to reset everything

## Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/check-app.git
cd check-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Usage

1. Enter the total check amount in the "Check" field
2. Add individual amounts for each person
3. Watch the progress bar fill up as you allocate the bill
4. The app will alert you when you've exceeded the check amount or when the split is complete
5. Use the "Clear" button to reset and start over

## Technologies Used

- **React** - JavaScript library for building user interfaces
- **Tailwind CSS** - Utility-first CSS framework for styling
- **React Hooks** - useState and useEffect for state management

## Project Structure

```
check-app/
├── public/
├── src/
│   ├── App.js
│   ├── BillSplitter.js      # Main bill splitter component
│   ├── ConfirmDialog.js     # Confirmation dialog component
│   ├── index.css            # Tailwind CSS imports
│   └── index.js
├── package.json
└── README.md
```

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner in interactive watch mode

## Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Author

Built with care for splitting bills fairly and easily.
