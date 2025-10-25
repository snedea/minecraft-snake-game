/**
 * Main game controller - coordinates all systems
 */

import { GameLoop } from './core/GameLoop';
import { StateMachine } from './core/StateMachine';
import { Grid } from './core/Grid';
import { Snake } from './entities/Snake';
import { Food } from './entities/Food';
import { InputSystem } from './systems/InputSystem';
import { CollisionSystem } from './systems/CollisionSystem';
import { AudioSystem } from './systems/AudioSystem';
import { SpriteRenderer } from './rendering/SpriteRenderer';
import { UIRenderer } from './rendering/UIRenderer';
import { Vector2 } from './utils/Vector2';
import { KEYS } from './utils/Constants';
import { logger } from './utils/Logger';
import type { GameState } from './types';

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  // Core systems
  private gameLoop: GameLoop;
  private stateMachine: StateMachine;
  private grid: Grid;

  // Systems
  private inputSystem: InputSystem;
  private collisionSystem: CollisionSystem;
  private audioSystem: AudioSystem;

  // Renderers
  private spriteRenderer: SpriteRenderer;
  private uiRenderer: UIRenderer;

  // Entities
  private snake: Snake;
  private food: Food;

  // Game state
  private gameState: GameState;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not get canvas 2D context');
    }
    this.ctx = ctx;

    // Initialize core systems
    this.gameLoop = new GameLoop();
    this.stateMachine = new StateMachine();
    this.grid = new Grid();

    // Initialize systems
    this.inputSystem = new InputSystem();
    this.collisionSystem = new CollisionSystem(this.grid);
    this.audioSystem = new AudioSystem();

    // Initialize renderers
    this.spriteRenderer = new SpriteRenderer(this.ctx, this.grid);
    this.uiRenderer = new UIRenderer(this.ctx);

    // Initialize entities
    const startPos = new Vector2(
      Math.floor(this.grid.width / 2),
      Math.floor(this.grid.height / 2)
    );
    this.snake = new Snake(startPos);
    this.food = new Food(this.grid.getRandomPosition());

    // Initialize game state
    this.gameState = {
      state: 'MENU',
      score: 0,
      highScore: this.loadHighScore(),
      level: 1,
      isPaused: false,
      isMuted: false,
    };

    this.setupGameLoop();
    this.setupStateCallbacks();
    this.setupWindowResize();

    logger.info('Game initialized');
  }

  /**
   * Setup game loop callbacks
   */
  private setupGameLoop(): void {
    this.gameLoop.onUpdate((deltaTime) => this.update(deltaTime));
    this.gameLoop.onRender(() => this.render());
  }

  /**
   * Setup state machine callbacks
   */
  private setupStateCallbacks(): void {
    this.stateMachine.onChange((newState, oldState) => {
      logger.info(`State changed: ${oldState} -> ${newState}`);

      if (newState === 'PLAYING' && oldState !== 'PAUSED') {
        this.startNewGame();
      }
    });
  }

  /**
   * Setup window resize handler
   */
  private setupWindowResize(): void {
    window.addEventListener('resize', () => this.handleResize());
  }

  /**
   * Handle window resize
   */
  private handleResize(): void {
    // Canvas size is fixed in this implementation
    // Could implement responsive scaling here if needed
    logger.debug('Window resized');
  }

  /**
   * Start the game
   */
  start(): void {
    this.gameLoop.start();
    logger.info('Game started');
  }

  /**
   * Update game state
   */
  private update(deltaTime: number): void {
    // Handle input
    this.handleInput();

    // Update based on current state
    const state = this.stateMachine.getState();

    if (state === 'PLAYING') {
      this.updatePlaying(deltaTime);
    }
  }

  /**
   * Handle input based on current state
   */
  private handleInput(): void {
    const state = this.stateMachine.getState();

    // Menu state
    if (state === 'MENU') {
      if (this.inputSystem.isAnyKeyPressed(KEYS.SPACE, KEYS.ENTER)) {
        this.inputSystem.consumeKey(KEYS.SPACE);
        this.inputSystem.consumeKey(KEYS.ENTER);
        this.stateMachine.setState('PLAYING');
      }
    }

    // Playing state
    else if (state === 'PLAYING') {
      // Direction controls
      if (this.inputSystem.isAnyKeyPressed(KEYS.ARROW_UP, KEYS.W)) {
        this.snake.changeDirection(Vector2.UP);
      } else if (this.inputSystem.isAnyKeyPressed(KEYS.ARROW_DOWN, KEYS.S)) {
        this.snake.changeDirection(Vector2.DOWN);
      } else if (this.inputSystem.isAnyKeyPressed(KEYS.ARROW_LEFT, KEYS.A)) {
        this.snake.changeDirection(Vector2.LEFT);
      } else if (this.inputSystem.isAnyKeyPressed(KEYS.ARROW_RIGHT, KEYS.D)) {
        this.snake.changeDirection(Vector2.RIGHT);
      }

      // Pause
      if (this.inputSystem.isAnyKeyPressed(KEYS.P, KEYS.ESCAPE)) {
        this.inputSystem.consumeKey(KEYS.P);
        this.inputSystem.consumeKey(KEYS.ESCAPE);
        this.stateMachine.setState('PAUSED');
        this.audioSystem.playSound('PAUSE');
      }
    }

    // Paused state
    else if (state === 'PAUSED') {
      if (this.inputSystem.isAnyKeyPressed(KEYS.P, KEYS.ESCAPE)) {
        this.inputSystem.consumeKey(KEYS.P);
        this.inputSystem.consumeKey(KEYS.ESCAPE);
        this.stateMachine.setState('PLAYING');
        this.audioSystem.playSound('PAUSE');
      }
    }

    // Game Over state
    else if (state === 'GAME_OVER') {
      if (this.inputSystem.isAnyKeyPressed(KEYS.SPACE, KEYS.ENTER)) {
        this.inputSystem.consumeKey(KEYS.SPACE);
        this.inputSystem.consumeKey(KEYS.ENTER);
        this.stateMachine.setState('MENU');
      }
    }

    // Mute toggle (any state)
    if (this.inputSystem.isKeyPressed(KEYS.M)) {
      this.inputSystem.consumeKey(KEYS.M);
      this.audioSystem.toggleMute();
      this.gameState.isMuted = this.audioSystem.getMuted();
    }

    // Cleanup old buffered keys
    this.inputSystem.cleanupBuffer();
  }

  /**
   * Update playing state
   */
  private updatePlaying(deltaTime: number): void {
    // Update snake
    this.snake.update(deltaTime);

    // Update collision system
    this.collisionSystem.updateSnake(this.snake);
    this.collisionSystem.updateFood(this.food);

    // Check collisions
    const head = this.snake.getHead();
    const collision = this.collisionSystem.checkCollision(head);

    if (collision === 'FOOD') {
      // Eat food
      this.snake.grow();
      this.gameState.score += this.food.value;
      this.audioSystem.playSound('EAT');

      // Spawn new food
      const newPosition = this.collisionSystem.getSafeFoodSpawn(this.snake);
      this.food.respawn(newPosition);

      logger.debug(`Food eaten! Score: ${this.gameState.score}`);
    } else if (collision === 'WALL' || collision === 'SNAKE') {
      // Game over
      this.handleGameOver();
    }
  }

  /**
   * Render game
   */
  private render(): void {
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Render background
    this.spriteRenderer.renderBackground();

    const state = this.stateMachine.getState();

    // Render game entities (for all states except menu)
    if (state !== 'MENU') {
      this.spriteRenderer.renderFood(this.food);
      this.spriteRenderer.renderSnake(this.snake);

      // Render HUD
      this.uiRenderer.renderHUD(this.gameState);
    }

    // Render state-specific UI
    if (state === 'MENU') {
      this.uiRenderer.renderMenu(this.gameState.highScore);
    } else if (state === 'PAUSED') {
      this.uiRenderer.renderPause();
    } else if (state === 'GAME_OVER') {
      this.uiRenderer.renderGameOver(this.gameState.score, this.gameState.highScore);
    }
  }

  /**
   * Start a new game
   */
  private startNewGame(): void {
    // Reset snake
    const startPos = new Vector2(
      Math.floor(this.grid.width / 2),
      Math.floor(this.grid.height / 2)
    );
    this.snake.reset(startPos);

    // Reset food
    const foodPosition = this.collisionSystem.getSafeFoodSpawn(this.snake);
    this.food.respawn(foodPosition);

    // Reset score
    this.gameState.score = 0;
    this.gameState.level = 1;

    // Clear input buffer
    this.inputSystem.clearBuffer();

    logger.info('New game started');
  }

  /**
   * Handle game over
   */
  private handleGameOver(): void {
    this.stateMachine.setState('GAME_OVER');
    this.audioSystem.playSound('GAME_OVER');

    // Update high score
    if (this.gameState.score > this.gameState.highScore) {
      this.gameState.highScore = this.gameState.score;
      this.saveHighScore(this.gameState.highScore);
      logger.info(`New high score: ${this.gameState.highScore}`);
    }

    logger.info(`Game over! Final score: ${this.gameState.score}`);
  }

  /**
   * Load high score from localStorage
   */
  private loadHighScore(): number {
    try {
      const stored = localStorage.getItem('minecraft-snake-highscore');
      return stored ? parseInt(stored, 10) : 0;
    } catch {
      return 0;
    }
  }

  /**
   * Save high score to localStorage
   */
  private saveHighScore(score: number): void {
    try {
      localStorage.setItem('minecraft-snake-highscore', score.toString());
    } catch (error) {
      logger.warn('Could not save high score:', error);
    }
  }

  /**
   * Cleanup resources
   */
  destroy(): void {
    this.gameLoop.stop();
    this.inputSystem.destroy();
    logger.info('Game destroyed');
  }
}
