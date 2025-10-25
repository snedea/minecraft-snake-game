import { describe, it, expect, beforeEach } from 'vitest';
import { CollisionSystem } from '../../src/systems/CollisionSystem';
import { Grid } from '../../src/core/Grid';
import { Snake } from '../../src/entities/Snake';
import { Food } from '../../src/entities/Food';
import { Vector2 } from '../../src/utils/Vector2';

describe('CollisionSystem', () => {
  let collisionSystem: CollisionSystem;
  let grid: Grid;
  let snake: Snake;
  let food: Food;

  beforeEach(() => {
    grid = new Grid();
    collisionSystem = new CollisionSystem(grid);
    snake = new Snake(new Vector2(10, 10));
    food = new Food(new Vector2(15, 15));
  });

  it('should detect wall collision', () => {
    const collision = collisionSystem.checkCollision(new Vector2(-1, 0));
    expect(collision).toBe('WALL');
  });

  it('should detect food collision', () => {
    collisionSystem.updateFood(food);

    const collision = collisionSystem.checkCollision(food.position);
    expect(collision).toBe('FOOD');
  });

  it('should detect snake collision', () => {
    collisionSystem.updateSnake(snake);

    // Check collision with snake body (not head)
    const bodySegment = snake.getSegments()[1];
    const collision = collisionSystem.checkCollision(bodySegment);

    expect(collision).toBe('SNAKE');
  });

  it('should detect no collision in empty space', () => {
    collisionSystem.updateSnake(snake);
    collisionSystem.updateFood(food);

    const collision = collisionSystem.checkCollision(new Vector2(20, 20));
    expect(collision).toBe('NONE');
  });

  it('should get safe food spawn position', () => {
    collisionSystem.updateSnake(snake);

    const safePosition = collisionSystem.getSafeFoodSpawn(snake);

    expect(grid.isInBounds(safePosition)).toBe(true);
    expect(collisionSystem.isOccupiedBySnake(safePosition)).toBe(false);
  });
});
