/**
 * Snake sprites (blocky Minecraft style)
 */

import { COLORS } from '../../utils/Constants';

export class SnakeSprites {
  /**
   * Draw snake head
   */
  static drawHead(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number
  ): void {
    // Base color
    ctx.fillStyle = COLORS.SNAKE_HEAD;
    ctx.fillRect(x, y, size, size);

    // Eyes (white squares)
    const eyeSize = Math.floor(size / 5);
    const eyeOffset = Math.floor(size / 4);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x + eyeOffset, y + eyeOffset, eyeSize, eyeSize);
    ctx.fillRect(x + size - eyeOffset - eyeSize, y + eyeOffset, eyeSize, eyeSize);

    // Pupils
    const pupilSize = Math.max(1, Math.floor(eyeSize / 2));
    ctx.fillStyle = '#000000';
    ctx.fillRect(
      x + eyeOffset + Math.floor(eyeSize / 4),
      y + eyeOffset + Math.floor(eyeSize / 4),
      pupilSize,
      pupilSize
    );
    ctx.fillRect(
      x + size - eyeOffset - eyeSize + Math.floor(eyeSize / 4),
      y + eyeOffset + Math.floor(eyeSize / 4),
      pupilSize,
      pupilSize
    );

    // Border
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, size, size);
  }

  /**
   * Draw snake body segment
   */
  static drawBody(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number
  ): void {
    // Base color
    ctx.fillStyle = COLORS.SNAKE_BODY;
    ctx.fillRect(x, y, size, size);

    // Add scale texture
    const scaleSize = Math.floor(size / 4);
    for (let sy = 0; sy < size; sy += scaleSize) {
      for (let sx = 0; sx < size; sx += scaleSize) {
        if ((sx / scaleSize + sy / scaleSize) % 2 === 0) {
          ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
          ctx.fillRect(x + sx, y + sy, scaleSize, scaleSize);
        }
      }
    }

    // Border
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, size, size);
  }
}
