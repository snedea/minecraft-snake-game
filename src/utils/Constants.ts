/**
 * Game configuration constants
 */

import type { Config } from '../types';

export const CONFIG: Config = {
  CANVAS_WIDTH: 800,
  CANVAS_HEIGHT: 600,
  GRID_SIZE: 20, // 40x30 tiles
  TILE_SIZE: 20, // pixels
  INITIAL_SPEED: 5, // tiles per second
  SPEED_INCREMENT: 0.5, // per food eaten
  MAX_SPEED: 15,
  FOOD_SCORE: 10,
  INPUT_BUFFER_MS: 150, // Pattern: input-buffer-timing
};

export const FIXED_TIMESTEP = 1000 / 60; // 60 FPS

export const COLORS = {
  BACKGROUND: '#2C2633', // Dark netherite base
  GRASS_TOP: '#5A4F65', // Netherite purple-gray (lighter)
  GRASS_SIDE: '#342F3F', // Netherite dark purple-gray
  DIRT: '#8B7355', // Tan brown
  STONE: '#808080', // Gray
  SNAKE_HEAD: '#228B22', // Forest green
  SNAKE_BODY: '#32CD32', // Lime green
  FOOD_DIAMOND: '#00FFFF', // Cyan
  FOOD_EMERALD: '#50C878', // Emerald green
  FOOD_APPLE: '#FF0000', // Red
  FOOD_GOLD: '#FFD700', // Gold
  UI_TEXT: '#FFFFFF', // White
  UI_SHADOW: '#000000', // Black
};

export const KEYS = {
  ARROW_UP: 'ArrowUp',
  ARROW_DOWN: 'ArrowDown',
  ARROW_LEFT: 'ArrowLeft',
  ARROW_RIGHT: 'ArrowRight',
  W: 'KeyW',
  A: 'KeyA',
  S: 'KeyS',
  D: 'KeyD',
  SPACE: 'Space',
  ENTER: 'Enter',
  ESCAPE: 'Escape',
  P: 'KeyP',
  M: 'KeyM',
};
