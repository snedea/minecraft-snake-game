/**
 * Audio system for sound effects (optional, basic implementation)
 */

import { logger } from '../utils/Logger';

export type SoundEffect = 'EAT' | 'GAME_OVER' | 'PAUSE';

export class AudioSystem {
  private audioContext: AudioContext | null = null;
  private isMuted = false;

  constructor() {
    this.initAudioContext();
  }

  /**
   * Initialize Web Audio API context
   */
  private initAudioContext(): void {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      logger.info('AudioSystem initialized');
    } catch (error) {
      logger.warn('Web Audio API not supported:', error);
    }
  }

  /**
   * Play a sound effect
   */
  playSound(effect: SoundEffect): void {
    if (this.isMuted || !this.audioContext) {
      return;
    }

    switch (effect) {
      case 'EAT':
        this.playEatSound();
        break;
      case 'GAME_OVER':
        this.playGameOverSound();
        break;
      case 'PAUSE':
        this.playPauseSound();
        break;
    }
  }

  /**
   * Play eat food sound (high pitch beep)
   */
  private playEatSound(): void {
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'square';

    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      this.audioContext.currentTime + 0.1
    );

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 0.1);
  }

  /**
   * Play game over sound (descending tone)
   */
  private playGameOverSound(): void {
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      100,
      this.audioContext.currentTime + 0.5
    );
    oscillator.type = 'sawtooth';

    gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      this.audioContext.currentTime + 0.5
    );

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 0.5);
  }

  /**
   * Play pause sound (short beep)
   */
  private playPauseSound(): void {
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = 600;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      this.audioContext.currentTime + 0.05
    );

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 0.05);
  }

  /**
   * Toggle mute
   */
  toggleMute(): void {
    this.isMuted = !this.isMuted;
    logger.info(`Audio ${this.isMuted ? 'muted' : 'unmuted'}`);
  }

  /**
   * Set mute state
   */
  setMuted(muted: boolean): void {
    this.isMuted = muted;
  }

  /**
   * Check if muted
   */
  getMuted(): boolean {
    return this.isMuted;
  }
}
