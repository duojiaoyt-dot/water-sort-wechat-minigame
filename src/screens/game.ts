import { createRandomSeed } from '../core/random';
import { cssColor, parseHexColor } from '../core/colors';
import { getDifficulty } from '../domain/difficulties';
import { LevelGenerator, getLevelCapacity, getLevelColorCount } from '../domain/level_generator';
import { calculateStars } from '../domain/level';
import type { GameLevel } from '../domain/level';
import type { WaterSortMove } from '../domain/level_solver';
import { formatTime, Countdown, shouldGameHaveTimer, timerDurationForColorCount } from '../domain/timer';
import { GameModel, type PourIntent } from '../game/game_model';
import { HintSolver } from '../game/hint_solver';
import { computeTubeLayout, type TubeLayout } from '../game/layout';
import { drawIcon } from '../render/icons';
import { drawStar, fillRoundRect, strokeRoundRect } from '../render/shapes';
import { drawText } from '../render/text';
import { renderTube, tubeMouthPoint } from '../render/tube_renderer';
import type { SavedGame } from '../storage/storage_repository';
import type { AppHost, Screen } from '../ui/app_host';
import { HitList } from '../ui/components';
import { DialogModal, difficultyLabel, drawResultStars } from './modals';

export interface GameLaunchOptions {
  mode: 'level' | 'random';
  levelNumber?: number;
  difficulty?: string;
  seed?: number;
  forceNew?: boolean;
}

interface PourAnimation {
  intent: PourIntent;
  elapsed: number;
  duration: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  angle: number;
  spin: number;
  star: boolean;
}

type SolvePurpose = 'hint' | 'check';

export class GameScreen implements Screen {
  readonly name = 'game';
  private readonly options: GameLaunchOptions;
  private readonly generator = new LevelGenerator();
  private readonly hintSolver = new HintSolver();
  private hits = new HitList();

  private initialized = false;
  private visible = false;
  private mode: 'level' | 'random' = 'level';
  private levelNumber = 1;
  private difficulty = 'Easy';
  private seed = 0;
  private colorCount = 3;
  private capacity = 4;
  private level!: GameLevel;
  private model!: GameModel;
  private countdown = new Countdown(null);
  private timerAllowed = false;
  private timerDuration = 0;

  private superHard = false;
  private frostSolved = false;
  private instant = false;
  private sound = true;
  private undoDecrement = false;
  private hintHelper = false;
  private checkButton = false;

  private layout: TubeLayout | null = null;
  private originX = 0;
  private originY = 0;
  private screenTime = 0;
  private saveAccumulator = 0;

  private pourAnim: PourAnimation | null = null;
  private particles: Particle[] = [];
  private hint: { from: number; to: number } | null = null;
  private solving = false;
  private solvePurpose: SolvePurpose = 'hint';
  private hintRequest: number | null = null;

  private completionRecorded = false;
  private completionDialogShown = false;
  private completionDelay = 0;
  private completionStars = 0;
  private timeoutShown = false;
  private backgroundImage: HTMLImageElement | null = null;

  constructor(options: GameLaunchOptions) {
    this.options = options;
  }

  onShow(app: AppHost): void {
    this.visible = true;
    if (!this.initialized) {
      this.initialize(app);
      return;
    }
    this.platformAudio(app);
    if (this.model.complete && !this.completionDialogShown && !app.isModalOpen) {
      this.showCompletionDialog(app);
    }
  }

  onHide(app: AppHost): void {
    this.visible = false;
    if (!this.initialized) return;
    this.cancelHint();
    if (this.pourAnim || this.model.isPouring) {
      this.pourAnim = null;
      this.completePour(app, false);
    }
    this.saveGame(app);
    app.platform.audio.stopAll();
    app.platform.hideKeyboard();
  }

