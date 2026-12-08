import { describe, expect, it } from 'vitest';
import { DIFFICULTIES } from '../src/domain/difficulties';
import { decodeRoomCode, encodeRoomCode } from '../src/domain/room_code';

describe('room codes', () => {
  it('encodes the difficulty index and seed', () => {
    expect(encodeRoomCode('Easy', 123456)).toBe('0-123456');
    expect(encodeRoomCode('Medium', 123456)).toBe('1-123456');
    expect(encodeRoomCode('Hard', 123456)).toBe('2-123456');
    expect(encodeRoomCode('Super Hard', 123456)).toBe('3-123456');
    expect(encodeRoomCode('Super Duper Hard', 123456)).toBe('4-123456');
  });

  it('round-trips every supported difficulty', () => {
    for (let i = 0; i < DIFFICULTIES.length; i++) {
      const code = encodeRoomCode(DIFFICULTIES[i].id, 100000 + i);
      const decoded = decodeRoomCode(code);
      expect(decoded).toEqual({ difficulty: DIFFICULTIES[i].id, seed: 100000 + i });
    }
  });

  it('ignores surrounding whitespace', () => {
    expect(decodeRoomCode('  2-483920  ')).toEqual({ difficulty: 'Hard', seed: 483920 });
  });

  it('rejects malformed room codes', () => {
    for (const code of ['', '5-1', '-1', '1-', 'a-b', '1-2-3', '1.5-2', '1-4294967296', '01-2x']) {
      expect(decodeRoomCode(code), code).toBeNull();
    }
  });

  it('clamps seeds when encoding', () => {
    expect(encodeRoomCode('Easy', -5)).toBe('0-0');
    expect(encodeRoomCode('Easy', 4294967296)).toBe('0-4294967295');
  });
});
