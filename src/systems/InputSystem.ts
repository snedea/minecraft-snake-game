/**
 * Input system with 150ms buffer (Pattern: input-buffer-timing)
 */

import { CONFIG, KEYS } from '../utils/Constants';
import { logger } from '../utils/Logger';

export class InputSystem {
  private keyBuffer: Map<string, number> = new Map();
  private keyStates: Map<string, boolean> = new Map();
  private readonly BUFFER_DURATION = CONFIG.INPUT_BUFFER_MS;

  constructor() {
    this.setupEventListeners();
  }

  /**
   * Setup keyboard event listeners
   */
  private setupEventListeners() {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    logger.info('InputSystem initialized');
  }

  /**
   * Cleanup event listeners
   */
  destroy() {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    logger.info('InputSystem destroyed');
  }

  /**
   * Handle keydown event
   */
  private handleKeyDown = (event: KeyboardEvent) => {
    const code = event.code;

    // Prevent default for game keys
    if (Object.values(KEYS).includes(code)) {
      event.preventDefault();
    }

    // Add to buffer with timestamp
    if (!this.keyStates.get(code)) {
      this.keyBuffer.set(code, Date.now());
      this.keyStates.set(code, true);
      logger.debug(`Key pressed: ${code}`);
    }
  };

  /**
   * Handle keyup event
   */
  private handleKeyUp = (event: KeyboardEvent) => {
    const code = event.code;
    this.keyStates.set(code, false);
    logger.debug(`Key released: ${code}`);
  };

  /**
   * Check if a key is currently pressed (within buffer window)
   */
  isKeyPressed(key: string): boolean {
    const timestamp = this.keyBuffer.get(key);
    if (!timestamp) {
      return false;
    }

    const age = Date.now() - timestamp;
    return age < this.BUFFER_DURATION;
  }

  /**
   * Consume a key (remove from buffer)
   * Used for toggle keys like pause/mute
   */
  consumeKey(key: string) {
    this.keyBuffer.delete(key);
  }

  /**
   * Check if any of the provided keys are pressed
   */
  isAnyKeyPressed(...keys: string[]): boolean {
    return keys.some(key => this.isKeyPressed(key));
  }

  /**
   * Get the first pressed key from a list
   */
  getFirstPressed(...keys: string[]): string | null {
    for (const key of keys) {
      if (this.isKeyPressed(key)) {
        return key;
      }
    }
    return null;
  }

  /**
   * Clear all buffered keys
   */
  clearBuffer() {
    this.keyBuffer.clear();
  }

  /**
   * Clear old entries from buffer (cleanup)
   */
  cleanupBuffer() {
    const now = Date.now();
    for (const [key, timestamp] of this.keyBuffer.entries()) {
      if (now - timestamp >= this.BUFFER_DURATION) {
        this.keyBuffer.delete(key);
      }
    }
  }
}