  private initialize(app: AppHost): void {
    const settings = app.getSettings();
    this.instant = settings.instantPouringEnabled;
    this.sound = settings.soundEffectsEnabled && !this.instant;
    this.superHard = settings.superHardModeEnabled;
    this.frostSolved = settings.blurSolvedTubesEnabled;
    this.undoDecrement = settings.undoDecrementsMoves;
    this.hintHelper = settings.hintHelperEnabled;
    this.checkButton = settings.hintHelperEnabled && settings.checkButtonEnabled;
    this.platformAudio(app);

    if (this.options.mode === 'random') {
      this.mode = 'random';
      const config = getDifficulty(this.options.difficulty ?? 'Easy');
      this.difficulty = config.id;
      this.colorCount = config.colorCount;
      this.capacity = config.capacity;
      this.seed = this.options.seed ?? createRandomSeed();
      this.levelNumber = -1;
      this.level = this.generator.generateRandom({
        colorCount: this.colorCount,
        seed: this.seed,
        capacity: this.capacity,
      });
    } else {
      this.mode = 'level';
      this.levelNumber = Math.max(1, Math.floor(this.options.levelNumber ?? 1));
      this.seed = this.levelNumber;
      this.colorCount = getLevelColorCount(this.levelNumber);
      this.capacity = getLevelCapacity(this.levelNumber);
      this.level = this.generator.generate(this.levelNumber);
    }
    this.colorCount = this.level.tubes.length > 0 ? new Set(this.level.tubes.flatMap((t) => t.colors)).size : this.colorCount;
    this.capacity = this.level.tubes[0]?.capacity ?? this.capacity;

    this.timerAllowed = shouldGameHaveTimer({
      timerEnabled: app.getSettings().timerEnabled,
      isRandom: this.mode === 'random',
      levelNumber: this.levelNumber,
      difficulty: this.difficulty,
    });
    this.timerDuration = timerDurationForColorCount(this.colorCount);

    let restored: SavedGame | null = null;
    if (!this.options.forceNew) {
      const saved = app.storage.getActiveGame();
      if (saved && this.matchesSaved(saved)) restored = saved;
    }

    let modelLevel = this.level;
    if (restored) {
      modelLevel = { ...this.level, optimalMoves: restored.optimalMoves };
      this.model = new GameModel(modelLevel, {
        tubes: restored.tubes,
        moves: restored.moves,
        history: restored.history,
      });
    } else {
      this.model = new GameModel(modelLevel);
    }
    this.level = modelLevel;

    const restoredSeconds =
      restored && this.timerAllowed && restored.timeLeft !== null
        ? Math.min(this.timerDuration, Math.max(1, restored.timeLeft))
        : null;
    this.countdown = new Countdown(
      this.timerAllowed ? restoredSeconds ?? this.timerDuration : null,
    );

    if (this.model.complete) {
      this.completionStars = calculateStars(this.model.optimalMoves, this.model.moves);
      this.completionRecorded = true;
      app.storage.clearActiveGame();
    }

    this.initialized = true;
    this.loadBackground(app, app.getSettings().customBackgroundPath);
    this.saveGame(app);
    this.platformAudio(app);
    if (this.model.complete) this.showCompletionDialog(app);
  }

  private matchesSaved(saved: SavedGame): boolean {
    if (saved.mode !== this.mode) return false;
    if (saved.colorCount !== this.colorCount || saved.capacity !== this.capacity) return false;
    if (this.mode === 'level') {
      return saved.levelNumber === this.levelNumber;
    }
    return saved.difficulty === this.difficulty && saved.seed === this.seed;
  }

  private async loadBackground(app: AppHost, path: string | null): Promise<void> {
    if (!path) {
      this.backgroundImage = null;
      return;
    }
    const image = await app.platform.loadImage(path);
    this.backgroundImage = image;
  }

  private platformAudio(app: AppHost): void {
    app.platform.audio.setEnabled(this.sound && this.visible);
  }

