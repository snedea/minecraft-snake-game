/**
 * Game state machine
 */

import type { GameStateType } from '../types';
import { logger } from '../utils/Logger';

export type StateChangeCallback = (newState: GameStateType, oldState: GameStateType) => void;

export class StateMachine {
  private currentState: GameStateType = 'MENU';
  private callbacks: StateChangeCallback[] = [];

  /**
   * Register a state change callback
   */
  onChange(callback: StateChangeCallback) {
    this.callbacks.push(callback);
  }

  /**
   * Get current state
   */
  getState(): GameStateType {
    return this.currentState;
  }

  /**
   * Transition to a new state
   */
  setState(newState: GameStateType) {
    if (newState === this.currentState) {
      return;
    }

    if (!this.isValidTransition(this.currentState, newState)) {
      logger.warn(`Invalid state transition: ${this.currentState} -> ${newState}`);
      return;
    }

    const oldState = this.currentState;
    this.currentState = newState;

    logger.info(`State transition: ${oldState} -> ${newState}`);

    // Notify callbacks
    this.callbacks.forEach(callback => callback(newState, oldState));
  }

  /**
   * Check if a state transition is valid
   */
  private isValidTransition(from: GameStateType, to: GameStateType): boolean {
    const validTransitions: Record<GameStateType, GameStateType[]> = {
      MENU: ['PLAYING'],
      PLAYING: ['PAUSED', 'GAME_OVER'],
      PAUSED: ['PLAYING', 'MENU'],
      GAME_OVER: ['MENU', 'PLAYING'],
    };

    return validTransitions[from]?.includes(to) ?? false;
  }

  /**
   * Check if current state matches
   */
  is(state: GameStateType): boolean {
    return this.currentState === state;
  }

  /**
   * Check if current state is one of multiple states
   */
  isOneOf(...states: GameStateType[]): boolean {
    return states.includes(this.currentState);
  }
}
