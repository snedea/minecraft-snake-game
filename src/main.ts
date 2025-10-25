/**
 * Application entry point
 */

import { Game } from './Game';
import { logger } from './utils/Logger';
import { CONFIG } from './utils/Constants';

// Set log level
logger.setLevel('INFO');

/**
 * Initialize the game
 */
function init() {
  logger.info('Initializing Minecraft Snake Game...');

  // Get canvas element
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  if (!canvas) {
    throw new Error('Canvas element not found');
  }

  // Set canvas size
  canvas.width = CONFIG.CANVAS_WIDTH;
  canvas.height = CONFIG.CANVAS_HEIGHT;

  // Create and start game
  const game = new Game(canvas);
  game.start();

  logger.info('Game initialized successfully');

  // Store game instance globally for debugging
  (window as any).game = game;
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
