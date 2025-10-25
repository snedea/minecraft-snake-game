/**
 * Grid coordinate system for the game world
 */

import { Vector2 } from '../utils/Vector2';
import { CONFIG } from '../utils/Constants';

export class Grid {
  readonly width: number;
  readonly height: number;
  readonly tileSize: number;

  constructor() {
    this.tileSize = CONFIG.TILE_SIZE;
    this.width = Math.floor(CONFIG.CANVAS_WIDTH / this.tileSize);
    this.height = Math.floor(CONFIG.CANVAS_HEIGHT / this.tileSize);
  }

  /**
   * Check if a position is within grid boundaries
   */
  isInBounds(position: Vector2): boolean {
    return (
      position.x >= 0 &&
      position.x < this.width &&
      position.y >= 0 &&
      position.y < this.height
    );
  }

  /**
   * Convert grid coordinates to pixel coordinates
   */
  gridToPixel(gridPos: Vector2): Vector2 {
    return new Vector2(
      gridPos.x * this.tileSize,
      gridPos.y * this.tileSize
    );
  }

  /**
   * Convert pixel coordinates to grid coordinates
   */
  pixelToGrid(pixelPos: Vector2): Vector2 {
    return new Vector2(
      Math.floor(pixelPos.x / this.tileSize),
      Math.floor(pixelPos.y / this.tileSize)
    );
  }

  /**
   * Get a random position within the grid
   */
  getRandomPosition(): Vector2 {
    return new Vector2(
      Math.floor(Math.random() * this.width),
      Math.floor(Math.random() * this.height)
    );
  }

  /**
   * Get center of a grid cell in pixel coordinates
   */
  getCellCenter(gridPos: Vector2): Vector2 {
    const pixelPos = this.gridToPixel(gridPos);
    return new Vector2(
      pixelPos.x + this.tileSize / 2,
      pixelPos.y + this.tileSize / 2
    );
  }
}
