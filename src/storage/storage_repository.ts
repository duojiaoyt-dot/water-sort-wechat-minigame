import { contrastIconColor, DEFAULT_WATER_COLORS, normalizeHex, parseHexColor } from '../core/colors';
import { getTheme, isTubeSize, TUBE_SIZES, type TubeSize } from '../core/themes';
import { isValidDifficulty } from '../domain/difficulties';
import type { Locale } from '../i18n';

export const STORAGE_KEY = 'watersort_minigame_v1';
export const SCHEMA_VERSION = 1;

export interface UserProfile {
  id: string;
  name: string;
  createdAt: string;
  avatarEmoji: string;
}

export interface UserProgress {
  currentLevel: number;
  highestLevelCompleted: number;
  totalMoves: number;
}

export interface Settings {
  timerEnabled: boolean;
  hintHelperEnabled: boolean;
  checkButtonEnabled: boolean;
  superHardModeEnabled: boolean;
  undoDecrementsMoves: boolean;
  soundEffectsEnabled: boolean;
  instantPouringEnabled: boolean;
  blurSolvedTubesEnabled: boolean;
  tubeSize: TubeSize;
  themePack: string;
  locale: Locale;
  waterColors: string[];
  waterIconColors: string[];
  customBackgroundPath: string | null;
}

export interface SavedTube {
  colors: number[];
  capacity: number;
}

export interface SavedSnapshot {
  tubes: SavedTube[];
  moves: number;
}

export interface SavedGame {
  mode: 'level' | 'random';
  levelNumber: number;
  difficulty: string | null;
  seed: number;
  colorCount: number;
  capacity: number;
  optimalMoves: number;
  tubes: SavedTube[];
  moves: number;
  history: SavedSnapshot[];
  timeLeft: number | null;
}

export interface RootData {
  schemaVersion: number;
  activeProfileId: string;
  profiles: UserProfile[];
  progressByProfile: Record<string, UserProgress>;
  settingsByProfile: Record<string, Settings>;
  levelStarsByProfile: Record<string, Record<string, number>>;
  activeGameByProfile: Record<string, SavedGame | null>;
}

export interface KeyValueStorage {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

export class MemoryStorage implements KeyValueStorage {
  private data = new Map<string, string>();

  get(key: string): string | null {
    return this.data.has(key) ? (this.data.get(key) as string) : null;
  }

  set(key: string, value: string): void {
    this.data.set(key, value);
  }

  remove(key: string): void {
    this.data.delete(key);
  }
}

export function defaultSettings(): Settings {
  return {
    timerEnabled: true,
    hintHelperEnabled: false,
    checkButtonEnabled: false,
    superHardModeEnabled: false,
    undoDecrementsMoves: false,
    soundEffectsEnabled: true,
    instantPouringEnabled: false,
    blurSolvedTubesEnabled: false,
    tubeSize: 'medium',
    themePack: 'midnight',
    locale: 'zh',
    waterColors: DEFAULT_WATER_COLORS.slice(),
    waterIconColors: DEFAULT_WATER_COLORS.map((hex) => contrastIconColor(parseHexColor(hex) ?? 0xffffff)),
    customBackgroundPath: null,
  };
}

export function defaultProgress(): UserProgress {
  return { currentLevel: 1, highestLevelCompleted: 0, totalMoves: 0 };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function intOr(value: unknown, fallback: number, min: number, max = Number.MAX_SAFE_INTEGER): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(n)));
}

