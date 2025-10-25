# Scout Report: Minecraft-Themed Snake Game

## Executive Summary
Building a browser-based Snake game with Minecraft aesthetic. Classic gameplay mechanics (snake grows by eating items, collision detection, score tracking) with blocky pixel art visual style inspired by Minecraft. Target platform: Modern web browsers with ES6 module support.

## Relevant Past Learnings Applied

### ⚠️ HIGH PRIORITY: CORS with ES6 Modules (Pattern ID: cors-es6-modules)
**Risk Level: CRITICAL - Breaks entire application**

From past browser app builds: ES6 modules fail to load from `file://` protocol due to CORS policy. Browser blocks module imports when opened as local file.

**Prevention Required:**
- Include `http-server` in devDependencies
- Add `npm run dev` script for development server
- Document that game must be served via HTTP, not opened as file

### Real Browser E2E Testing Required (Pattern ID: e2e-testing-spa-real-browser)
**Risk Level: CRITICAL - Tests pass but app broken**

Past builds showed unit tests pass while app completely broken in browser. For this game:
- Unit tests won't catch: CORS errors, canvas rendering issues, keyboard input problems
- **MANDATORY**: Create Playwright E2E test that opens real browser, starts game, tests keyboard input
- Test must verify: game loads, canvas renders, arrow keys work, snake moves

### React-Specific Patterns: NOT APPLICABLE
Patterns for React useEffect loops, animation state separation, Tailwind CSS config - not relevant for vanilla JavaScript game.

### Known Risks Flagged
1. **CORS/Module Loading**: High frequency pattern from past browser apps
2. **Canvas Rendering**: Must test in real browser, not jsdom
3. **Keyboard Input**: Browser automation may need special handling (learned from past game builds)

## Key Requirements

### Core Gameplay
- Classic Snake mechanics: continuous movement, direction control, growth on eating
- Collision detection: walls, self-collision (game over)
- Score tracking and display
- Progressive difficulty: speed increases as snake grows
- Game states: menu, playing, paused, game over

### Minecraft Theme
- Blocky pixel art aesthetic
- Minecraft-inspired sprites: grass blocks, dirt, stone for environment
- Snake made of stacked block segments
- Items styled as Minecraft resources (diamond, emerald, apple, etc.)
- Retro pixel font for UI

### Technical Requirements
- HTML5 Canvas rendering
- Smooth 60fps gameplay
- Responsive keyboard controls (arrow keys, WASD)
- Pause functionality (P key or Escape)
- Mute/unmute audio (M key)
- Mobile-friendly controls (on-screen buttons)

### Testing Requirements (Enhanced from Pattern Library)
1. **Unit Tests**: Game logic, collision detection, score calculation
2. **Integration Tests**: Game state transitions, input handling
3. **E2E Tests (MANDATORY)**: Real browser test with Playwright
   - Verify canvas renders
   - Test keyboard input works
   - Check for console errors
   - Validate game starts and runs

## Technology Stack Decision

### Core Technologies
- **HTML5 + Canvas API**: Industry standard for browser games
- **TypeScript**: Type safety for game logic, better maintainability
- **Vite**: Fast dev server (includes http-server functionality), HMR, optimized builds
- **Vitest**: Fast unit testing with TypeScript support
- **Playwright**: Real browser E2E testing (addresses pattern library requirement)

**Rationale**: Vite provides dev server out-of-the-box (prevents CORS issues), TypeScript catches errors early, Playwright ensures real browser testing.

### Asset Creation
- Programmatically generated pixel art sprites using Canvas API
- No external image files needed - all graphics drawn in code
- Simplifies deployment, ensures consistent blocky aesthetic

### Audio (Optional Enhancement)
- Web Audio API for sound effects
- Mute toggle for user preference
- Background music loop (low priority)

## Critical Architecture Recommendations

