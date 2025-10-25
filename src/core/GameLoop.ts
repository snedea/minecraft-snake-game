/**
 * Game loop using requestAnimationFrame with fixed timestep
 */

import { FIXED_TIMESTEP } from '../utils/Constants';
import { logger } from '../utils/Logger';

export type UpdateCallback = (deltaTime: number) => void;
export type RenderCallback = () => void;

export class GameLoop {
  private isRunning = false;
  private lastTimestamp = 0;
  private accumulator = 0;
  private animationFrameId: number | null = null;

  private updateCallback: UpdateCallback | null = null;
  private renderCallback: RenderCallback | null = null;

  /**
   * Set the update callback (called at fixed timestep)
   */
  onUpdate(callback: UpdateCallback) {
    this.updateCallback = callback;
  }

  /**
   * Set the render callback (called every frame)
   */
  onRender(callback: RenderCallback) {
    this.renderCallback = callback;
  }

  /**
   * Start the game loop
   */
  start() {
    if (this.isRunning) {
      logger.warn('GameLoop already running');
      return;
    }

    this.isRunning = true;
    this.lastTimestamp = performance.now();
    this.accumulator = 0;

    logger.info('GameLoop started');
    this.loop(this.lastTimestamp);
  }

  /**
   * Stop the game loop
   */
  stop() {
    if (!this.isRunning) {
      return;
    }

    this.isRunning = false;

    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }

    logger.info('GameLoop stopped');
  }

  /**
   * Main loop function
   */
  private loop = (timestamp: number) => {
    if (!this.isRunning) {
      return;
    }

    // Calculate delta time
    const deltaTime = timestamp - this.lastTimestamp;
    this.lastTimestamp = timestamp;

    // Cap delta time to prevent spiral of death
    const cappedDelta = Math.min(deltaTime, 250);

    // Fixed timestep updates
    this.accumulator += cappedDelta;

    while (this.accumulator >= FIXED_TIMESTEP) {
      if (this.updateCallback) {
        this.updateCallback(FIXED_TIMESTEP);
      }
      this.accumulator -= FIXED_TIMESTEP;
    }

    // Render every frame
    if (this.renderCallback) {
      this.renderCallback();
    }

    // Request next frame
    this.animationFrameId = requestAnimationFrame(this.loop);
  };

  /**
   * Check if loop is running
   */
  get running(): boolean {
    return this.isRunning;
  }
}