function boolOr(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function sanitizeSettings(raw: unknown): Settings {
  const defaults = defaultSettings();
  if (!isRecord(raw)) return defaults;

  const locale = raw.locale === 'en' || raw.locale === 'de' || raw.locale === 'zh' ? raw.locale : defaults.locale;
  const tubeSize = isTubeSize(raw.tubeSize) ? raw.tubeSize : defaults.tubeSize;
  const themePack = typeof raw.themePack === 'string' && getTheme(raw.themePack).id === raw.themePack ? raw.themePack : defaults.themePack;

  const waterColors = defaults.waterColors.slice();
  if (Array.isArray(raw.waterColors) && raw.waterColors.length === 16) {
    let valid = true;
    const parsed: string[] = [];
    for (const entry of raw.waterColors) {
      const normalized = typeof entry === 'string' ? normalizeHex(entry) : null;
      if (!normalized) {
        valid = false;
        break;
      }
      parsed.push(normalized);
    }
    if (valid) {
      for (let i = 0; i < 16; i++) waterColors[i] = parsed[i];
    }
  }

  const waterIconColors = DEFAULT_WATER_COLORS.map((hex, index) =>
    contrastIconColor(parseHexColor(waterColors[index] ?? hex) ?? 0xffffff),
  );
  if (Array.isArray(raw.waterIconColors) && raw.waterIconColors.length === 16) {
    for (let i = 0; i < 16; i++) {
      const normalized = typeof raw.waterIconColors[i] === 'string' ? normalizeHex(raw.waterIconColors[i] as string) : null;
      if (normalized) waterIconColors[i] = normalized;
    }
  }

  const customBackgroundPath =
    typeof raw.customBackgroundPath === 'string' && raw.customBackgroundPath.length > 0
      ? raw.customBackgroundPath
      : null;

  return {
    timerEnabled: boolOr(raw.timerEnabled, defaults.timerEnabled),
    hintHelperEnabled: boolOr(raw.hintHelperEnabled, defaults.hintHelperEnabled),
    checkButtonEnabled: boolOr(raw.checkButtonEnabled, defaults.checkButtonEnabled),
    superHardModeEnabled: boolOr(raw.superHardModeEnabled, defaults.superHardModeEnabled),
    undoDecrementsMoves: boolOr(raw.undoDecrementsMoves, defaults.undoDecrementsMoves),
    soundEffectsEnabled: boolOr(raw.soundEffectsEnabled, defaults.soundEffectsEnabled),
    instantPouringEnabled: boolOr(raw.instantPouringEnabled, defaults.instantPouringEnabled),
    blurSolvedTubesEnabled: boolOr(raw.blurSolvedTubesEnabled, defaults.blurSolvedTubesEnabled),
    tubeSize,
    themePack,
    locale,
    waterColors,
    waterIconColors,
    customBackgroundPath,
  };
}

function sanitizeProgress(raw: unknown): UserProgress {
  if (!isRecord(raw)) return defaultProgress();
  return {
    currentLevel: intOr(raw.currentLevel, 1, 1, 1_000_000),
    highestLevelCompleted: intOr(raw.highestLevelCompleted, 0, 0, 1_000_000),
    totalMoves: intOr(raw.totalMoves, 0, 0, 1_000_000_000),
  };
}

function sanitizeProfile(raw: unknown): UserProfile | null {
  if (!isRecord(raw)) return null;
  const id = typeof raw.id === 'string' && raw.id.length > 0 ? raw.id : null;
  if (!id) return null;
  const name = typeof raw.name === 'string' && raw.name.trim().length > 0 ? raw.name.trim().slice(0, 24) : 'Player';
  const avatarEmoji =
    typeof raw.avatarEmoji === 'string' && raw.avatarEmoji.length > 0 ? raw.avatarEmoji.slice(0, 8) : '🧪';
  const createdAt =
    typeof raw.createdAt === 'string' && raw.createdAt.length > 0 ? raw.createdAt : new Date().toISOString();
  return { id, name, createdAt, avatarEmoji };
}

function sanitizeTube(raw: unknown): SavedTube | null {
  if (!isRecord(raw)) return null;
  const capacity = intOr(raw.capacity, 0, 4, 6);
  if (capacity === 0) return null;
  if (!Array.isArray(raw.colors) || raw.colors.length > capacity) return null;
  const colors: number[] = [];
  for (const value of raw.colors) {
    const color = typeof value === 'number' ? value : Number(value);
    if (!Number.isInteger(color) || color < 0 || color > 15) return null;
    colors.push(color);
  }
  return { colors, capacity };
}

function sanitizeTubes(raw: unknown): SavedTube[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 40) return null;
  const tubes: SavedTube[] = [];
  for (const entry of raw) {
    const tube = sanitizeTube(entry);
    if (!tube) return null;
    tubes.push(tube);
  }
  return tubes;
}

