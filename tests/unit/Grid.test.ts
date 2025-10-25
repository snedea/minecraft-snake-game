import { describe, it, expect } from 'vitest';
import { Grid } from '../../src/core/Grid';
import { Vector2 } from '../../src/utils/Vector2';

describe('Grid', () => {
  const grid = new Grid();

  it('should check if position is in bounds', () => {
    expect(grid.isInBounds(new Vector2(0, 0))).toBe(true);
    expect(grid.isInBounds(new Vector2(10, 10))).toBe(true);
    expect(grid.isInBounds(new Vector2(-1, 0))).toBe(false);
    expect(grid.isInBounds(new Vector2(0, -1))).toBe(false);
    expect(grid.isInBounds(new Vector2(grid.width, 0))).toBe(false);
    expect(grid.isInBounds(new Vector2(0, grid.height))).toBe(false);
  });

  it('should convert grid to pixel coordinates', () => {
    const gridPos = new Vector2(5, 5);
    const pixelPos = grid.gridToPixel(gridPos);

    expect(pixelPos.x).toBe(gridPos.x * grid.tileSize);
    expect(pixelPos.y).toBe(gridPos.y * grid.tileSize);
  });

  it('should convert pixel to grid coordinates', () => {
    const pixelPos = new Vector2(100, 100);
    const gridPos = grid.pixelToGrid(pixelPos);

    expect(gridPos.x).toBe(Math.floor(pixelPos.x / grid.tileSize));
    expect(gridPos.y).toBe(Math.floor(pixelPos.y / grid.tileSize));
  });

  it('should generate random position within bounds', () => {
    for (let i = 0; i < 100; i++) {
      const pos = grid.getRandomPosition();
      expect(grid.isInBounds(pos)).toBe(true);
    }
  });

  it('should get cell center in pixel coordinates', () => {
    const gridPos = new Vector2(5, 5);
    const center = grid.getCellCenter(gridPos);

    const pixelPos = grid.gridToPixel(gridPos);
    expect(center.x).toBe(pixelPos.x + grid.tileSize / 2);
    expect(center.y).toBe(pixelPos.y + grid.tileSize / 2);
  });
});
