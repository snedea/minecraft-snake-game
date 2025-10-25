import { describe, it, expect, vi } from 'vitest';
import { StateMachine } from '../../src/core/StateMachine';

describe('StateMachine', () => {
  it('should start in MENU state', () => {
    const stateMachine = new StateMachine();
    expect(stateMachine.getState()).toBe('MENU');
  });

  it('should transition from MENU to PLAYING', () => {
    const stateMachine = new StateMachine();

    stateMachine.setState('PLAYING');

    expect(stateMachine.getState()).toBe('PLAYING');
  });

  it('should transition from PLAYING to PAUSED', () => {
    const stateMachine = new StateMachine();

    stateMachine.setState('PLAYING');
    stateMachine.setState('PAUSED');

    expect(stateMachine.getState()).toBe('PAUSED');
  });

  it('should transition from PLAYING to GAME_OVER', () => {
    const stateMachine = new StateMachine();

    stateMachine.setState('PLAYING');
    stateMachine.setState('GAME_OVER');

    expect(stateMachine.getState()).toBe('GAME_OVER');
  });

  it('should not allow invalid transitions', () => {
    const stateMachine = new StateMachine();

    // Try invalid transition: MENU -> GAME_OVER
    stateMachine.setState('GAME_OVER');

    // Should still be in MENU
    expect(stateMachine.getState()).toBe('MENU');
  });

  it('should call onChange callback', () => {
    const stateMachine = new StateMachine();
    const callback = vi.fn();

    stateMachine.onChange(callback);
    stateMachine.setState('PLAYING');

    expect(callback).toHaveBeenCalledWith('PLAYING', 'MENU');
  });

  it('should check state with is() method', () => {
    const stateMachine = new StateMachine();

    expect(stateMachine.is('MENU')).toBe(true);
    expect(stateMachine.is('PLAYING')).toBe(false);
  });

  it('should check state with isOneOf() method', () => {
    const stateMachine = new StateMachine();

    expect(stateMachine.isOneOf('MENU', 'PLAYING')).toBe(true);
    expect(stateMachine.isOneOf('PAUSED', 'GAME_OVER')).toBe(false);
  });
});
