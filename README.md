# MultiplierSim - Çarpım Tablosu Simülatörü

An interactive multiplication table simulator built with React, Vite, and Tailwind CSS.

## Features

- **Interactive 10x10 Grid**: Visual multiplication table that responds to slider inputs
- **Dual Range Sliders**: Separate sliders for X (horizontal) and Y (vertical) multipliers
- **Real-time Calculation**: Displays the result of the multiplication operation
- **Visual Highlighting**: Active grid cells are highlighted in yellow to show the multiplication area
- **Responsive Design**: Works seamlessly on mobile and desktop devices
- **Turkish Interface**: Complete Turkish language labels and instructions

## Technologies

- **React 19.2.4**: UI library
- **Vite 8.0.4**: Build tool and dev server
- **Tailwind CSS 3.x**: Utility-first CSS framework
- **PostCSS**: CSS processing with Autoprefixer

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173/` (or the next available port if 5173 is in use).

### Build

Create a production build:

```bash
npm run build
```

### Preview

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## How It Works

The multiplication table simulator visualizes the concept of multiplication through an interactive grid:

1. Move the **X slider** (blue) to select the horizontal multiplier
2. Move the **Y slider** (red) to select the vertical multiplier
3. The grid highlights all cells in the selected range (yellow)
4. The result display shows the multiplication equation and answer
5. Count the highlighted cells to verify the result

This pedagogical approach helps students understand that multiplication represents area in a grid.

## Project Structure

```
src/
├── App.jsx          # Main application component with MultiplierSim logic
├── App.css          # Component styles
├── index.css        # Global styles with Tailwind directives
├── main.jsx         # Application entry point
└── assets/          # Static assets

public/              # Public assets
.github/
└── copilot-instructions.md  # Setup and project documentation
tailwind.config.js   # Tailwind CSS configuration
postcss.config.js    # PostCSS configuration
vite.config.js       # Vite configuration
```

## Customization

### Colors

The color scheme can be customized by modifying the Tailwind classes in `src/App.jsx`:

- Blue theme: Modify `bg-blue-*` and `accent-blue-*` classes
- Red theme: Modify `bg-red-*` and `accent-red-*` classes
- Yellow highlight: Modify `bg-yellow-*` classes

### Grid Size

To change the grid size from 10x10, modify the grid creation in `src/App.jsx`:

```javascript
const grid = Array.from({ length: 10 }, (_, i) => i + 1);
```

Change `10` to your desired grid size.

### Slider Range

Adjust the slider max value in the range inputs:

```javascript
<input type="range" min="0" max="10" ... />
```

## Browser Support

Supports all modern browsers:

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

This project is provided as-is for educational purposes.
