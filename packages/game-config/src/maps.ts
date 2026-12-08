import type { MapDimensionsDTO, MapVisibility, TerrainTileDTO } from '@battle-simulator/game-contracts';
import { DEFAULT_MAP_HEIGHT, DEFAULT_MAP_WIDTH } from './constants.js';

export interface DefaultMapPreset {
  name: string;
  dimensions: MapDimensionsDTO;
  terrain: TerrainTileDTO[];
  visibility: MapVisibility;
  version: number;
}

export const DEFAULT_MAPS: DefaultMapPreset[] = [
  {
    name: 'Open Plains',
    dimensions: { width: DEFAULT_MAP_WIDTH, height: DEFAULT_MAP_HEIGHT },
    terrain: [
      { type: 'forest', x: 256, y: 128, width: 128, height: 128, blocksMovement: false },
      { type: 'forest', x: 896, y: 512, width: 128, height: 128, blocksMovement: false },
    ],
    visibility: 'public',
    version: 1,
  },
  {
    name: 'River Crossing',
    dimensions: { width: DEFAULT_MAP_WIDTH, height: DEFAULT_MAP_HEIGHT },
    terrain: [
      { type: 'water', x: 608, y: 0, width: 64, height: 288, blocksMovement: true },
      { type: 'bridge', x: 608, y: 288, width: 64, height: 192, blocksMovement: false },
      { type: 'water', x: 608, y: 480, width: 64, height: 288, blocksMovement: true },
    ],
    visibility: 'public',
    version: 1,
  },
  {
    name: 'Citadel Chokepoint',
    dimensions: { width: DEFAULT_MAP_WIDTH, height: DEFAULT_MAP_HEIGHT },
    terrain: [
      { type: 'wall', x: 576, y: 64, width: 64, height: 192, blocksMovement: true },
      { type: 'wall', x: 576, y: 512, width: 64, height: 192, blocksMovement: true },
      { type: 'stone', x: 544, y: 320, width: 128, height: 128, blocksMovement: false },
    ],
    visibility: 'public',
    version: 1,
  },
];
