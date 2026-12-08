import { describe, expect, it } from 'vitest';
import {
  MemoryStorage,
  STORAGE_KEY,
  StorageRepository,
  defaultSettings,
  type SavedGame,
} from '../src/storage/storage_repository';

function savedGame(overrides: Partial<SavedGame> = {}): SavedGame {
  return {
    mode: 'level',
    levelNumber: 1,
    difficulty: null,
    seed: 1,
    colorCount: 3,
    capacity: 4,
    optimalMoves: 10,
    tubes: [
      { colors: [0, 1], capacity: 4 },
      { colors: [1, 0], capacity: 4 },
      { colors: [], capacity: 4 },
      { colors: [], capacity: 4 },
    ],
    moves: 2,
    history: [{ tubes: [{ colors: [0, 1], capacity: 4 }, { colors: [1, 0], capacity: 4 }, { colors: [], capacity: 4 }], moves: 1 }],
    timeLeft: 90,
    ...overrides,
  };
}

describe('storage repository', () => {
  it('creates a default Chinese profile and settings', () => {
    const repo = new StorageRepository(new MemoryStorage(), '玩家 1');
    expect(repo.getProfiles()).toHaveLength(1);
    expect(repo.getActiveProfile().name).toBe('玩家 1');
    expect(repo.getProgress()).toEqual({ currentLevel: 1, highestLevelCompleted: 0, totalMoves: 0 });
    expect(repo.getSettings().locale).toBe('zh');
    expect(repo.getSettings().waterColors).toHaveLength(16);
  });

  it('persists settings and progress across repository instances', () => {
    const storage = new MemoryStorage();
    const repo = new StorageRepository(storage);
    repo.updateSettings({ timerEnabled: false, themePack: 'ocean', tubeSize: 'wide' });
    repo.recordLevelCompletion(2, 15, 3);
    const reopened = new StorageRepository(storage);
    expect(reopened.getSettings().timerEnabled).toBe(false);
    expect(reopened.getSettings().themePack).toBe('ocean');
    expect(reopened.getSettings().tubeSize).toBe('wide');
    expect(reopened.getProgress().currentLevel).toBe(3);
    expect(reopened.getAllStars()['2']).toBe(3);
  });

  it('keeps profiles fully isolated', () => {
    const repo = new StorageRepository(new MemoryStorage());
    const first = repo.getActiveProfile().id;
    repo.recordLevelCompletion(1, 5, 3);
    repo.updateSettings({ themePack: 'forest', timerEnabled: false });
    const second = repo.createProfile('Second', '🌊');
    expect(repo.getActiveProfile().id).toBe(second.id);
    expect(repo.getProgress().currentLevel).toBe(1);
    expect(repo.getAllStars()).toEqual({});
    expect(repo.getSettings().themePack).toBe('midnight');
    expect(repo.getSettings().timerEnabled).toBe(true);
    repo.recordLevelCompletion(4, 8, 2);
    repo.switchProfile(first);
    expect(repo.getProgress().currentLevel).toBe(2);
    expect(repo.getProgress().highestLevelCompleted).toBe(1);
    expect(repo.getSettings().themePack).toBe('forest');
    expect(repo.getAllStars()).toEqual({ '1': 3 });
  });

  it('stores and restores a full active game snapshot', () => {
    const repo = new StorageRepository(new MemoryStorage());
    repo.saveActiveGame(savedGame());
    const loaded = repo.getActiveGame();
    expect(loaded?.moves).toBe(2);
    expect(loaded?.timeLeft).toBe(90);
    expect(loaded?.history).toHaveLength(1);
    expect(loaded?.tubes[0].colors).toEqual([0, 1]);
    expect(repo.getActiveGame()).not.toBe(loaded);
    repo.clearActiveGame();
    expect(repo.getActiveGame()).toBeNull();
  });

  it('does not let random completion touch level progress or stars', () => {
    const repo = new StorageRepository(new MemoryStorage());
    repo.recordRandomCompletion(34);
    expect(repo.getProgress()).toEqual({ currentLevel: 1, highestLevelCompleted: 0, totalMoves: 34 });
    expect(repo.getAllStars()).toEqual({});
  });

  it('keeps the best stars for a replayed level', () => {
    const repo = new StorageRepository(new MemoryStorage());
    repo.recordLevelCompletion(1, 10, 3);
    repo.recordLevelCompletion(1, 30, 1);
    expect(repo.getAllStars()['1']).toBe(3);
  });

  it('degrades safely when the stored JSON is corrupt', () => {
    const storage = new MemoryStorage();
    storage.set(STORAGE_KEY, '{not valid json');
    expect(() => new StorageRepository(storage)).not.toThrow();
    const repo = new StorageRepository(storage);
    expect(repo.getProfiles()).toHaveLength(1);
    expect(repo.getSettings().locale).toBe('zh');
  });

  it('drops an invalid saved game without breaking the profile', () => {
    const storage = new MemoryStorage();
    const repo = new StorageRepository(storage);
    const parsed = JSON.parse(storage.get(STORAGE_KEY) as string);
    parsed.activeGameByProfile[repo.getActiveProfile().id] = { mode: 'level', tubes: 'bad' };
    storage.set(STORAGE_KEY, JSON.stringify(parsed));
    const reopened = new StorageRepository(storage);
    expect(reopened.getActiveGame()).toBeNull();
    expect(reopened.getActiveProfile().id).toBe(repo.getActiveProfile().id);
  });

  it('sanitises invalid settings', () => {
    const storage = new MemoryStorage();
    const repo = new StorageRepository(storage);
    const parsed = JSON.parse(storage.get(STORAGE_KEY) as string);
    const id = repo.getActiveProfile().id;
    parsed.settingsByProfile[id] = {
      ...defaultSettings(),
      locale: 'xx',
      tubeSize: 'huge',
      waterColors: ['nope'],
      themePack: 'missing',
    };
    storage.set(STORAGE_KEY, JSON.stringify(parsed));
    const reopened = new StorageRepository(storage);
    expect(reopened.getSettings().locale).toBe('zh');
    expect(reopened.getSettings().tubeSize).toBe('medium');
    expect(reopened.getSettings().themePack).toBe('midnight');
    expect(reopened.getSettings().waterColors).toHaveLength(16);
  });

  it('exports and imports a complete backup', () => {
    const source = new StorageRepository(new MemoryStorage());
    source.recordLevelCompletion(3, 11, 2);
    source.updateSettings({ locale: 'de', themePack: 'solar' });
    const json = source.exportBackupJson();

    const target = new StorageRepository(new MemoryStorage());
    expect(target.importBackupJson(json)).toBe(true);
    expect(target.getProgress().currentLevel).toBe(4);
    expect(target.getSettings().locale).toBe('de');
    expect(target.getSettings().themePack).toBe('solar');
    expect(target.getAllStars()['3']).toBe(2);
  });

  it('rejects invalid backups without changing data', () => {
    const repo = new StorageRepository(new MemoryStorage());
    repo.updateSettings({ locale: 'en' });
    expect(repo.importBackupJson('{oops')).toBe(false);
    expect(repo.importBackupJson(JSON.stringify({ schemaVersion: 1, profiles: [] }))).toBe(false);
    expect(repo.getSettings().locale).toBe('en');
  });

  it('resets only the active profile progress, not settings', () => {
    const repo = new StorageRepository(new MemoryStorage());
    repo.recordLevelCompletion(1, 5, 3);
    repo.updateSettings({ themePack: 'neon' });
    repo.resetProgress();
    expect(repo.getProgress().currentLevel).toBe(1);
    expect(repo.getAllStars()).toEqual({});
    expect(repo.getSettings().themePack).toBe('neon');
  });

  it('deletes profiles but never the last one', () => {
    const repo = new StorageRepository(new MemoryStorage());
    const first = repo.getActiveProfile().id;
    expect(repo.deleteProfile(first)).toBe(false);
    const second = repo.createProfile('Two', '🚀');
    expect(repo.deleteProfile(second.id)).toBe(true);
    expect(repo.getProfiles()).toHaveLength(1);
    expect(repo.getActiveProfile().id).toBe(first);
  });
});
