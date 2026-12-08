import { DIFFICULTIES, difficultyIndex, type DifficultyId } from './difficulties';

export interface RoomCodeData {
  difficulty: DifficultyId;
  seed: number;
}

/** Room code format: `<difficultyIndex>-<seed>`, e.g. `2-483920`. */
export function encodeRoomCode(difficulty: string, seed: number): string {
  const index = difficultyIndex(difficulty);
  const safeSeed = Math.max(0, Math.min(0xffffffff, Math.floor(seed)));
  return `${index}-${safeSeed}`;
}

export function decodeRoomCode(raw: string): RoomCodeData | null {
  if (typeof raw !== 'string') return null;
  const clean = raw.trim();
  const match = /^(\d{1,2})\s*-\s*(\d{1,10})$/.exec(clean);
  if (!match) return null;
  const index = Number(match[1]);
  const seed = Number(match[2]);
  if (!Number.isInteger(index) || index < 0 || index >= DIFFICULTIES.length) return null;
  if (!Number.isSafeInteger(seed) || seed < 0 || seed > 0xffffffff) return null;
  return { difficulty: DIFFICULTIES[index].id, seed };
}
