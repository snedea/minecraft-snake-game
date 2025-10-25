/**
 * UI renderer for HUD, menus, and text
 */

import type { GameState } from '../types';
import { COLORS } from '../utils/Constants';

export class UIRenderer {
  private ctx: CanvasRenderingContext2D;
  private width: number;
  private height: number;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
    this.width = ctx.canvas.width;
    this.height = ctx.canvas.height;
  }

  /**
   * Render HUD (score, high score)
   */
  renderHUD(gameState: GameState): void {
    this.ctx.font = 'bold 24px monospace';
    this.ctx.textAlign = 'left';

    // Score (top left)
    this.drawText(`Score: ${gameState.score}`, 20, 30, COLORS.UI_TEXT);

    // High score (top right)
    this.ctx.textAlign = 'right';
    this.drawText(`High: ${gameState.highScore}`, this.width - 20, 30, COLORS.UI_TEXT);
  }

  /**
   * Render menu screen
   */
  renderMenu(highScore: number): void {
    // Semi-transparent overlay
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Title
    this.ctx.font = 'bold 64px monospace';
    this.ctx.textAlign = 'center';
    this.drawText('MINECRAFT', this.width / 2, this.height / 3, '#FFD700');
    this.drawText('SNAKE', this.width / 2, this.height / 3 + 70, '#7CFC00');

    // Instructions
    this.ctx.font = 'bold 28px monospace';
    this.drawText('Press SPACE to Start', this.width / 2, this.height / 2 + 50, COLORS.UI_TEXT);

    // Controls
    this.ctx.font = '20px monospace';
    const controlsY = this.height / 2 + 120;
    this.drawText('Arrow Keys or WASD to Move', this.width / 2, controlsY, COLORS.UI_TEXT);
    this.drawText('P to Pause • M to Mute', this.width / 2, controlsY + 35, COLORS.UI_TEXT);

    // High score
    if (highScore > 0) {
      this.ctx.font = 'bold 24px monospace';
      this.drawText(
        `High Score: ${highScore}`,
        this.width / 2,
        this.height - 50,
        COLORS.FOOD_GOLD
      );
    }
  }

  /**
   * Render pause screen
   */
  renderPause(): void {
    // Semi-transparent overlay
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Pause text
    this.ctx.font = 'bold 72px monospace';
    this.ctx.textAlign = 'center';
    this.drawText('PAUSED', this.width / 2, this.height / 2, COLORS.UI_TEXT);

    // Resume instruction
    this.ctx.font = '24px monospace';
    this.drawText(
      'Press P or ESC to Resume',
      this.width / 2,
      this.height / 2 + 60,
      COLORS.UI_TEXT
    );
  }

  /**
   * Render game over screen
   */
  renderGameOver(score: number, highScore: number): void {
    // Semi-transparent overlay
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Game Over text
    this.ctx.font = 'bold 72px monospace';
    this.ctx.textAlign = 'center';
    this.drawText('GAME OVER', this.width / 2, this.height / 2 - 60, '#FF0000');

    // Score
    this.ctx.font = 'bold 36px monospace';
    this.drawText(`Score: ${score}`, this.width / 2, this.height / 2 + 20, COLORS.UI_TEXT);

    // New high score indicator
    if (score >= highScore && score > 0) {
      this.ctx.font = 'bold 28px monospace';
      this.drawText('NEW HIGH SCORE!', this.width / 2, this.height / 2 + 70, COLORS.FOOD_GOLD);
    }

    // Restart instruction
    this.ctx.font = '24px monospace';
    this.drawText(
      'Press SPACE to Restart',
      this.width / 2,
      this.height / 2 + 130,
      COLORS.UI_TEXT
    );
  }

  /**
   * Draw text with shadow for better readability
   */
  private drawText(text: string, x: number, y: number, color: string): void {
    // Shadow
    this.ctx.fillStyle = COLORS.UI_SHADOW;
    this.ctx.fillText(text, x + 2, y + 2);

    // Text
    this.ctx.fillStyle = color;
    this.ctx.fillText(text, x, y);
  }
}