function sanitizeSnapshot(raw: unknown): SavedSnapshot | null {
  if (!isRecord(raw)) return null;
  const tubes = sanitizeTubes(raw.tubes);
  if (!tubes) return null;
  return { tubes, moves: intOr(raw.moves, 0, 0, 1_000_000) };
}

function sanitizeSavedGame(raw: unknown): SavedGame | null {
  if (!isRecord(raw)) return null;
  if (raw.mode !== 'level' && raw.mode !== 'random') return null;
  const tubes = sanitizeTubes(raw.tubes);
  if (!tubes) return null;
  const history: SavedSnapshot[] = [];
  if (Array.isArray(raw.history)) {
    for (const entry of raw.history.slice(-5000)) {
      const snapshot = sanitizeSnapshot(entry);
      if (snapshot) history.push(snapshot);
    }
  }
  const mode = raw.mode;
  const levelNumber = mode === 'level' ? intOr(raw.levelNumber, 1, 1, 1_000_000) : -1;
  const difficulty =
    typeof raw.difficulty === 'string' && isValidDifficulty(raw.difficulty) ? raw.difficulty : null;
  if (mode === 'random' && !difficulty) return null;
  const seed = intOr(raw.seed, levelNumber, 0, 0xffffffff);
  const colorCount = intOr(raw.colorCount, 3, 1, 16);
  const capacity = intOr(raw.capacity, 4, 4, 6);
  const optimalMoves = intOr(raw.optimalMoves, 10, 1, 100_000);
  const timeLeft =
    typeof raw.timeLeft === 'number' && Number.isFinite(raw.timeLeft) && raw.timeLeft > 0
      ? Math.floor(raw.timeLeft)
      : null;
  return {
    mode,
    levelNumber,
    difficulty,
    seed,
    colorCount,
    capacity,
    optimalMoves,
    tubes,
    moves: intOr(raw.moves, 0, 0, 1_000_000),
    history,
    timeLeft,
  };
}

function sanitizeStars(raw: unknown): Record<string, number> {
  const stars: Record<string, number> = {};
  if (!isRecord(raw)) return stars;
  for (const [key, value] of Object.entries(raw)) {
    if (!/^\d+$/.test(key)) continue;
    const level = Number(key);
    if (!Number.isSafeInteger(level) || level < 1) continue;
    const count = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(count)) continue;
    stars[String(level)] = Math.max(1, Math.min(3, Math.floor(count)));
  }
  return stars;
}

export class StorageRepository {
  private root: RootData;
  private readonly storage: KeyValueStorage;
  private readonly defaultProfileName: string;

  constructor(storage: KeyValueStorage, defaultProfileName = '玩家 1') {
    this.storage = storage;
    this.defaultProfileName = defaultProfileName;
    this.root = this.createDefaultRoot();
    this.load();
  }

  private createDefaultProfile(): UserProfile {
    return {
      id: 'default_profile',
      name: this.defaultProfileName,
      createdAt: new Date().toISOString(),
      avatarEmoji: '🧪',
    };
  }

  private createDefaultRoot(): RootData {
    const profile = this.createDefaultProfile();
    const settings = defaultSettings();
    return {
      schemaVersion: SCHEMA_VERSION,
      activeProfileId: profile.id,
      profiles: [profile],
      progressByProfile: { [profile.id]: defaultProgress() },
      settingsByProfile: { [profile.id]: settings },
      levelStarsByProfile: { [profile.id]: {} },
      activeGameByProfile: { [profile.id]: null },
    };
  }

  private load(): void {
    const raw = this.storage.get(STORAGE_KEY);
    if (!raw) {
      this.persist();
      return;
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      const normalized = this.normalizeRoot(parsed, false);
      this.root = normalized ?? this.createDefaultRoot();
    } catch {
      this.root = this.createDefaultRoot();
    }
    this.persist();
  }

