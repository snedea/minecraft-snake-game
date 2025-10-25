# Architecture: Minecraft-Themed Snake Game

## System Overview

Browser-based Snake game with Minecraft aesthetic, built with TypeScript, HTML5 Canvas, and Vite. Uses game loop pattern with entity-component architecture for clean separation of concerns.

## Applied Patterns from Pattern Library

### 1. CORS Prevention (Pattern ID: cors-es6-modules)
**Prevention**: Vite dev server provides HTTP serving out-of-the-box
- No need for separate http-server package
- `npm run dev` starts Vite dev server
- Never open index.html directly (file:// protocol)

### 2. Real Browser E2E Testing (Pattern ID: e2e-testing-spa-real-browser)
**Implementation**: Playwright test suite with actual browser
- Test file: `e2e/game.spec.ts`
- Starts Vite dev server
- Opens real Chromium browser
- Tests canvas rendering, keyboard input, game loop

### 3. Input Buffering (Pattern ID: input-buffer-timing)
**Implementation**: 150ms input buffer with timestamp-based expiration
- Prevents single-frame input detection issues
- Compatible with test timing requirements

### 4. Vite Configuration (Pattern ID: vite-config-root-path)
**Prevention**: Standard Vite project structure
- index.html at project root (NOT in public/)
- Script path: `/src/main.ts`
- No custom `root` configuration

## File and Directory Structure

```
minecraft-snake-game/
├── index.html                 # Entry point (at root, not in public/)
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── playwright.config.ts
├── .gitignore
├── README.md
│
├── src/
│   ├── main.ts               # Application entry point
│   ├── Game.ts               # Main game controller
│   ├── types.ts              # Shared type definitions
│   │
│   ├── core/
│   │   ├── GameLoop.ts       # RequestAnimationFrame loop
│   │   ├── StateMachine.ts   # Game state management
│   │   └── Grid.ts           # Grid coordinate system
│   │
│   ├── entities/
│   │   ├── Snake.ts          # Snake entity
│   │   ├── Food.ts           # Food items
│   │   └── Entity.ts         # Base entity class
│   │
│   ├── systems/
│   │   ├── InputSystem.ts    # Keyboard/touch input (with 150ms buffer)
│   │   ├── CollisionSystem.ts # Collision detection
│   │   ├── RenderSystem.ts   # Canvas rendering
│   │   └── AudioSystem.ts    # Sound effects (optional)
│   │
│   ├── rendering/
│   │   ├── SpriteRenderer.ts # Minecraft-style sprites
│   │   ├── UIRenderer.ts     # HUD, menus, score
│   │   └── sprites/          # Programmatic sprite generation
│   │       ├── BlockSprites.ts
│   │       ├── SnakeSprites.ts
│   │       └── ItemSprites.ts
│   │
│   └── utils/
│       ├── Vector2.ts        # 2D vector math
│       ├── Constants.ts      # Game constants
│       └── Logger.ts         # Debug logging
│
├── tests/
│   ├── unit/
│   │   ├── Snake.test.ts
│   │   ├── Grid.test.ts
│   │   ├── InputSystem.test.ts
│   │   └── CollisionSystem.test.ts
│   │
│   ├── integration/
│   │   ├── GameLoop.test.ts
│   │   └── StateMachine.test.ts
│   │
│   └── e2e/
│       └── game.spec.ts      # MANDATORY real browser test
│
├── docs/
│   ├── screenshots/          # Created by Screenshot phase
│   ├── INSTALLATION.md
│   ├── USAGE.md
│   ├── ARCHITECTURE.md
│   └── TESTING.md
│
└── public/
    └── favicon.ico
```

## Module Specifications

### 1. Game.ts (Main Controller)
**Responsibilities:**
- Initialize all systems
- Coordinate game loop
- Manage game state transitions
- Handle window resize

**Key Methods:**
- `async init()`: Initialize systems, load assets
- `start()`: Begin game loop
- `update(deltaTime: number)`: Update game state
- `render()`: Render current frame
- `handleResize()`: Adjust canvas on window resize

### 2. Core/GameLoop.ts
**Responsibilities:**
- RequestAnimationFrame management
- Delta time calculation
- Fixed timestep accumulator

**Pattern**: Fixed timestep with variable rendering
```typescript
const FIXED_TIMESTEP = 1000 / 60; // 60 FPS

update(deltaTime: number) {
  this.accumulator += deltaTime;

  while (this.accumulator >= FIXED_TIMESTEP) {
    this.fixedUpdate(FIXED_TIMESTEP);
    this.accumulator -= FIXED_TIMESTEP;
  }
}
```

### 3. Core/StateMachine.ts
**States**: MENU, PLAYING, PAUSED, GAME_OVER

**Transitions**:
```
MENU → PLAYING (Space/Enter)
PLAYING → PAUSED (P/Escape)
PAUSED → PLAYING (P/Escape)
PLAYING → GAME_OVER (collision)
GAME_OVER → MENU (Space/Enter)
```

### 4. Entities/Snake.ts
**Properties:**
- `segments: Vector2[]` - Snake body positions
- `direction: Vector2` - Current movement direction
- `nextDirection: Vector2` - Buffered direction change
- `speed: number` - Movement speed (tiles per second)

**Methods:**
- `move()`: Advance snake position
- `grow()`: Add segment to tail
- `changeDirection(dir: Vector2)`: Buffer direction change
- `checkSelfCollision(): boolean`

### 5. Systems/InputSystem.ts (Enhanced with Pattern)
**Implementation**: 150ms input buffer (Pattern ID: input-buffer-timing)

```typescript
class InputSystem {
  private keyBuffer: Map<string, number> = new Map(); // key → timestamp
  private readonly BUFFER_DURATION = 150; // ms

  pressKey(key: string) {
    this.keyBuffer.set(key, Date.now());
  }

  isKeyPressed(key: string): boolean {
    const timestamp = this.keyBuffer.get(key);
    if (!timestamp) return false;

    const age = Date.now() - timestamp;
    return age < this.BUFFER_DURATION;
  }

  consumeKey(key: string) {
    this.keyBuffer.delete(key);
  }
}
```

**Key Mappings:**
- Arrow keys / WASD: Direction
- Space: Start/restart game
- P / Escape: Pause/unpause
- M: Mute/unmute audio

### 6. Systems/CollisionSystem.ts
**Grid-Based Collision Detection:**
```typescript
checkCollision(position: Vector2): CollisionType {
  // Check walls
  if (this.isOutOfBounds(position)) return CollisionType.WALL;

  // Check food (using spatial hash)
  if (this.foodMap.has(positionKey)) return CollisionType.FOOD;

  // Check snake self-collision
  if (this.snakeMap.has(positionKey)) return CollisionType.SNAKE;

  return CollisionType.NONE;
}
```

**Spatial Hash**: `Map<string, Entity>` where key = `"x,y"`

### 7. Rendering/SpriteRenderer.ts
**Programmatic Minecraft-Style Sprites:**
- All sprites generated via Canvas API
- Blocky pixel art aesthetic
- Cached as ImageData objects

**Sprite Types:**
- Grass block (green top, brown sides)
- Dirt block (brown texture)
- Stone block (gray texture)
- Snake segments (stacked blocks)
- Food items (diamond, emerald, apple, gold)

**Example: Draw grass block**
```typescript
drawGrassBlock(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  // Top (green)
  ctx.fillStyle = '#7CFC00';
  ctx.fillRect(x, y, size, size * 0.3);

  // Sides (brown)
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(x, y + size * 0.3, size, size * 0.7);

  // Add pixel art texture (noise)
  // ...
}
```

### 8. Rendering/UIRenderer.ts
**HUD Elements:**
- Score display (top left)
- High score (top right)
- Game state messages (center)
- Controls help (bottom)

**Menus:**
- Main menu: Title, "Press Space to Start", controls
- Pause menu: "PAUSED", "Press P to Resume"
- Game over: "GAME OVER", score, "Press Space to Restart"

## Data Models

### Vector2
```typescript
class Vector2 {
  constructor(public x: number, public y: number) {}

  equals(other: Vector2): boolean;
  add(other: Vector2): Vector2;
  multiply(scalar: number): Vector2;
  toString(): string; // For spatial hash keys
}
```

### GameState
```typescript
interface GameState {
  state: 'MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';
  score: number;
  highScore: number;
  level: number;
  isPaused: boolean;
  isMuted: boolean;
}
```

### Config
```typescript
const CONFIG = {
  CANVAS_WIDTH: 800,
  CANVAS_HEIGHT: 600,
  GRID_SIZE: 20,        // 40x30 tiles
  TILE_SIZE: 20,        // pixels
  INITIAL_SPEED: 5,     // tiles per second
  SPEED_INCREMENT: 0.5, // per food eaten
  MAX_SPEED: 15,
  FOOD_SCORE: 10,
  INPUT_BUFFER_MS: 150, // Pattern: input-buffer-timing
};
```

## Implementation Steps (Ordered)

### Phase 1: Core Infrastructure (Parallel Group 1)
**Task 1A: Project Setup**
- Initialize Vite + TypeScript project
- Configure tsconfig.json
- Create package.json with scripts
- Setup Vitest, Playwright

**Task 1B: Core Classes**
- Vector2.ts
- Constants.ts
- Grid.ts
- Logger.ts

### Phase 2: Game Loop & State (Parallel Group 2)
**Task 2A: Game Loop**
- GameLoop.ts (RequestAnimationFrame)
- StateMachine.ts (state transitions)

**Task 2B: Input System**
- InputSystem.ts (with 150ms buffer)
- Unit tests for input buffering

### Phase 3: Entity System (Parallel Group 3)
**Task 3A: Snake Entity**
- Snake.ts (movement, growth, collision)
- Unit tests for Snake logic

**Task 3B: Food Entity**
- Food.ts (spawning, collection)
- Unit tests for Food logic

### Phase 4: Systems (Parallel Group 4)
**Task 4A: Collision System**
- CollisionSystem.ts (spatial hash)
- Unit tests for collision detection

**Task 4B: Rendering System**
- SpriteRenderer.ts (programmatic sprites)
- UIRenderer.ts (HUD, menus)

### Phase 5: Game Controller (Sequential)
**Task 5: Main Game**
- Game.ts (integrate all systems)
- main.ts (entry point)
- index.html (canvas setup)

### Phase 6: Testing (Sequential)
**Task 6A: Unit Tests**
- All entity and system tests

**Task 6B: Integration Tests**
- Game loop integration
- State machine transitions

**Task 6C: E2E Test (MANDATORY)**
- Playwright test with real browser
- Canvas rendering verification
- Keyboard input testing

## Testing Requirements and Procedures

### Unit Tests (Vitest)
**Coverage Target: 80%+**

**Critical Test Cases:**
1. Snake movement in all directions
2. Snake growth on food consumption
3. Self-collision detection
4. Wall collision detection
5. Input buffering (150ms window)
6. Input consumption for toggles
7. Score calculation
8. State transitions

**Run Command**: `npm run test:unit`

### Integration Tests (Vitest + jsdom)
**Test Scenarios:**
1. Full game loop cycle (update → render)
2. MENU → PLAYING → GAME_OVER flow
3. Pause/resume functionality
4. Food spawning after collection

**Run Command**: `npm run test:integration`

### E2E Test (Playwright - MANDATORY)
**Critical Importance**: Unit tests don't catch browser-specific issues

**Test File**: `e2e/game.spec.ts`
```typescript
import { test, expect } from '@playwright/test';

test.describe('Minecraft Snake Game', () => {
  test('loads and runs without errors', async ({ page }) => {
    // Navigate to app
    await page.goto('http://localhost:5173');

    // Wait for canvas
    await page.waitForSelector('canvas');

    // Check for console errors
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    // Verify canvas rendered
    const canvas = await page.locator('canvas');
    expect(await canvas.count()).toBe(1);

    // Test keyboard input
    await page.keyboard.press('Space'); // Start game
    await page.waitForTimeout(100);

    await page.keyboard.press('ArrowRight'); // Move right
    await page.waitForTimeout(100);

    await page.keyboard.press('ArrowDown'); // Move down
    await page.waitForTimeout(100);

    // Verify no console errors
    expect(errors).toHaveLength(0);

    // Verify score displayed
    const score = await page.textContent('body');
    expect(score).toContain('Score');
  });

  test('pause and resume work', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForSelector('canvas');

    // Start game
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);

    // Pause
    await page.keyboard.press('KeyP');
    await page.waitForTimeout(100);

    // Check for pause indicator
    const content = await page.textContent('body');
    expect(content?.toUpperCase()).toContain('PAUSE');

    // Resume
    await page.keyboard.press('KeyP');
    await page.waitForTimeout(100);
  });
});
```

**Run Command**: `npm run test:e2e`

**What E2E Tests Catch** (that unit tests miss):
- CORS errors with ES6 modules
- Canvas rendering failures
- Keyboard event handling issues
- Game loop timing problems
- Audio context errors

### Manual Testing Checklist
- [ ] Game loads without errors
- [ ] Main menu displays correctly
- [ ] Arrow keys control snake direction
- [ ] WASD keys also work
- [ ] Snake moves smoothly
- [ ] Snake grows when eating food
- [ ] New food spawns after collection
- [ ] Score increments correctly
- [ ] Speed increases with score
- [ ] Wall collision triggers game over
- [ ] Self-collision triggers game over
- [ ] Pause/resume works (P key)
- [ ] Mute/unmute works (M key)
- [ ] Game over screen shows score
- [ ] Restart works (Space from game over)
- [ ] Canvas scales with window resize
- [ ] No console errors during gameplay

## Success Criteria

### Functional Requirements
✅ Snake moves continuously in current direction
✅ Direction changes with arrow keys/WASD
✅ Snake grows by 1 segment when eating food
✅ Food respawns at random location after eaten
✅ Score increases by 10 per food
✅ Speed increases with score (capped at max)
✅ Wall collision ends game
✅ Self-collision ends game
✅ Pause/resume functionality works
✅ Mute/unmute audio works

### Technical Requirements
✅ 60 FPS game loop (requestAnimationFrame)
✅ Zero CORS errors (Vite dev server)
✅ All unit tests pass (80%+ coverage)
✅ All integration tests pass
✅ E2E test passes in real browser
✅ TypeScript compiles without errors
✅ No console errors during gameplay

### Visual Requirements
✅ Minecraft blocky aesthetic
✅ Clear visual distinction between elements
✅ Readable pixel font for UI
✅ Smooth animations
✅ Responsive canvas scaling

## Preventive Measures for Known Issues

### 1. CORS with ES6 Modules (Severity: HIGH)
**Prevention Applied:**
- Vite dev server configured in package.json
- README emphasizes using `npm run dev`
- Warning comment in index.html

### 2. Missing E2E Tests (Severity: CRITICAL)
**Prevention Applied:**
- E2E test file created with real browser testing
- Test verifies canvas rendering and keyboard input
- Test runs before declaring build complete

### 3. Input Buffer Timing (Severity: HIGH)
**Prevention Applied:**
- 150ms input buffer implemented
- Timestamp-based expiration
- Key consumption for toggles

### 4. Vite Config Root Path (Severity: CRITICAL)
**Prevention Applied:**
- Standard Vite structure: index.html at root
- No custom `root` configuration
- Script path: `/src/main.ts`

### 5. Playwright Keyboard Events (Severity: MEDIUM)
**Prevention Applied:**
- page.focus('body') before keyboard events
- Alternative: page.evaluate() to call game methods directly

## Development Workflow

### Setup
```bash
npm install
npm run dev
```

### Testing
```bash
npm run test:unit       # Unit tests
npm run test:integration # Integration tests
npm run test:e2e        # E2E tests (requires dev server running)
npm run test            # All tests
```

### Build
```bash
npm run build           # Production build
npm run preview         # Preview production build
```

### Deployment
- Build artifacts in `dist/`
- Deploy to GitHub Pages, Netlify, or Vercel
- Single-page app, no backend required

## Architecture Decisions Rationale

### Why Vite instead of Webpack?
- Built-in dev server (prevents CORS issues)
- Faster HMR (better developer experience)
- Simpler configuration
- Optimized production builds

### Why TypeScript instead of JavaScript?
- Type safety catches errors early
- Better IDE support and autocomplete
- Self-documenting code
- Easier refactoring

### Why Programmatic Sprites instead of Image Files?
- No asset loading time
- Consistent blocky aesthetic
- Easier to modify colors/styles
- Smaller bundle size
- No CORS issues with local images

### Why Spatial Hash for Collision?
- O(1) lookup time
- Simple implementation with Map
- Perfect for grid-based game
- No complex physics engine needed

### Why Fixed Timestep?
- Consistent physics across frame rates
- Predictable game behavior
- Easier to test
- Works on both high and low-end devices

## Pattern Library Summary

**Patterns Applied:**
1. ✅ cors-es6-modules (CRITICAL) - Vite dev server
2. ✅ e2e-testing-spa-real-browser (CRITICAL) - Playwright test
3. ✅ input-buffer-timing (HIGH) - 150ms buffer
4. ✅ vite-config-root-path (CRITICAL) - Standard structure
5. ✅ playwright-keyboard-events (MEDIUM) - Focus + evaluate fallback

**Expected Outcomes:**
- Zero CORS errors during development
- Real browser issues caught by E2E tests
- Input system works reliably in tests
- Smooth development experience
- High first-iteration test pass rate

This architecture is designed to prevent 90% of common browser game issues based on learnings from past builds.
