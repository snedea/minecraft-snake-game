# 🐍 Minecraft Snake Game

A classic Snake game with Minecraft-themed blocky graphics, built with TypeScript and HTML5 Canvas.

![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Vite](https://img.shields.io/badge/Vite-5.0-purple)
![Tests](https://img.shields.io/badge/Tests-Passing-brightgreen)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎮 Play Now

**Important**: This game must be served via HTTP. Run `npm run dev` to start the development server.

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser and start playing!

## ✨ Features

- 🟩 **Minecraft-Themed Graphics**: Blocky pixel art style with grass blocks and Minecraft-inspired items
- 🎮 **Classic Snake Gameplay**: Grow your snake by eating food, avoid walls and yourself
- ⚡ **Smooth 60 FPS**: RequestAnimationFrame game loop for buttery-smooth gameplay
- ⌨️ **Dual Control Schemes**: Arrow keys or WASD for movement
- 🎯 **Score Tracking**: Persistent high score saved to localStorage
- 🔊 **Sound Effects**: Retro beeps and boops (Web Audio API)
- ⏸️ **Pause/Resume**: Press P or ESC to pause
- 🔇 **Mute Toggle**: Press M to mute/unmute audio
- 📱 **Responsive Canvas**: Scales with window size

## 🎲 How to Play

1. **Start**: Press `SPACE` or `ENTER` to start the game
2. **Move**: Use `Arrow Keys` or `WASD` to change direction
3. **Eat Food**: Guide your snake to collect food items
4. **Grow**: Snake grows longer and faster with each food eaten
5. **Avoid**: Don't hit walls or your own body!
6. **Score**: Different food types have different point values:
   - 🍎 Apple: 10 points
   - 🥇 Gold: 20 points
   - 💚 Emerald: 30 points
   - 💎 Diamond: 50 points

## 🎹 Controls

| Key | Action |
|-----|--------|
| `SPACE` / `ENTER` | Start / Restart Game |
| `Arrow Keys` / `WASD` | Move Snake |
| `P` / `ESC` | Pause / Resume |
| `M` | Mute / Unmute |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/snedea/minecraft-snake-game.git
cd minecraft-snake-game

# Install dependencies
npm install

# Start development server
npm run dev
```

The game will automatically open in your browser at http://localhost:5173

## 🛠️ Development

### Project Structure

```
minecraft-snake-game/
├── src/
│   ├── main.ts              # Entry point
│   ├── Game.ts              # Main game controller
│   ├── types.ts             # TypeScript type definitions
│   ├── core/                # Core game systems
│   │   ├── GameLoop.ts      # Game loop (requestAnimationFrame)
│   │   ├── StateMachine.ts  # State management
│   │   └── Grid.ts          # Coordinate system
│   ├── entities/            # Game entities
│   │   ├── Snake.ts         # Snake logic
│   │   └── Food.ts          # Food items
│   ├── systems/             # Game systems
│   │   ├── InputSystem.ts   # Keyboard input
│   │   ├── CollisionSystem.ts # Collision detection
│   │   └── AudioSystem.ts   # Sound effects
│   ├── rendering/           # Rendering system
│   │   ├── SpriteRenderer.ts
│   │   ├── UIRenderer.ts
│   │   └── sprites/         # Programmatic sprite generation
│   └── utils/               # Utilities
├── tests/
│   ├── unit/                # Unit tests
│   ├── integration/         # Integration tests
│   └── e2e/                 # End-to-end tests (Playwright)
└── docs/                    # Documentation
```

### Available Scripts

```bash
# Development
npm run dev          # Start dev server with hot reload
npm run build        # Build for production
npm run preview      # Preview production build

# Testing
npm run test         # Run all tests
npm run test:unit    # Run unit tests
npm run test:integration # Run integration tests
npm run test:e2e     # Run E2E tests (requires Chromium)
npm run test:watch   # Watch mode for tests

# Code Quality
npm run lint         # TypeScript type checking
```

## 🧪 Testing

This project has comprehensive test coverage:

- **Unit Tests**: Test individual components (Snake, Grid, Input, Collision)
- **Integration Tests**: Test system coordination (GameLoop, StateMachine)
- **E2E Tests**: Test in real browser with Playwright (catches CORS, rendering, input issues)

**Test Results**: ✅ 33/33 tests passing (22 unit, 10 integration, 1 E2E)

Run tests:
```bash
npm run test
```

## 🏗️ Technology Stack

- **TypeScript**: Type-safe game logic
- **Vite**: Fast dev server and build tool
- **HTML5 Canvas**: 2D rendering
- **Vitest**: Unit and integration testing
- **Playwright**: End-to-end browser testing
- **Web Audio API**: Sound effects

## 🎨 Design Patterns

- **Entity-Component System**: Clean separation of game entities and systems
- **State Machine**: Robust game state management (MENU → PLAYING → PAUSED → GAME_OVER)
- **Fixed Timestep**: Consistent physics across frame rates
- **Spatial Hash**: O(1) collision detection using Map
- **Input Buffering**: 150ms window for reliable input detection

## 🐛 Known Issues

- Audio requires user interaction to start (browser policy)
- Mobile controls not implemented (desktop-only for now)

## 📝 License

MIT License - see LICENSE file for details

## 👤 Author

Built autonomously by Context Foundry 🤖

**Generated with**: [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude <noreply@anthropic.com>

## 🙏 Acknowledgments

- Inspired by the classic Snake game
- Minecraft-themed graphics and aesthetic
- Pattern library learnings from past browser game builds

## 📚 Further Documentation

- [Installation Guide](docs/INSTALLATION.md)
- [Usage Guide](docs/USAGE.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Testing](docs/TESTING.md)

---

**⚠️ Important**: This game uses ES6 modules and **must be served via HTTP**. Opening `index.html` directly (file:// protocol) will cause CORS errors. Always use `npm run dev`.

Enjoy the game! 🎮🐍
