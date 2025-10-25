/**
 * 2D Vector class for position and direction calculations
 */

export class Vector2 {
  constructor(public x: number, public y: number) {}

  /**
   * Check if two vectors are equal
   */
  equals(other: Vector2): boolean {
    return this.x === other.x && this.y === other.y;
  }

  /**
   * Add two vectors
   */
  add(other: Vector2): Vector2 {
    return new Vector2(this.x + other.x, this.y + other.y);
  }

  /**
   * Multiply vector by scalar
   */
  multiply(scalar: number): Vector2 {
    return new Vector2(this.x * scalar, this.y * scalar);
  }

  /**
   * Get Manhattan distance to another vector
   */
  manhattanDistance(other: Vector2): number {
    return Math.abs(this.x - other.x) + Math.abs(this.y - other.y);
  }

  /**
   * Convert to string for spatial hash keys
   */
  toString(): string {
    return `${this.x},${this.y}`;
  }

  /**
   * Clone the vector
   */
  clone(): Vector2 {
    return new Vector2(this.x, this.y);
  }

  /**
   * Static direction vectors
   */
  static readonly UP = new Vector2(0, -1);
  static readonly DOWN = new Vector2(0, 1);
  static readonly LEFT = new Vector2(-1, 0);
  static readonly RIGHT = new Vector2(1, 0);
  static readonly ZERO = new Vector2(0, 0);
}
