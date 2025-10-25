import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { InputSystem } from '../../src/systems/InputSystem';

describe('InputSystem', () => {
  let inputSystem: InputSystem;

  beforeEach(() => {
    inputSystem = new InputSystem();
  });

  afterEach(() => {
    inputSystem.destroy();
  });

  it('should detect key press within buffer window', () => {
    // Simulate key press
    const event = new KeyboardEvent('keydown', { code: 'ArrowUp' });
    window.dispatchEvent(event);

    expect(inputSystem.isKeyPressed('ArrowUp')).toBe(true);
  });

  it('should not detect key press after buffer expires', async () => {
    const event = new KeyboardEvent('keydown', { code: 'ArrowUp' });
    window.dispatchEvent(event);

    // Wait for buffer to expire (150ms + margin)
    await new Promise(resolve => setTimeout(resolve, 200));

    expect(inputSystem.isKeyPressed('ArrowUp')).toBe(false);
  });

  it('should consume key from buffer', () => {
    const event = new KeyboardEvent('keydown', { code: 'KeyP' });
    window.dispatchEvent(event);

    expect(inputSystem.isKeyPressed('KeyP')).toBe(true);

    inputSystem.consumeKey('KeyP');

    expect(inputSystem.isKeyPressed('KeyP')).toBe(false);
  });

  it('should detect any of multiple keys', () => {
    const event = new KeyboardEvent('keydown', { code: 'KeyW' });
    window.dispatchEvent(event);

    expect(inputSystem.isAnyKeyPressed('ArrowUp', 'KeyW')).toBe(true);
  });

  it('should clear all buffered keys', () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowUp' }));
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowDown' }));

    inputSystem.clearBuffer();

    expect(inputSystem.isKeyPressed('ArrowUp')).toBe(false);
    expect(inputSystem.isKeyPressed('ArrowDown')).toBe(false);
  });
});