  update(dt: number, app: AppHost): void {
    this.screenTime += dt;
    this.updateParticles(dt);
    if (!this.initialized) return;

    if (this.pourAnim) {
      this.pourAnim.elapsed += dt;
      if (this.pourAnim.elapsed >= this.pourAnim.duration) {
        this.pourAnim = null;
        this.completePour(app, true);
      }
    }

    if (this.solving) {
      const update = this.hintSolver.update(6);
      if (update && update.generation === this.hintRequest) this.applySolveResult(app, update.outcome.moves);
    }

    if (
      this.completionDelay > 0 &&
      !app.isModalOpen &&
      !this.completionDialogShown
    ) {
      this.completionDelay -= dt;
      if (this.completionDelay <= 0) this.showCompletionDialog(app);
    }

    if (
      this.visible &&
      !app.isModalOpen &&
      !this.model.complete &&
      !this.model.timedOut &&
      this.countdown.remaining !== null
    ) {
      if (this.countdown.tick(dt)) {
        this.handleTimeout(app);
      }
      this.saveAccumulator += dt;
      if (this.saveAccumulator >= 5) {
        this.saveAccumulator = 0;
        this.saveGame(app);
      }
    }
  }

  private applySolveResult(app: AppHost, moves: WaterSortMove[] | null): void {
    const purpose = this.solvePurpose;
    this.solving = false;
    this.hintRequest = null;
    if (purpose === 'check') {
      const solvable = this.model.complete || moves !== null;
      app.showToast(app.t(solvable ? 'levelSolvable' : 'levelNotSolvable'));
      return;
    }
    if (moves && moves.length > 0) {
      const first = moves[0];
      if (this.model.getPourIntent(first.fromIndex, first.toIndex)) {
        this.hint = { from: first.fromIndex, to: first.toIndex };
        app.platform.vibrate('light');
        return;
      }
    }
    app.showToast(app.t('noSolutionPossible'));
  }

  private cancelHint(): void {
    this.hintSolver.cancel();
    this.solving = false;
    this.hintRequest = null;
    this.hint = null;
  }

  private startSolver(app: AppHost, purpose: SolvePurpose): void {
    if (!this.hintHelper || this.solving || this.model.complete || this.model.timedOut || this.pourAnim) {
      return;
    }
    this.cancelHint();
    this.solvePurpose = purpose;
    this.solving = true;
    this.hint = null;
    this.hintRequest = this.hintSolver.begin(this.model.tubes, {
      maxVisited: 150000,
      maxDepth: 150,
      deadlineMs: 4000,
    });
  }

  private findTube(x: number, y: number): number | null {
    if (!this.layout) return null;
    const pad = Math.max(4, Math.min(12, this.layout.spacingX / 2));
    let best: number | null = null;
    let bestDistance = Number.POSITIVE_INFINITY;
    for (let i = 0; i < this.layout.positions.length; i++) {
      const pos = this.layout.positions[i];
      const left = this.originX + pos.x - pad;
      const right = this.originX + pos.x + pos.w + pad;
      const top = this.originY + pos.y - pad;
      const bottom = this.originY + pos.y + pos.h + pad;
      if (x < left || x > right || y < top || y > bottom) continue;
      const cx = this.originX + pos.x + pos.w / 2;
      const cy = this.originY + pos.y + pos.h / 2;
      const distance = (x - cx) ** 2 + (y - cy) ** 2;
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    }
    return best;
  }

  onTap(x: number, y: number, app: AppHost): void {
    if (!this.initialized) return;
    const barHit = this.hits.hit(x, y);
    if (barHit) {
      this.hits.tap(x, y);
      return;
    }
    if (this.model.complete || this.model.timedOut || this.pourAnim) return;

    const index = this.findTube(x, y);
    if (index === null) return;
    this.cancelHint();
    const result = this.model.selectTube(index);
    if (result.type === 'selected' || result.type === 'deselected') {
      app.platform.vibrate('light');
    } else if (result.type === 'pour') {
      app.platform.vibrate('medium');
      this.startPour(app, result.pour);
    }
  }

