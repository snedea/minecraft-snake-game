/**
 * Food entity
 */

import { Entity } from './Entity';
import { Vector2 } from '../utils/Vector2';

export type FoodType = 'DIAMOND' | 'EMERALD' | 'APPLE' | 'GOLD';

export class Food extends Entity {
  public type: FoodType;
  public value: number;

  constructor(position: Vector2, type?: FoodType) {
    super(position);
    this.type = type || this.getRandomType();
    this.value = this.getValueForType(this.type);
  }

  /**
   * Food doesn't need updates (static)
   */
  update(_deltaTime: number): void {
    // No update logic needed
  }

  /**
   * Get a random food type
   */
  private getRandomType(): FoodType {
    const types: FoodType[] = ['DIAMOND', 'EMERALD', 'APPLE', 'GOLD'];
    const weights = [0.15, 0.25, 0.4, 0.2]; // Rare to common
    const random = Math.random();

    let cumulative = 0;
    for (let i = 0; i < types.length; i++) {
      cumulative += weights[i];
      if (random <= cumulative) {
        return types[i];
      }
    }

    return 'APPLE';
  }

  /**
   * Get point value for food type
   */
  private getValueForType(type: FoodType): number {
    const values: Record<FoodType, number> = {
      DIAMOND: 50,
      EMERALD: 30,
      APPLE: 10,
      GOLD: 20,
    };
    return values[type];
  }

  /**
   * Respawn at new position
   */
  respawn(newPosition: Vector2, newType?: FoodType): void {
    this.position = newPosition;
    this.type = newType || this.getRandomType();
    this.value = this.getValueForType(this.type);
  }
}
