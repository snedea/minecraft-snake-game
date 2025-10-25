/**
 * Item sprites (Minecraft-style food items)
 */

import { COLORS } from '../../utils/Constants';
import type { FoodType } from '../../entities/Food';

export class ItemSprites {
  /**
   * Draw food item based on type
   */
  static drawFood(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number,
    type: FoodType
  ): void {
    switch (type) {
      case 'DIAMOND':
        this.drawDiamond(ctx, x, y, size);
        break;
      case 'EMERALD':
        this.drawEmerald(ctx, x, y, size);
        break;
      case 'APPLE':
        this.drawApple(ctx, x, y, size);
        break;
      case 'GOLD':
        this.drawGold(ctx, x, y, size);
        break;
    }
  }

  /**
   * Draw diamond (cyan diamond shape)
   */
  private static drawDiamond(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number
  ): void {
    const cx = x + size / 2;
    const cy = y + size / 2;

    ctx.fillStyle = COLORS.FOOD_DIAMOND;
    ctx.beginPath();
    ctx.moveTo(cx, y);
    ctx.lineTo(x + size, cy);
    ctx.lineTo(cx, y + size);
    ctx.lineTo(x, cy);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  /**
   * Draw emerald (green square rotated)
   */
  private static drawEmerald(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number
  ): void {
    ctx.fillStyle = COLORS.FOOD_EMERALD;
    ctx.fillRect(x + size * 0.25, y, size * 0.5, size);
    ctx.fillRect(x, y + size * 0.25, size, size * 0.5);

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + size * 0.25, y, size * 0.5, size);
    ctx.strokeRect(x, y + size * 0.25, size, size * 0.5);
  }

  /**
   * Draw apple (red circle with stem)
   */
  private static drawApple(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number
  ): void {
    const cx = x + size / 2;
    const cy = y + size / 2;

    // Apple body
    ctx.fillStyle = COLORS.FOOD_APPLE;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Stem
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(cx - size * 0.05, y + size * 0.1, size * 0.1, size * 0.2);
  }

  /**
   * Draw gold ingot (yellow rectangle)
   */
  private static drawGold(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number
  ): void {
    ctx.fillStyle = COLORS.FOOD_GOLD;
    ctx.fillRect(x + size * 0.1, y + size * 0.3, size * 0.8, size * 0.4);

    // Shine effect
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fillRect(x + size * 0.15, y + size * 0.35, size * 0.3, size * 0.1);

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + size * 0.1, y + size * 0.3, size * 0.8, size * 0.4);
  }
}