  private startPour(app: AppHost, intent: PourIntent): void {
    this.hint = null;
    if (this.instant) {
      this.completePour(app, true);
      return;
    }
    this.pourAnim = {
      intent,
      elapsed: 0,
      duration: this.sound ? 0.65 : 0.2,
    };
    if (this.sound) app.platform.audio.play('pour');
  }

  private completePour(app: AppHost, allowDialog: boolean): void {
    const result = this.model.completePour();
    if (!result) return;
    this.pourAnim = null;
    this.hint = null;

    if (result.newlySolved.length > 0 && !this.instant) {
      for (const index of result.newlySolved) {
        this.spawnVictoryBurst(index, app);
      }
      if (this.sound && this.visible) app.platform.audio.play('tubeComplete');
    }

    if (result.complete) {
      this.completionStars = calculateStars(this.model.optimalMoves, this.model.moves);
      if (!this.completionRecorded) {
        this.completionRecorded = true;
        if (this.mode === 'random') {
          app.storage.recordRandomCompletion(this.model.moves);
        } else {
          app.storage.recordLevelCompletion(this.levelNumber, this.model.moves, this.completionStars);
        }
      }
      app.storage.clearActiveGame();
      app.platform.vibrate('heavy');
      if (this.sound && this.visible) app.platform.audio.play('levelComplete');
      if (allowDialog) {
        if (this.instant) this.showCompletionDialog(app);
        else this.completionDelay = 0.55;
      } else {
        this.completionDelay = 0;
      }
      return;
    }

    this.saveGame(app);
  }

  private restart(app: AppHost): void {
    this.cancelHint();
    this.pourAnim = null;
    this.particles = [];
    this.completionDelay = 0;
    this.completionDialogShown = false;
    this.completionRecorded = false;
    this.completionStars = 0;
    this.timeoutShown = false;
    this.hint = null;
    this.model.reset();
    this.countdown.reset(this.timerAllowed ? this.timerDuration : null);
    this.saveAccumulator = 0;
    this.saveGame(app);
  }

  private undo(app: AppHost): void {
    if (!this.initialized || this.pourAnim) return;
    this.cancelHint();
    if (this.model.undo(this.undoDecrement)) {
      app.platform.vibrate('light');
      this.saveGame(app);
    }
  }

  private saveGame(app: AppHost): void {
    if (!this.initialized) return;
    if (this.model.complete || this.model.timedOut) {
      app.storage.clearActiveGame();
      return;
    }
    const snapshot = this.model.serialize();
    app.storage.saveActiveGame({
      mode: this.mode,
      levelNumber: this.mode === 'level' ? this.levelNumber : -1,
      difficulty: this.mode === 'random' ? this.difficulty : null,
      seed: this.seed,
      colorCount: this.colorCount,
      capacity: this.capacity,
      optimalMoves: this.model.optimalMoves,
      tubes: snapshot.tubes,
      moves: snapshot.moves,
      history: snapshot.history,
      timeLeft: this.countdown.remaining,
    });
  }

  private handleTimeout(app: AppHost): void {
    if (!this.initialized || this.timeoutShown || this.model.complete) return;
    this.timeoutShown = true;
    this.cancelHint();
    this.pourAnim = null;
    this.model.markTimedOut();
    this.countdown.remaining = 0;
    app.storage.clearActiveGame();
    app.platform.vibrate('heavy');
    app.platform.audio.stopAll();
    app.showModal(
      new DialogModal({
        title: app.t('timesUp'),
        message: app.t('timesUpDesc'),
        icon: 'timerOff',
        iconColor: app.theme.danger,
        buttons: [
          {
            label: app.t('tryAgain'),
            kind: 'primary',
            onClick: () => this.restart(app),
          },
          {
            label: app.t('home'),
            kind: 'secondary',
            onClick: () => app.goHome(),
          },
        ],
      }),
    );
  }

