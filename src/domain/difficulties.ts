export type DifficultyId =
  | 'Easy'
  | 'Medium'
  | 'Hard'
  | 'Super Hard'
  | 'Super Duper Hard';

export interface DifficultyConfig {
  id: DifficultyId;
  colorCount: number;
  capacity: number;
  labelKey: string;
}

/** Fixed difficulty table shared by random play and room codes. */
export const DIFFICULTIES: readonly DifficultyConfig[] = [
  { id: 'Easy', colorCount: 3, capacity: 4, labelKey: 'diffEasy' },
  { id: 'Medium', colorCount: 6, capacity: 4, labelKey: 'diffMedium' },
  { id: 'Hard', colorCount: 9, capacity: 5, labelKey: 'diffHard' },
  { id: 'Super Hard', colorCount: 12, capacity: 5, labelKey: 'diffExpert' },
  { id: 'Super Duper Hard', colorCount: 16, capacity: 6, labelKey: 'diffExtreme' },
];

export function getDifficulty(id: string): DifficultyConfig {
  return DIFFICULTIES.find((entry) => entry.id === id) ?? DIFFICULTIES[0];
}

export function difficultyIndex(id: string): number {
  const index = DIFFICULTIES.findIndex((entry) => entry.id === id);
  return index < 0 ? 0 : index;
}

export function isValidDifficulty(id: string): id is DifficultyId {
  return DIFFICULTIES.some((entry) => entry.id === id);
}
