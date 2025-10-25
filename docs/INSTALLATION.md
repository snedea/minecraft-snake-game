# Installation Guide

## Prerequisites

- Node.js 18.0.0 or higher
- npm (comes with Node.js)
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Step-by-Step Installation

### 1. Clone the Repository

```bash
git clone https://github.com/snedea/minecraft-snake-game.git
cd minecraft-snake-game
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- Vite (dev server and build tool)
- TypeScript (type checking)
- Vitest (testing framework)
- Playwright (E2E testing)
- All other dependencies

### 3. Start Development Server

```bash
npm run dev
```

The game will automatically open in your browser at http://localhost:5173

### 4. Verify Installation

Check that:
- Development server starts without errors
- Browser opens automatically
- Game loads and displays canvas
- No console errors

## Troubleshooting

### Port 5173 Already in Use

If port 5173 is already in use, Vite will automatically use the next available port. Check the console output for the correct URL.

### CORS Errors

**Problem**: Game shows CORS errors in console.

**Solution**: Never open `index.html` directly. Always use `npm run dev` to serve via HTTP.

### Module Not Found Errors

**Problem**: Import errors or "cannot find module" errors.

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Browser Compatibility

This game requires:
- ES2020+ JavaScript support
- Canvas API support
- Web Audio API support (optional, for sounds)

Supported browsers:
- Chrome 88+
- Firefox 78+
- Safari 14+
- Edge 88+

## Production Build

To build for production:

```bash
npm run build
```

Output will be in the `dist/` directory. You can preview the production build:

```bash
npm run preview
```

## Testing Installation

Run the test suite to verify everything is working:

```bash
# Run all tests
npm run test

# Or individually
npm run test:unit
npm run test:integration
npm run test:e2e
```

All tests should pass. If any fail, check the error messages and ensure all dependencies are installed correctly.
