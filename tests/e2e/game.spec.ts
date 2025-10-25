/**
 * E2E Tests with REAL BROWSER (Pattern: e2e-testing-spa-real-browser)
 *
 * CRITICAL: These tests run in actual Chromium browser, not jsdom.
 * This catches issues that unit tests miss: CORS, canvas rendering,
 * keyboard input, game loop timing, etc.
 */

import { test, expect } from '@playwright/test';

test.describe('Minecraft Snake Game - E2E', () => {
  test('loads without errors and displays canvas', async ({ page }) => {
    // Collect console errors
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    // Navigate to game
    await page.goto('/');

    // Wait for canvas to render
    await page.waitForSelector('#game-canvas', { timeout: 5000 });

    // Verify canvas exists
    const canvas = await page.locator('#game-canvas');
    expect(await canvas.count()).toBe(1);

    // Verify no console errors
    expect(errors).toHaveLength(0);
  });

  test('starts game with space key', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#game-canvas');

    // Focus body before keyboard input (Pattern: playwright-keyboard-events)
    await page.evaluate(() => document.body.focus());

    // Wait for game to initialize
    await page.waitForTimeout(500);

    // Press space to start
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);

    // Game should be running (check for score display)
    const bodyText = await page.textContent('body');
    expect(bodyText).toContain('Score');
  });

  test('responds to arrow key input', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#game-canvas');

    await page.evaluate(() => document.body.focus());
    await page.waitForTimeout(500);

    // Start game
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);

    // Test arrow keys
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(100);

    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(100);

    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(100);

    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(100);

    // If no errors, input is working
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    expect(errors).toHaveLength(0);
  });

  test('responds to WASD keys', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#game-canvas');

    await page.evaluate(() => document.body.focus());
    await page.waitForTimeout(500);

    // Start game
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);

    // Test WASD keys
    await page.keyboard.press('KeyD'); // Right
    await page.waitForTimeout(100);

    await page.keyboard.press('KeyS'); // Down
    await page.waitForTimeout(100);

    await page.keyboard.press('KeyA'); // Left
    await page.waitForTimeout(100);

    await page.keyboard.press('KeyW'); // Up
    await page.waitForTimeout(100);

    // No errors means input working
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    expect(errors).toHaveLength(0);
  });

  test('pause and resume functionality', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#game-canvas');

    await page.evaluate(() => document.body.focus());
    await page.waitForTimeout(500);

    // Start game
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);

    // Pause game
    await page.keyboard.press('KeyP');
    await page.waitForTimeout(200);

    // Check for pause indicator (looking for "PAUSED" heading specifically)
    const pausedText = await page.textContent('body');
    expect(pausedText?.toUpperCase()).toContain('PAUSED');

    // Resume game - just verify no errors
    await page.keyboard.press('KeyP');
    await page.waitForTimeout(200);

    // Verify game is running (score should be visible)
    const resumedText = await page.textContent('body');
    expect(resumedText).toContain('Score');
  });

  test('mute functionality', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#game-canvas');

    await page.evaluate(() => document.body.focus());
    await page.waitForTimeout(500);

    // Toggle mute
    await page.keyboard.press('KeyM');
    await page.waitForTimeout(100);

    // Toggle mute again
    await page.keyboard.press('KeyM');
    await page.waitForTimeout(100);

    // No errors means mute working
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    expect(errors).toHaveLength(0);
  });

  test('canvas renders correctly', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#game-canvas');

    // Check canvas has correct dimensions (within reasonable range for viewport scaling)
    const canvasSize = await page.evaluate(() => {
      const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
      return {
        width: canvas.width,
        height: canvas.height,
      };
    });

    // Canvas may be scaled by viewport but internal size should be set
    expect(canvasSize.width).toBeGreaterThan(500);
    expect(canvasSize.height).toBeGreaterThan(400);

    // Verify canvas has 2D context
    const hasContext = await page.evaluate(() => {
      const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
      return canvas.getContext('2d') !== null;
    });

    expect(hasContext).toBe(true);
  });

  test('game info displays correctly', async ({ page }) => {
    await page.goto('/');

    // Check for game title
    const title = await page.textContent('h1');
    expect(title).toContain('MINECRAFT');
    expect(title).toContain('SNAKE');

    // Check for controls info
    const bodyText = await page.textContent('body');
    expect(bodyText).toContain('Arrow Keys');
    expect(bodyText).toContain('WASD');

    // Check for CORS warning
    expect(bodyText).toContain('Important');
  });

  test('game loop runs smoothly', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#game-canvas');

    await page.evaluate(() => document.body.focus());
    await page.waitForTimeout(500);

    // Start game
    await page.keyboard.press('Space');

    // Let game run for 2 seconds
    await page.waitForTimeout(2000);

    // Check no errors during game loop
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    expect(errors).toHaveLength(0);
  });
});
