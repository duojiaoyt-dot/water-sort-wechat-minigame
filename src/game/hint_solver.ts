import { createSolverTask, type SolverOutcome, type SolverOptions, type SolverTask } from '../domain/level_solver';
import { cloneTubes, type Tube } from '../domain/tube';

export interface HintUpdate {
  generation: number;
  outcome: SolverOutcome;
}

/**
 * Owns the current cancellable solve. Every begin/cancel increments the
 * generation, so a late result from a previous board can never be applied.
 */
export class HintSolver {
  private task: SolverTask | null = null;
  private generation = 0;

  get currentGeneration(): number {
    return this.generation;
  }

  get running(): boolean {
    return this.task !== null;
  }

  begin(tubes: readonly Tube[], options: SolverOptions = {}): number {
    this.cancel();
    this.generation += 1;
    this.task = createSolverTask(cloneTubes(tubes), options);
    return this.generation;
  }

  update(budgetMs = 6): HintUpdate | null {
    if (!this.task) return null;
    const generation = this.generation;
    const outcome = this.task.step(budgetMs);
    if (!outcome) return null;
    this.task = null;
    return { generation, outcome };
  }

  cancel(): void {
    if (this.task) {
      this.task.cancel();
      this.task = null;
    }
    this.generation += 1;
  }
}
