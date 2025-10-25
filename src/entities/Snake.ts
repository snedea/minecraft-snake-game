/**
 * Snake entity with movement and collision logic
 */

import { Entity } from './Entity';
import { Vector2 } from '../utils/Vector2';
import { CONFIG } from '../utils/Constants';
import { logger } from '../utils/Logger';

export class Snake extends Entity {
  public segments: Vector2[] = [];
  public direction: Vector2;
  public nextDirection: Vector2;
  public speed: number;
  private moveTimer = 0;
  private moveInterval: number;

  constructor(startPosition: Vector2, startDirection: Vector2 = Vector2.RIGHT) {
    super(startPosition);

    // Initialize snake with 3 segments
    this.segments = [
      startPosition.clone(),
      startPosition.add(Vector2.LEFT),
      startPosition.add(Vector2.LEFT).add(Vector2.LEFT),
    ];

    this.direction = startDirection;
    this.nextDirection = startDirection;
    this.speed = CONFIG.INITIAL_SPEED;
    this.moveInterval = 1000 / this.speed; // ms per tile
  }

  /**
   * Update snake position
   */
  update(deltaTime: number): void {
    this.moveTimer += deltaTime;

    if (this.moveTimer >= this.moveInterval) {
      this.move();
      this.moveTimer = 0;
    }
  }

  /**
   * Move snake forward one tile
   */
  private move(): void {
    // Apply buffered direction change
    if (!this.isOppositeDirection(this.nextDirection)) {
      this.direction = this.nextDirection;
    }

    // Calculate new head position
    const head = this.segments[0];
    const newHead = head.add(this.direction);

    // Add new head
    this.segments.unshift(newHead);

    // Remove tail (will be kept if growing)
    this.segments.pop();

    this.position = newHead;
  }

  /**
   * Grow snake by one segment
   */
  grow(): void {
    // Add segment at tail
    const tail = this.segments[this.segments.length - 1];
    this.segments.push(tail.clone());

    // Increase speed
    this.speed = Math.min(this.speed + CONFIG.SPEED_INCREMENT, CONFIG.MAX_SPEED);
    this.moveInterval = 1000 / this.speed;

    logger.debug(`Snake grew to ${this.segments.length} segments, speed: ${this.speed}`);
  }

  /**
   * Change direction (buffered)
   */
  changeDirection(newDirection: Vector2): void {
    if (!this.isOppositeDirection(newDirection)) {
      this.nextDirection = newDirection;
    }
  }

  /**
   * Check if a direction is opposite to current direction
   */
  private isOppositeDirection(dir: Vector2): boolean {
    return (
      (this.direction.equals(Vector2.UP) && dir.equals(Vector2.DOWN)) ||
      (this.direction.equals(Vector2.DOWN) && dir.equals(Vector2.UP)) ||
      (this.direction.equals(Vector2.LEFT) && dir.equals(Vector2.RIGHT)) ||
      (this.direction.equals(Vector2.RIGHT) && dir.equals(Vector2.LEFT))
    );
  }

  /**
   * Check if snake collides with itself
   */
  checkSelfCollision(): boolean {
    const head = this.segments[0];

    // Check if head position matches any body segment
    for (let i = 1; i < this.segments.length; i++) {
      if (head.equals(this.segments[i])) {
        return true;
      }
    }

    return false;
  }

  /**
   * Get head position
   */
  getHead(): Vector2 {
    return this.segments[0];
  }

  /**
   * Get all segment positions
   */
  getSegments(): Vector2[] {
    return this.segments;
  }

  /**
   * Reset snake to initial state
   */
  reset(startPosition: Vector2): void {
    this.segments = [
      startPosition.clone(),
      startPosition.add(Vector2.LEFT),
      startPosition.add(Vector2.LEFT).add(Vector2.LEFT),
    ];

    this.position = startPosition;
    this.direction = Vector2.RIGHT;
    this.nextDirection = Vector2.RIGHT;
    this.speed = CONFIG.INITIAL_SPEED;
    this.moveInterval = 1000 / this.speed;
    this.moveTimer = 0;
  }
}
