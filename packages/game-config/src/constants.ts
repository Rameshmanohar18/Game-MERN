import type { TerrainType, UnitCategory } from '@battle-simulator/game-contracts';

export const SIMULATION_TICK_RATE = 20;
export const SIMULATION_FIXED_DT_MS = 1000 / SIMULATION_TICK_RATE;

export const DEFAULT_GRID_CELL_SIZE = 32;
export const DEFAULT_MAP_WIDTH = 1280;
export const DEFAULT_MAP_HEIGHT = 768;
export const MIN_MAP_DIMENSION = 320;
export const MAX_MAP_DIMENSION = 3200;
export const MAX_TERRAIN_TILES = 500;
export const MAX_UNITS_PER_BATTLE = 500;

export const TEAM_COLORS = {
  red: '#ef4444',
  blue: '#3b82f6',
  neutral: '#94a3b8',
} as const;

export const TERRAIN_COLORS: Record<TerrainType, string> = {
  grass: '#1e3a2f',
  water: '#1d4ed8',
  stone: '#475569',
  wall: '#334155',
  forest: '#14532d',
  bridge: '#92400e',
};

export const UNIT_CATEGORIES: readonly UnitCategory[] = [
  'army',
  'animals',
  'mythical',
  'terrain',
] as const;