  private normalizeRoot(parsed: unknown, strict: boolean): RootData | null {
    if (!isRecord(parsed)) return null;
    if (parsed.schemaVersion !== SCHEMA_VERSION) return null;
    if (!Array.isArray(parsed.profiles)) return null;

    const profiles: UserProfile[] = [];
    const seen = new Set<string>();
    for (const entry of parsed.profiles) {
      const profile = sanitizeProfile(entry);
      if (profile && !seen.has(profile.id)) {
        profiles.push(profile);
        seen.add(profile.id);
      }
    }
    if (profiles.length === 0) return null;
    if (strict && profiles.length === 0) return null;

    const rawProgress = isRecord(parsed.progressByProfile) ? parsed.progressByProfile : {};
    const rawSettings = isRecord(parsed.settingsByProfile) ? parsed.settingsByProfile : {};
    const rawStars = isRecord(parsed.levelStarsByProfile) ? parsed.levelStarsByProfile : {};
    const rawGames = isRecord(parsed.activeGameByProfile) ? parsed.activeGameByProfile : {};

    const progressByProfile: Record<string, UserProgress> = {};
    const settingsByProfile: Record<string, Settings> = {};
    const levelStarsByProfile: Record<string, Record<string, number>> = {};
    const activeGameByProfile: Record<string, SavedGame | null> = {};

    for (const profile of profiles) {
      progressByProfile[profile.id] = sanitizeProgress(rawProgress[profile.id]);
      settingsByProfile[profile.id] = sanitizeSettings(rawSettings[profile.id]);
      levelStarsByProfile[profile.id] = sanitizeStars(rawStars[profile.id]);
      activeGameByProfile[profile.id] = sanitizeSavedGame(rawGames[profile.id]);
    }

    let activeProfileId = typeof parsed.activeProfileId === 'string' ? parsed.activeProfileId : '';
    if (!seen.has(activeProfileId)) activeProfileId = profiles[0].id;

    return {
      schemaVersion: SCHEMA_VERSION,
      activeProfileId,
      profiles,
      progressByProfile,
      settingsByProfile,
      levelStarsByProfile,
      activeGameByProfile,
    };
  }

  private persist(): void {
    try {
      this.storage.set(STORAGE_KEY, JSON.stringify(this.root));
    } catch {
      // Storage quota / platform failures must never crash the game.
    }
  }

  getActiveProfile(): UserProfile {
    return this.root.profiles.find((profile) => profile.id === this.root.activeProfileId) ?? this.root.profiles[0];
  }

  getProfiles(): UserProfile[] {
    return this.root.profiles.map((profile) => ({ ...profile }));
  }

  getProgress(): UserProgress {
    const id = this.root.activeProfileId;
    return { ...(this.root.progressByProfile[id] ?? defaultProgress()) };
  }

  getSettings(): Settings {
    const id = this.root.activeProfileId;
    const settings = this.root.settingsByProfile[id] ?? defaultSettings();
    return {
      ...settings,
      waterColors: settings.waterColors.slice(),
      waterIconColors: settings.waterIconColors.slice(),
    };
  }

  updateSettings(patch: Partial<Settings>): Settings {
    const id = this.root.activeProfileId;
    const current = this.root.settingsByProfile[id] ?? defaultSettings();
    const next = sanitizeSettings({ ...current, ...patch });
    this.root.settingsByProfile[id] = next;
    this.persist();
    return this.getSettings();
  }

  getAllStars(): Record<string, number> {
    const id = this.root.activeProfileId;
    return { ...(this.root.levelStarsByProfile[id] ?? {}) };
  }

  saveLevelStars(levelNumber: number, stars: number): void {
    if (levelNumber < 1) return;
    const id = this.root.activeProfileId;
    const map = { ...(this.root.levelStarsByProfile[id] ?? {}) };
    const key = String(levelNumber);
    map[key] = Math.max(map[key] ?? 0, Math.max(1, Math.min(3, Math.floor(stars))));
    this.root.levelStarsByProfile[id] = map;
    this.persist();
  }

  getActiveGame(): SavedGame | null {
    const id = this.root.activeProfileId;
    const game = this.root.activeGameByProfile[id];
    return game ? this.cloneSavedGame(game) : null;
  }

  saveActiveGame(game: SavedGame): void {
    const sanitized = sanitizeSavedGame(game);
    if (!sanitized) return;
    this.root.activeGameByProfile[this.root.activeProfileId] = sanitized;
    this.persist();
  }

