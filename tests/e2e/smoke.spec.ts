/**
 * Smoke test - fast E2E validation in real browser
 */

import { test, expect } from '@playwright/test';

test('game loads and runs without errors', async ({ page }) => {
  // Collect console errors
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });

  // Navigate to game
  await page.goto('/');

  // Wait for canvas
  await page.waitForSelector('#game-canvas', { timeout: 5000 });

  // Verify canvas exists
  const canvas = await page.locator('#game-canvas');
  expect(await canvas.count()).toBe(1);

  // Verify no console errors
  expect(errors).toHaveLength(0);

  // Basic interaction test
  await page.evaluate(() => document.body.focus());
  await page.waitForTimeout(300);

  // Press space to start
  await page.keyboard.press('Space');
  await page.waitForTimeout(300);

  // Press arrow key
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(300);

  // Verify still no errors
  expect(errors).toHaveLength(0);
});
