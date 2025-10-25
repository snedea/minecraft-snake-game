/**
 * Main sprite renderer
 */

import { Grid } from '../core/Grid';
import { Vector2 } from '../utils/Vector2';
import type { Snake } from '../entities/Snake';
import type { Food } from '../entities/Food';
import { BlockSprites } from './sprites/BlockSprites';
import { SnakeSprites } from './sprites/SnakeSprites';
import { ItemSprites } from './sprites/ItemSprites';
import { COLORS } from '../utils/Constants';

export class SpriteRenderer {
  private ctx: CanvasRenderingContext2D;
  private grid: Grid;
  private tileSize: number;

  constructor(ctx: CanvasRenderingContext2D, grid: Grid) {
    this.ctx = ctx;
    this.grid = grid;
    this.tileSize = grid.tileSize;
  }

  /**
   * Render the background
   */
  renderBackground(): void {
    // Sky blue background
    this.ctx.fillStyle = COLORS.BACKGROUND;
    this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);

    // Draw grass blocks as background tiles
    for (let y = 0; y < this.grid.height; y++) {
      for (let x = 0; x < this.grid.width; x++) {
        const pixelPos = this.grid.gridToPixel(new Vector2(x, y));
        BlockSprites.drawGrassBlock(
          this.ctx,
          pixelPos.x,
          pixelPos.y,
          this.tileSize
        );
      }
    }
  }

  /**
   * Render the snake
   */
  renderSnake(snake: Snake): void {
    const segments = snake.getSegments();

    // Draw body segments (skip head)
    for (let i = 1; i < segments.length; i++) {
      const segment = segments[i];
      const pixelPos = this.grid.gridToPixel(segment);

      SnakeSprites.drawBody(
        this.ctx,
        pixelPos.x,
        pixelPos.y,
        this.tileSize
      );
    }

    // Draw head
    const head = segments[0];
    const headPixelPos = this.grid.gridToPixel(head);

    SnakeSprites.drawHead(
      this.ctx,
      headPixelPos.x,
      headPixelPos.y,
      this.tileSize
    );
  }

  /**
   * Render food item
   */
  renderFood(food: Food): void {
    const pixelPos = this.grid.gridToPixel(food.position);

    ItemSprites.drawFood(
      this.ctx,
      pixelPos.x,
      pixelPos.y,
      this.tileSize,
      food.type
    );
  }
}
