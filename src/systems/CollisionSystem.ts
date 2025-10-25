/**
 * Collision detection system using spatial hash
 */

import { Vector2 } from '../utils/Vector2';
import { Grid } from '../core/Grid';
import type { CollisionType } from '../types';
import type { Snake } from '../entities/Snake';
import type { Food } from '../entities/Food';

export class CollisionSystem {
  private grid: Grid;
  private snakeMap: Map<string, boolean> = new Map();
  private foodPosition: Vector2 | null = null;

  constructor(grid: Grid) {
    this.grid = grid;
  }

  /**
   * Update spatial hash for snake segments
   */
  updateSnake(snake: Snake): void {
    this.snakeMap.clear();

    // Don't add head to map (can't collide with itself on same frame)
    const segments = snake.getSegments();
    for (let i = 1; i < segments.length; i++) {
      const key = segments[i].toString();
      this.snakeMap.set(key, true);
    }
  }

  /**
   * Update food position
   */
  updateFood(food: Food): void {
    this.foodPosition = food.position;
  }

  /**
   * Check collision at a position
   */
  checkCollision(position: Vector2): CollisionType {
    // Check walls
    if (!this.grid.isInBounds(position)) {
      return 'WALL';
    }

    // Check food
    if (this.foodPosition && position.equals(this.foodPosition)) {
      return 'FOOD';
    }

    // Check snake body
    const key = position.toString();
    if (this.snakeMap.has(key)) {
      return 'SNAKE';
    }

    return 'NONE';
  }

  /**
   * Check if position is occupied by snake
   */
  isOccupiedBySnake(position: Vector2): boolean {
    return this.snakeMap.has(position.toString());
  }

  /**
   * Get a safe spawn position for food (not occupied by snake)
   */
  getSafeFoodSpawn(_snake: Snake): Vector2 {
    let position: Vector2;
    let attempts = 0;
    const maxAttempts = 100;

    do {
      position = this.grid.getRandomPosition();
      attempts++;

      if (attempts >= maxAttempts) {
        // Fallback: find first empty cell
        for (let y = 0; y < this.grid.height; y++) {
          for (let x = 0; x < this.grid.width; x++) {
            const testPos = new Vector2(x, y);
            if (!this.isOccupiedBySnake(testPos)) {
              return testPos;
            }
          }
        }

        // If grid is full, return random position anyway
        return this.grid.getRandomPosition();
      }
    } while (this.isOccupiedBySnake(position));

    return position;
  }
}
