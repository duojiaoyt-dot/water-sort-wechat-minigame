import { describe, expect, it } from 'vitest';
import {
  Countdown,
  formatTime,
  shouldGameHaveTimer,
  timerDurationForColorCount,
} from '../src/domain/timer';

describe('timer rules', () => {
  it('enables timers only for normal level 4+ and non-easy random puzzles', () => {
    expect(shouldGameHaveTimer({ timerEnabled: false, isRandom: false, levelNumber: 10, difficulty: '' })).toBe(false);
    expect(shouldGameHaveTimer({ timerEnabled: true, isRandom: false, levelNumber: 3, difficulty: '' })).toBe(false);
    expect(shouldGameHaveTimer({ timerEnabled: true, isRandom: false, levelNumber: 4, difficulty: '' })).toBe(true);
    expect(shouldGameHaveTimer({ timerEnabled: true, isRandom: true, levelNumber: -1, difficulty: 'Easy' })).toBe(false);
    expect(shouldGameHaveTimer({ timerEnabled: true, isRandom: true, levelNumber: -1, difficulty: 'Medium' })).toBe(true);
  });

  it('computes duration as round((30 + colors * 15) * 1.5)', () => {
    expect(timerDurationForColorCount(3)).toBe(113);
    expect(timerDurationForColorCount(6)).toBe(180);
    expect(timerDurationForColorCount(16)).toBe(405);
  });

  it('formats mm:ss', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(9)).toBe('0:09');
    expect(formatTime(65)).toBe('1:05');
    expect(formatTime(405)).toBe('6:45');
    expect(formatTime(-5)).toBe('0:00');
  });

  it('counts down whole seconds and fires once', () => {
    const countdown = new Countdown(3);
    expect(countdown.tick(0.4)).toBe(false);
    expect(countdown.remaining).toBe(3);
    expect(countdown.tick(0.7)).toBe(false);
    expect(countdown.remaining).toBe(2);
    expect(countdown.tick(5)).toBe(true);
    expect(countdown.remaining).toBe(0);
    expect(countdown.tick(1)).toBe(false);
  });

  it('handles a disabled timer', () => {
    const countdown = new Countdown(null);
    expect(countdown.tick(100)).toBe(false);
    expect(countdown.remaining).toBeNull();
    countdown.reset(2);
    expect(countdown.remaining).toBe(2);
  });
});
