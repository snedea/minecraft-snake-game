/**
 * Base entity class
 */

import { Vector2 } from '../utils/Vector2';

export abstract class Entity {
  constructor(public position: Vector2) {}

  abstract update(deltaTime: number): void;
}
