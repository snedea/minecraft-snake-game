/**
 * Shared type definitions for the Minecraft Snake Game
 */

export type GameStateType = 'MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

export type CollisionType = 'NONE' | 'WALL' | 'FOOD' | 'SNAKE';

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface GameState {
  state: GameStateType;
  score: number;
  highScore: number;
  level: number;
  isPaused: boolean;
  isMuted: boolean;
}

export interface Position {
  x: number;
  y: number;
}

export interface Config {
  CANVAS_WIDTH: number;
  CANVAS_HEIGHT: number;
  GRID_SIZE: number;
  TILE_SIZE: number;
  INITIAL_SPEED: number;
  SPEED_INCREMENT: number;
  MAX_SPEED: number;
  FOOD_SCORE: number;
  INPUT_BUFFER_MS: number;
}
