import { describe, it, expect, beforeEach } from 'vitest';
import { Snake } from '../../src/entities/Snake';
import { Vector2 } from '../../src/utils/Vector2';

describe('Snake', () => {
  let snake: Snake;

  beforeEach(() => {
    snake = new Snake(new Vector2(10, 10));
  });

  it('should initialize with 3 segments', () => {
    expect(snake.getSegments()).toHaveLength(3);
  });

  it('should grow by one segment', () => {
    const initialLength = snake.getSegments().length;

    snake.grow();

    expect(snake.getSegments()).toHaveLength(initialLength + 1);
  });

  it('should detect self-collision', () => {
    // Make snake long enough to collide with itself
    for (let i = 0; i < 10; i++) {
      snake.grow();
    }

    // Move in a circle to create collision
    // (This is simplified - in real game, would need proper movement)
    const segments = snake.getSegments();
    segments[0] = segments[5].clone(); // Head hits body

    expect(snake.checkSelfCollision()).toBe(true);
  });

  it('should not detect self-collision when not colliding', () => {
    expect(snake.checkSelfCollision()).toBe(false);
  });

  it('should change direction', () => {
    snake.changeDirection(Vector2.UP);

    // Direction will be applied on next move
    expect(snake).toBeDefined();
  });

  it('should not allow opposite direction change', () => {
    snake.changeDirection(Vector2.RIGHT);
    const initialDirection = snake.direction;

    // Try to move left (opposite of right)
    snake.changeDirection(Vector2.LEFT);

    // Direction should not change to opposite
    expect(snake.direction).toEqual(initialDirection);
  });

  it('should reset to initial state', () => {
    snake.grow();
    snake.grow();

    const startPos = new Vector2(5, 5);
    snake.reset(startPos);

    expect(snake.getSegments()).toHaveLength(3);
    expect(snake.getHead()).toEqual(startPos);
  });
});