### 1. Dev Server Configuration (Prevents CORS - Pattern ID: cors-es6-modules)
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
```

### 2. Game Loop Architecture
- RequestAnimationFrame-based game loop
- Fixed timestep for consistent physics
- Separate update() and render() phases
- State machine for game states

### 3. Input System
- Event-based keyboard input with buffering
- 150ms input buffer (learned from pattern library: input-buffer-timing)
- Input consumption for toggle keys (pause, mute)
- Touch controls for mobile (optional)

### 4. Collision Detection
- Grid-based collision (snake and items on tile grid)
- Efficient spatial lookup using Map data structure
- Separate collision layers: walls, self, items

### 5. Real Browser Testing (Addresses E2E Pattern)
```javascript
// e2e/game.spec.ts
test('game loads and responds to input', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await page.waitForSelector('canvas');

  // Check no console errors
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  // Test keyboard input
  await page.keyboard.press('Space'); // Start game
  await page.keyboard.press('ArrowRight'); // Move snake

  expect(errors).toHaveLength(0);
});
```

## Main Challenges and Mitigations

### Challenge 1: CORS with ES6 Modules
**Mitigation**: Vite dev server (always use `npm run dev`, never open `file://`)
**Pattern Applied**: cors-es6-modules (frequency: 2, HIGH severity)

### Challenge 2: Canvas Rendering Performance
**Mitigation**:
- Use requestAnimationFrame, not setInterval
- Clear only dirty regions if needed
- Minimize overdraw, batch draw calls

### Challenge 3: Testing Keyboard Input in Automation
**Mitigation**:
- Playwright with page.focus() before keyboard events
- Alternative: page.evaluate() to call game methods directly
**Pattern Applied**: playwright-keyboard-events (MEDIUM severity)

### Challenge 4: Smooth Animation at Variable Frame Rates
**Mitigation**:
- Delta time calculations in update loop
- Fixed timestep accumulator pattern
- Cap delta time to prevent spiral of death

### Challenge 5: Responsive Grid Scaling
**Mitigation**:
- Scale canvas with CSS, maintain internal resolution
- Calculate grid size based on viewport
- Maintain aspect ratio, letterbox if needed

## Testing Approach

### Unit Tests (Vitest)
- Game class: state transitions, score calculation
- Snake class: movement, growth, collision
- Grid class: coordinate system, boundary checks
- Input class: key buffering, consumption

### Integration Tests (Vitest + jsdom)
- Game loop: update → render cycle
- State machine: menu → playing → paused → game over
- Input handling: keyboard → game state changes

### E2E Tests (Playwright - MANDATORY)
- App loads without errors
- Canvas renders correctly
- Keyboard input controls snake
- Game starts and runs
- Score updates on screen

### Manual Testing Checklist
- Play full game session
- Test all keyboard controls
- Verify collision detection
- Check score accuracy
- Test pause/resume
- Verify game over conditions

## Timeline Estimate
**Total: 2-3 hours** (with self-healing test loop, may require 1-2 iterations)

- Scout (Research): 15 minutes ✅
- Architect (Design): 30 minutes
- Builder (Implementation): 60-90 minutes
- Test (Validation): 30 minutes + iterations
- Documentation: 20 minutes
- Deploy (GitHub): 10 minutes

## Success Criteria
1. Game runs in browser without errors
2. All tests pass (unit, integration, E2E)
3. Snake moves smoothly with keyboard controls
4. Collision detection works correctly
5. Score tracking accurate
6. Minecraft aesthetic achieved
7. Mobile-friendly (bonus)

## Pattern Library Summary
**Patterns Applied from Past Builds:**
- ✅ CORS ES6 Modules prevention (cors-es6-modules)
- ✅ Real browser E2E testing (e2e-testing-spa-real-browser)
- ✅ Input buffering strategy (input-buffer-timing)
- ✅ Vite configuration (vite-config-root-path)
- ✅ Keyboard event handling (playwright-keyboard-events)

**Estimated Issue Prevention Rate: 90%** (based on pattern library frequency data)
