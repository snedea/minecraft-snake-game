# Architecture: Netherite Background Color Enhancement

## System Architecture Overview
This is a targeted enhancement to the visual rendering system. No architectural changes required - only color constant updates in the centralized constants file.

## File Structure
```
src/
  utils/
    Constants.ts          ← MODIFY (color constants only)
  rendering/
    sprites/
      BlockSprites.ts     ← NO CHANGE (uses constants)
    SpriteRenderer.ts     ← NO CHANGE (uses BlockSprites)
```

## Module Specifications

### Modified Module: src/utils/Constants.ts
**Current COLORS object:**
```typescript
GRASS_TOP: '#7CFC00',    // Bright green
GRASS_SIDE: '#8B4513',   // Brown
BACKGROUND: '#87CEEB',   // Sky blue
```

**Updated COLORS object:**
```typescript
GRASS_TOP: '#5A4F65',    // Netherite purple-gray (lighter)
GRASS_SIDE: '#342F3F',   // Netherite dark purple-gray
BACKGROUND: '#2C2633',   // Very dark netherite base (optional)
```

### Unchanged Modules
- BlockSprites.ts: Reads colors from Constants.COLORS (no code changes)
- SpriteRenderer.ts: Calls BlockSprites methods (no code changes)
- All other files: Unaffected by color changes

## Implementation Steps

### Step 1: Update Color Constants
File: src/utils/Constants.ts
Changes:
1. Locate COLORS object (lines 21-35)
2. Update GRASS_TOP from '#7CFC00' to '#5A4F65'
3. Update GRASS_SIDE from '#8B4513' to '#342F3F'
4. Update BACKGROUND from '#87CEEB' to '#2C2633'
5. Add comments explaining netherite theme

### Step 2: Verify Changes
1. Check TypeScript compilation (npm run lint)
2. Run unit tests (npm run test:unit)
3. Run integration tests (npm run test:integration)
4. Run E2E tests (npm run test:e2e)

## Applied Patterns and Preventive Measures
None required - simple constant updates with no logic changes.

## Testing Requirements and Procedures

### Test Success Criteria
✅ All unit tests pass (behavior unchanged)
✅ All integration tests pass (system interactions unchanged)
✅ All E2E tests pass (visual rendering works)
✅ TypeScript compilation succeeds
✅ No console errors in browser

### Test Execution
```bash
# Lint/type check
npm run lint

# Unit tests
npm run test:unit

# Integration tests
npm run test:integration

# E2E tests (opens browser)
npm run test:e2e

# All tests
npm test
```

### Edge Cases to Test
- Block rendering still works (no crashes)
- Snake remains visible (contrast sufficient)
- UI elements remain readable

### E2E Test Coverage
The existing Playwright E2E test will:
1. Start dev server
2. Load game in real browser
3. Verify game canvas renders
4. Check for console errors
5. Test game interactions

This automatically validates the new colors render correctly.

## Success Criteria
1. Background blocks display netherite purple-gray colors
2. Snake (green) has excellent contrast with dark background
3. All tests pass without modification
4. No visual glitches or rendering errors
5. Maintains Minecraft aesthetic
