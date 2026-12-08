import type {
  MapDimensionsDTO,
  Team,
  TerrainTileDTO,
  UnitDTO,
  UnitInstanceState,
} from '@battle-simulator/game-contracts';
import {
  DEFAULT_GRID_CELL_SIZE,
  DEFAULT_MAP_HEIGHT,
  DEFAULT_MAP_WIDTH,
  MAX_UNITS_PER_BATTLE,
  SIMULATION_TICK_RATE,
} from '@battle-simulator/game-config';
import { BattlefieldGrid } from './BattlefieldGrid.js';
import { SimulationClock } from './SimulationClock.js';
import { RandomGenerator } from '../algorithms/RandomGenerator.js';
import { hashSimulationState } from '../serialization/StateHasher.js';

export interface SimulationSnapshot {
  tick: number;
  paused: boolean;
  speed: number;
  dimensions: MapDimensionsDTO;
  terrain: TerrainTileDTO[];
  units: UnitInstanceState[];
  stateHash: string;
}

export interface PlaceUnitParams {
  id: string;
  unitDef: Pick<UnitDTO, 'type' | 'stats' | 'enabled'>;
  team: Team;
  x: number;
  y: number;
}

export class SimulationEngine {
  readonly clock: SimulationClock;
  readonly rng: RandomGenerator;
  private grid: BattlefieldGrid;
  private terrain: TerrainTileDTO[] = [];
  private units = new Map<string, UnitInstanceState>();
  private paused = true;

  constructor(options?: {
    dimensions?: MapDimensionsDTO;
    terrain?: TerrainTileDTO[];
    tickRate?: number;
    seed?: number;
  }) {
    const dimensions = options?.dimensions ?? {
      width: DEFAULT_MAP_WIDTH,
      height: DEFAULT_MAP_HEIGHT,
    };
    this.clock = new SimulationClock(options?.tickRate ?? SIMULATION_TICK_RATE);
    this.rng = new RandomGenerator(options?.seed ?? 1337);
    this.grid = new BattlefieldGrid(dimensions.width, dimensions.height, DEFAULT_GRID_CELL_SIZE);
    this.terrain = options?.terrain ? [...options.terrain] : [];
  }

  loadMap(dimensions: MapDimensionsDTO, terrain: TerrainTileDTO[]): void {
    this.grid = new BattlefieldGrid(dimensions.width, dimensions.height, DEFAULT_GRID_CELL_SIZE);
    this.terrain = [...terrain];
    this.units.clear();
    this.clock.reset();
  }

  placeUnit(params: PlaceUnitParams): UnitInstanceState {
    if (!params.unitDef.enabled) {
      throw new Error(`Unit type "${params.unitDef.type}" is disabled`);
    }
    if (this.units.size >= MAX_UNITS_PER_BATTLE) {
      throw new Error(`Maximum unit limit (${MAX_UNITS_PER_BATTLE}) reached`);
    }
    if (!this.grid.isWithinBounds(params.x, params.y)) {
      throw new Error('Unit position is outside battlefield bounds');
    }
    if (this.grid.isBlocked(params.x, params.y, this.terrain)) {
      throw new Error('Cannot place unit on blocked terrain');
    }

    const instance: UnitInstanceState = {
      id: params.id,
      type: params.unitDef.type,
      team: params.team,
      x: params.x,
      y: params.y,
      health: params.unitDef.stats.health,
      maxHealth: params.unitDef.stats.health,
      state: 'idle',
    };
    this.units.set(instance.id, instance);
    return instance;
  }

  removeUnit(id: string): boolean {
    return this.units.delete(id);
  }

  pause(): void {
    this.paused = true;
  }

  resume(): void {
    this.paused = false;
  }

  isPaused(): boolean {
    return this.paused;
  }

  step(elapsedMs: number): number {
    if (this.paused) {
      return 0;
    }
    const ticks = this.clock.advance(elapsedMs);
    // Combat/movement/AI systems will execute inside each tick in Phase 2/3.
    return ticks;
  }

  getGrid(): BattlefieldGrid {
    return this.grid;
  }

  getSnapshot(): SimulationSnapshot {
    const unitList = Array.from(this.units.values());
    return {
      tick: this.clock.tick,
      paused: this.paused,
      speed: this.clock.speed,
      dimensions: { width: this.grid.width, height: this.grid.height },
      terrain: [...this.terrain],
      units: unitList,
      stateHash: hashSimulationState(this.clock.tick, unitList),
    };
  }
}
