# Scout Report: Background Color Enhancement

## Executive Summary
Enhance the Minecraft Snake game's visual contrast by changing background block colors from bright green to dark netherite purple/gray. This is a low-risk cosmetic improvement targeting a specific usability issue where the green snake blends with the green grass background.

## Task Analysis
**Objective**: Update background grass blocks to use dark netherite-style colors for better snake visibility
**Current Issue**: Snake (green) blends with grass background (also green)
**Solution**: Change grass block colors to dark purple-gray netherite tones while keeping snake green

## Key Requirements
- Change GRASS_TOP color from bright green (#7CFC00) to dark purple-gray
- Change GRASS_SIDE color from brown (#8B4513) to darker purple-gray
- Maintain Minecraft aesthetic with netherite color palette
- Preserve snake's green colors for maximum contrast
- Keep existing texture/noise rendering logic
- Ensure all tests continue to pass

## Technology Stack
- TypeScript with HTML5 Canvas
- Vite (dev server/build)
- Vitest (unit/integration tests)
- Playwright (E2E browser tests)

## Netherite Color Research
Minecraft netherite blocks use dark purple-gray tones:
- Primary: #473652 (dark purple-gray)
- Secondary: #342F3F (darker gray-purple)
- Highlight: #5A4F65 (medium purple-gray)
- Base: #2C2633 (very dark purple)

**Recommended colors for grass blocks:**
- GRASS_TOP: #5A4F65 (lighter netherite tone for top face)
- GRASS_SIDE: #342F3F (darker netherite tone for side face)
- Optional BACKGROUND: #2C2633 (very dark for sky area)

## Critical Architecture Recommendations
1. **Single file modification**: Only src/utils/Constants.ts needs changes
2. **No logic changes**: Rendering logic remains unchanged
3. **Preserve noise texture**: BlockSprites texture generation unchanged
4. **Color validation**: Ensure sufficient contrast with snake colors

## Main Challenges and Mitigations
1. **Color selection**: Netherite research completed above
2. **Testing visual changes**: E2E tests will validate rendering
3. **Aesthetic balance**: Darker background makes UI text more visible too

## Testing Approach
1. Run unit tests (behavior unchanged)
2. Run integration tests (system interactions unchanged)
3. Run E2E tests with Playwright (visual validation)
4. Manual verification of contrast and aesthetics

## Timeline Estimate
5-10 minutes (simple color constant changes)

## Past Learnings Applied
None applicable - straightforward enhancement with no known risk patterns.
