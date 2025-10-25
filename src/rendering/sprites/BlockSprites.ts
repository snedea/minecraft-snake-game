/**
 * Minecraft-style block sprites (programmatic generation)
 */

import { COLORS } from '../../utils/Constants';

export class BlockSprites {
  /**
   * Draw a grass block (green top, brown sides)
   */
  static drawGrassBlock(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number
  ): void {
    // Top (bright green)
    ctx.fillStyle = COLORS.GRASS_TOP;
    ctx.fillRect(x, y, size, size * 0.3);

    // Side (brown)
    ctx.fillStyle = COLORS.GRASS_SIDE;
    ctx.fillRect(x, y + size * 0.3, size, size * 0.7);

    // Add pixel noise texture
    this.addNoise(ctx, x, y, size, 0.05);

    // Border
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, size, size);
  }

  /**
   * Draw a dirt block
   */
  static drawDirtBlock(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number
  ): void {
    ctx.fillStyle = COLORS.DIRT;
    ctx.fillRect(x, y, size, size);

    // Add texture
    this.addNoise(ctx, x, y, size, 0.1);

    // Border
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, size, size);
  }

  /**
   * Draw a stone block
   */
  static drawStoneBlock(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number
  ): void {
    ctx.fillStyle = COLORS.STONE;
    ctx.fillRect(x, y, size, size);

    // Add texture
    this.addNoise(ctx, x, y, size, 0.15);

    // Border
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, size, size);
  }

  /**
   * Add pixel noise texture to a block
   */
  private static addNoise(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number,
    density: number
  ): void {
    const pixelSize = Math.max(1, Math.floor(size / 20));

    for (let py = 0; py < size; py += pixelSize) {
      for (let px = 0; px < size; px += pixelSize) {
        if (Math.random() < density) {
          const brightness = Math.random() > 0.5 ? 20 : -20;
          ctx.fillStyle = `rgba(0, 0, 0, ${Math.abs(brightness) / 100})`;
          ctx.fillRect(x + px, y + py, pixelSize, pixelSize);
        }
      }
    }
  }
}