  private showCompletionDialog(app: AppHost): void {
    if (this.completionDialogShown || !this.model.complete) return;
    this.completionDialogShown = true;
    this.completionDelay = 0;
    const message =
      this.mode === 'random'
        ? app.t('randomCompleteDesc', {
            difficulty: difficultyLabel(app, this.difficulty),
            moves: this.model.moves,
          })
        : app.t('levelCompleteDesc', { level: this.levelNumber, moves: this.model.moves });
    app.showModal(
      new DialogModal({
        title: app.t('levelComplete'),
        message,
        extraHeight: 64,
        renderExtra: (ctx, host, x, y, width) => {
          drawResultStars(ctx, host, x, y, width, this.completionStars);
          drawText(
            ctx,
            app.t('starsLabel', { stars: this.completionStars }),
            x + width / 2,
            y + 54,
            {
              size: 10,
              weight: 700,
              color: host.theme.subtext,
              align: 'center',
              maxWidth: width,
              display: false,
            },
          );
        },
        buttons: [
          {
            label: this.mode === 'random' ? app.t('playAgain') : app.t('nextLevel'),
            kind: 'primary',
            onClick: () => {
              if (this.mode === 'random') {
                app.replace(
                  new GameScreen({
                    mode: 'random',
                    difficulty: this.difficulty,
                    seed: createRandomSeed(),
                  }),
                );
              } else {
                app.replace(new GameScreen({ mode: 'level', levelNumber: this.levelNumber + 1 }));
              }
            },
          },
          {
            label: app.t('home'),
            kind: 'secondary',
            onClick: () => app.goHome(),
          },
        ],
      }),
    );
  }