  clearActiveGame(): void {
    this.root.activeGameByProfile[this.root.activeProfileId] = null;
    this.persist();
  }

  recordLevelCompletion(levelNumber: number, moves: number, stars: number): void {
    const progress = this.getProgress();
    const currentLevel =
      levelNumber >= progress.currentLevel ? levelNumber + 1 : progress.currentLevel;
    this.root.progressByProfile[this.root.activeProfileId] = {
      currentLevel,
      highestLevelCompleted: Math.max(progress.highestLevelCompleted, levelNumber),
      totalMoves: progress.totalMoves + Math.max(0, moves),
    };
    this.saveLevelStars(levelNumber, stars);
    this.clearActiveGame();
    this.persist();
  }

  recordRandomCompletion(moves: number): void {
    const progress = this.getProgress();
    this.root.progressByProfile[this.root.activeProfileId] = {
      ...progress,
      totalMoves: progress.totalMoves + Math.max(0, moves),
    };
    this.clearActiveGame();
    this.persist();
  }

  resetProgress(): void {
    const id = this.root.activeProfileId;
    this.root.progressByProfile[id] = defaultProgress();
    this.root.levelStarsByProfile[id] = {};
    this.root.activeGameByProfile[id] = null;
    this.persist();
  }

  createProfile(name: string, emoji: string): UserProfile {
    const cleanName = name.trim().slice(0, 24) || this.defaultProfileName;
    const cleanEmoji = emoji.slice(0, 8) || '🧪';
    let id = `p_${Date.now().toString(36)}`;
    while (this.root.profiles.some((profile) => profile.id === id)) {
      id += Math.floor(Math.random() * 36).toString(36);
    }
    const profile: UserProfile = {
      id,
      name: cleanName,
      createdAt: new Date().toISOString(),
      avatarEmoji: cleanEmoji,
    };
    this.root.profiles.push(profile);
    this.root.progressByProfile[id] = defaultProgress();
    this.root.settingsByProfile[id] = defaultSettings();
    this.root.levelStarsByProfile[id] = {};
    this.root.activeGameByProfile[id] = null;
    this.root.activeProfileId = id;
    this.persist();
    return { ...profile };
  }

  updateProfile(id: string, name: string, emoji: string): boolean {
    const profile = this.root.profiles.find((entry) => entry.id === id);
    if (!profile) return false;
    profile.name = name.trim().slice(0, 24) || profile.name;
    profile.avatarEmoji = emoji.slice(0, 8) || profile.avatarEmoji;
    this.persist();
    return true;
  }

  deleteProfile(id: string): boolean {
    if (this.root.profiles.length <= 1) return false;
    const index = this.root.profiles.findIndex((profile) => profile.id === id);
    if (index < 0) return false;
    this.root.profiles.splice(index, 1);
    delete this.root.progressByProfile[id];
    delete this.root.settingsByProfile[id];
    delete this.root.levelStarsByProfile[id];
    delete this.root.activeGameByProfile[id];
    if (this.root.activeProfileId === id) {
      this.root.activeProfileId = this.root.profiles[0].id;
    }
    this.persist();
    return true;
  }

  switchProfile(id: string): boolean {
    if (!this.root.profiles.some((profile) => profile.id === id)) return false;
    this.root.activeProfileId = id;
    this.persist();
    return true;
  }

  exportBackupJson(): string {
    return JSON.stringify(this.root);
  }

  importBackupJson(json: string): boolean {
    try {
      const parsed: unknown = JSON.parse(json);
      const normalized = this.normalizeRoot(parsed, true);
      if (!normalized) return false;
      this.root = normalized;
      this.persist();
      return true;
    } catch {
      return false;
    }
  }

  private cloneSavedGame(game: SavedGame): SavedGame {
    return {
      ...game,
      tubes: game.tubes.map((tube) => ({ colors: tube.colors.slice(), capacity: tube.capacity })),
      history: game.history.map((snapshot) => ({
        moves: snapshot.moves,
        tubes: snapshot.tubes.map((tube) => ({ colors: tube.colors.slice(), capacity: tube.capacity })),
      })),
    };
  }
}

export const TUBE_SIZE_VALUES = TUBE_SIZES;
