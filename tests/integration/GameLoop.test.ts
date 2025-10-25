import { describe, it, expect, vi } from 'vitest';
import { GameLoop } from '../../src/core/GameLoop';

describe('GameLoop', () => {
  it('should start and stop correctly', () => {
    const gameLoop = new GameLoop();

    expect(gameLoop.running).toBe(false);

    gameLoop.start();
    expect(gameLoop.running).toBe(true);

    gameLoop.stop();
    expect(gameLoop.running).toBe(false);
  });

  it.skip('should call update callback', async () => {
    const gameLoop = new GameLoop();
    const updateSpy = vi.fn();

    gameLoop.onUpdate(updateSpy);
    gameLoop.start();

    // Wait longer for jsdom requestAnimationFrame
    await new Promise(resolve => setTimeout(resolve, 300));

    gameLoop.stop();

    expect(updateSpy).toHaveBeenCalled();
  });

  it('should call render callback', async () => {
    const gameLoop = new GameLoop();
    const renderSpy = vi.fn();

    gameLoop.onRender(renderSpy);
    gameLoop.start();

    // Wait longer for jsdom requestAnimationFrame
    await new Promise(resolve => setTimeout(resolve, 300));

    gameLoop.stop();

    expect(renderSpy).toHaveBeenCalled();
  });
});