  private spawnVictoryBurst(index: number, app: AppHost): void {
    if (!this.layout || index < 0 || index >= this.layout.positions.length) return;
    const pos = this.layout.positions[index];
    const cx = this.originX + pos.x + pos.w / 2;
    const cy = this.originY + pos.y + pos.h / 2;
    const settings = app.getSettings();
    const color = settings.waterColors[this.model.tubes[index]?.colors[0] ?? 0] ?? '#FFFFFF';
    for (let i = 0; i < 28; i++) {
      const speed = 70 + Math.random() * 180;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
      this.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.55,
        size: 2.5 + Math.random() * 3.2,
        color,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 8,
        star: Math.random() < 0.5,
      });
    }
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const particle = this.particles[i];
      particle.life += dt;
      if (particle.life >= particle.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vy += 280 * dt;
      particle.angle += particle.spin * dt;
    }
  }

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const theme = app.theme;
    if (!this.initialized) {
      drawText(ctx, app.t('loading'), m.width / 2, m.height / 2, {
        size: 14,
        weight: 600,
        color: theme.subtext,
        align: 'center',
        display: false,
      });
      return;
    }

    this.drawBackground(ctx, m.width, m.height);
    const settings = app.getSettings();

    const topBarY = m.safeTop + 8;
    const topBarH = 48;
    const bottomBarH = 48;
    const bottomBarY = m.height - m.safeBottom - bottomBarH - 8;
    const areaTop = topBarY + topBarH + 10;
    const areaBottom = bottomBarY - 10;
    const areaHeight = Math.max(80, areaBottom - areaTop);
    this.layout = computeTubeLayout({
      width: m.width - 4,
      height: areaHeight - 22,
      tubeCount: this.model.tubes.length,
      capacity: this.capacity,
      colorCount: this.model.colorCount,
      tubeSize: settings.tubeSize,
    });
    this.originX = 2;
    this.originY = areaTop + 22;

    this.hits.reset();
    this.drawTubes(ctx, app, settings);
    this.drawParticles(ctx);
    this.drawTopBar(ctx, app, topBarY, topBarH);
    this.drawBottomBar(ctx, app, bottomBarY, bottomBarH);
  }

  private drawBackground(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.backgroundImage) return;
    const iw = this.backgroundImage.width || width;
    const ih = this.backgroundImage.height || height;
    const scale = Math.max(width / iw, height / ih);
    const sw = width / scale;
    const sh = height / scale;
    const sx = (iw - sw) / 2;
    const sy = (ih - sh) / 2;
    try {
      ctx.drawImage(this.backgroundImage, sx, sy, sw, sh, 0, 0, width, height);
    } catch {
      return;
    }
    ctx.fillStyle = 'rgba(6,6,10,0.58)';
    ctx.fillRect(0, 0, width, height);
  }

  private drawTubes(
    ctx: CanvasRenderingContext2D,
    app: AppHost,
    settings: ReturnType<AppHost['getSettings']>,
  ): void {
    if (!this.layout) return;
    const positions = this.layout.positions;
    const tubes = this.model.tubes;
    const anim = this.pourAnim;
    const progress = anim ? Math.min(1, anim.elapsed / anim.duration) : 1;
    const eased = progress * progress * (3 - 2 * progress);
    const fromIndex = anim?.intent.fromIndex ?? -1;
    const toIndex = anim?.intent.toIndex ?? -1;

    const renderSingle = (index: number, delta = 0, deltaColor?: number): void => {
      const pos = positions[index];
      if (!pos) return;
      const selected = this.model.selected === index && !anim;
      const hintSource = this.hint?.from === index;
      const hintTarget = this.hint?.to === index;
      let offsetY = 0;
      if (selected) offsetY = this.instant ? -12 : -12 + Math.sin(this.screenTime * 6) * 2;
      else if (hintSource) offsetY = -8;
      renderTube(ctx, {
        tube: tubes[index],
        x: this.originX + pos.x,
        y: this.originY + pos.y + offsetY,
        w: pos.w,
        h: pos.h,
        waterColors: settings.waterColors,
        iconColors: settings.waterIconColors,
        accent: app.theme.accent,
        selected,
        hintSource,
        hintTarget,
        superHard: this.superHard,
        frostSolved: this.frostSolved,
        instant: this.instant,
        time: this.screenTime,
        heightDelta: delta,
        deltaColor,
        seed: index + 1,
      });
    };

    if (!anim) {
      for (let i = 0; i < tubes.length; i++) {
        if (i !== this.model.selected) renderSingle(i);
      }
      if (this.model.selected !== null) renderSingle(this.model.selected);
      return;
    }

    const fromPos = positions[fromIndex];
    const toPos = positions[toIndex];
    if (!fromPos || !toPos) {
      for (let i = 0; i < tubes.length; i++) renderSingle(i);
      return;
    }

    for (let i = 0; i < tubes.length; i++) {
      if (i === fromIndex) continue;
      renderSingle(i, i === toIndex ? anim.intent.count * eased : 0, i === toIndex ? anim.intent.color : undefined);
    }

    const sign = toPos.x + toPos.w / 2 >= fromPos.x + fromPos.w / 2 ? 1 : -1;
    const bend = Math.sin(Math.min(1, progress) * Math.PI);
    const angle = sign * 0.55 * bend;
    const liftX = sign * Math.min(28, Math.abs(toPos.x - fromPos.x) * 0.12) * bend;
    const liftY = -14 * bend;
    const sourceX = this.originX + fromPos.x;
    const sourceY = this.originY + fromPos.y;
    ctx.save();
    const scx = sourceX + fromPos.w / 2 + liftX;
    const scy = sourceY + fromPos.h / 2 + liftY;
    ctx.translate(scx, scy);
    ctx.rotate(angle);
    ctx.translate(-(sourceX + fromPos.w / 2), -(sourceY + fromPos.h / 2));
    renderTube(ctx, {
      tube: tubes[fromIndex],
      x: sourceX,
      y: sourceY,
      w: fromPos.w,
      h: fromPos.h,
      waterColors: settings.waterColors,
      iconColors: settings.waterIconColors,
      accent: app.theme.accent,
      superHard: this.superHard,
      frostSolved: this.frostSolved,
      instant: this.instant,
      time: this.screenTime,
      heightDelta: -anim.intent.count * eased,
      deltaColor: anim.intent.color,
      seed: fromIndex + 1,
    });
    ctx.restore();

    if (progress > 0.04 && progress < 0.98) {
      const mouth = tubeMouthPoint(sourceX, sourceY, fromPos.w, fromPos.h, angle, liftX, liftY);
      const targetX = this.originX + toPos.x + toPos.w / 2;
      const targetY = this.originY + toPos.y + 3;
      const controlX = (mouth.x + targetX) / 2;
      const controlY = Math.min(mouth.y, targetY) - Math.max(16, Math.abs(targetY - mouth.y) * 0.25);
      const color = settings.waterColors[anim.intent.color] ?? '#FFFFFF';
      const alpha = Math.sin(Math.min(1, progress) * Math.PI);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = Math.max(4, fromPos.w * 0.18);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mouth.x, mouth.y);
      ctx.quadraticCurveTo(controlX, controlY, targetX, targetY);
      ctx.stroke();
      ctx.strokeStyle = cssColor(parseHexColor(color) ?? 0xffffff, 0.95);
      ctx.lineWidth = Math.max(2.5, fromPos.w * 0.12);
      ctx.stroke();
      for (const t of [0.35, 0.6, 0.82]) {
        const px = (1 - t) * (1 - t) * mouth.x + 2 * (1 - t) * t * controlX + t * t * targetX;
        const py = (1 - t) * (1 - t) * mouth.y + 2 * (1 - t) * t * controlY + t * t * targetY;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(1.4, fromPos.w * 0.055), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = cssColor(parseHexColor(color) ?? 0xffffff, alpha * 0.45);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(targetX, targetY + 2, 8 + eased * 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawParticles(ctx: CanvasRenderingContext2D): void {
    for (const particle of this.particles) {
      const progress = Math.min(1, particle.life / particle.maxLife);
      const alpha = 1 - progress;
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.angle);
      const color = cssColor(parseHexColor(particle.color) ?? 0xffffff, alpha);
      if (particle.star) {
        drawStar(ctx, 0, 0, particle.size, particle.size * 0.42, color);
      } else {
        ctx.fillStyle = color;
        ctx.fillRect(-particle.size, -particle.size * 0.35, particle.size * 2, particle.size * 0.7);
      }
      ctx.restore();
    }
  }

  private drawTopBar(
    ctx: CanvasRenderingContext2D,
    app: AppHost,
    y: number,
    height: number,
  ): void {
    const m = app.platform.metrics;
    const theme = app.theme;
    const x = 12;
    const w = m.width - 24;
    fillRoundRect(ctx, x, y, w, height, height / 2, theme.card);
    strokeRoundRect(ctx, x, y, w, height, height / 2, theme.border, 1);

    drawIcon(ctx, 'back', x + 18, y + 14, 18, theme.text);
    this.hits.add('game-back', x + 6, y + 4, 38, 40, () => app.back());

    const hasTimer = this.countdown.remaining !== null;
    const titleCenter = x + w / 2 - (hasTimer ? 34 : 0);
    const title =
      this.mode === 'random'
        ? app.t('randomTitle')
        : app.t('levelTitle', { level: this.levelNumber });
    drawText(ctx, title, titleCenter, y + height / 2 + 1, {
      size: 16,
      weight: 900,
      color: theme.text,
      align: 'center',
      maxWidth: w - (hasTimer ? 168 : 90),
      uppercase: true,
    });

    if (hasTimer && this.countdown.remaining !== null) {
      const low = this.countdown.remaining <= 15;
      const pillW = 66;
      const pillX = x + w - 114;
      fillRoundRect(ctx, pillX, y + 11, pillW, 26, 13, low ? theme.dangerSoft : theme.accentSoft);
      drawIcon(ctx, 'clock', pillX + 8, y + 18, 12, low ? theme.danger : theme.accent);
      drawText(ctx, formatTime(this.countdown.remaining), pillX + 25, y + 25, {
        size: 12,
        weight: 800,
        color: low ? theme.danger : theme.text,
        maxWidth: pillW - 30,
      });
    }

    drawIcon(ctx, 'refresh', x + w - 34, y + 15, 17, theme.text);
    this.hits.add('game-restart', x + w - 46, y + 5, 38, 38, () => this.showRestartDialog(app));
  }

  private drawBottomBar(
    ctx: CanvasRenderingContext2D,
    app: AppHost,
    y: number,
    height: number,
  ): void {
    const m = app.platform.metrics;
    const theme = app.theme;
    const x = 12;
    const w = m.width - 24;
    fillRoundRect(ctx, x, y, w, height, height / 2, theme.card);
    strokeRoundRect(ctx, x, y, w, height, height / 2, theme.border, 1);

    const canUndo = this.model.canUndo && !this.pourAnim;
    const undoColor = canUndo ? theme.accent : theme.faint;
    drawIcon(ctx, 'undo', x + 16, y + 15, 16, undoColor);
    drawText(ctx, app.t('undo'), x + 36, y + height / 2 + 1, {
      size: 12,
      weight: 800,
      color: undoColor,
      maxWidth: 46,
      uppercase: true,
    });
    if (canUndo) {
      this.hits.add('game-undo', x + 6, y + 4, 78, height - 8, () => this.undo(app));
    }

    drawText(ctx, app.t('moves'), m.width / 2 - 12, y + height / 2 + 1, {
      size: 10,
      weight: 700,
      color: theme.subtext,
      align: 'right',
      maxWidth: 48,
      uppercase: true,
    });
    drawText(ctx, String(this.model.moves), m.width / 2 + 2, y + height / 2, {
      size: 17,
      weight: 800,
      color: theme.text,
      maxWidth: 44,
    });

    if (this.hintHelper) {
      const isCheck = this.checkButton;
      const color = isCheck ? theme.success : theme.warning;
      const label = app.t(isCheck ? 'check' : 'hint');
      const groupRight = x + w - 12;
      if (this.solving) {
        this.drawSpinner(ctx, groupRight - 48, y + height / 2, 7, color);
        drawText(ctx, app.t('solving'), groupRight, y + height / 2 + 1, {
          size: 10,
          weight: 700,
          color,
          align: 'right',
          maxWidth: 40,
        });
      } else {
        drawIcon(ctx, isCheck ? 'check' : 'bulb', groupRight - 62, y + 15, 16, color);
        drawText(ctx, label, groupRight, y + height / 2 + 1, {
          size: 12,
          weight: 800,
          color,
          align: 'right',
          maxWidth: 46,
          uppercase: true,
        });
        this.hits.add('game-solve', groupRight - 66, y + 4, 70, height - 8, () => {
          this.startSolver(app, isCheck ? 'check' : 'hint');
        });
      }
    }
  }

  private drawSpinner(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    radius: number,
    color: string,
  ): void {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, radius, this.screenTime * 5, this.screenTime * 5 + Math.PI * 1.4);
    ctx.stroke();
    ctx.restore();
  }

  private showRestartDialog(app: AppHost): void {
    app.showModal(
      new DialogModal({
        title: app.t('restartLevel'),
        message: app.t('restartLevelDesc'),
        icon: 'refresh',
        iconColor: app.theme.danger,
        buttons: [
          {
            label: app.t('restart'),
            kind: 'danger',
            onClick: () => this.restart(app),
          },
          { label: app.t('cancel'), kind: 'secondary' },
        ],
      }),
    );
  }
}
