export type Team = 'red' | 'blue' | 'neutral';

export type UnitCategory = 'army' | 'animals' | 'mythical' | 'terrain';

export type UserRole = 'player' | 'admin';

export type UserStatus = 'active' | 'suspended';

export type MapVisibility = 'private' | 'public';

export type TerrainType = 'grass' | 'water' | 'stone' | 'wall' | 'forest' | 'bridge';

export interface UnitStatsDTO {
  health: number;
  damage: number;
  attackRange: number;
  attackSpeed: number;
  movementSpeed: number;
  armor: number;
}

export interface UnitAbilityDTO {
  name: string;
  cooldown: number;
  damage?: number;
  range?: number;
}

export interface UnitAssetDTO {
  spriteUrl: string;
  animationUrl?: string;
}

export interface UnitDTO {
  id: string;
  type: string;
  name: string;
  category: UnitCategory;
  stats: UnitStatsDTO;
  abilities: UnitAbilityDTO[];
  asset: UnitAssetDTO;
  enabled: boolean;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface TerrainTileDTO {
  type: TerrainType;
  x: number;
  y: number;
  width: number;
  height: number;
  blocksMovement: boolean;
}

export interface MapDimensionsDTO {
  width: number;
  height: number;
}

export interface MapDTO {
  id: string;
  ownerId: string;
  name: string;
  dimensions: MapDimensionsDTO;
  terrain: TerrainTileDTO[];
  visibility: MapVisibility;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface UnitInstanceState {
  id: string;
  type: string;
  team: Team;
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  state: 'idle' | 'moving' | 'attacking' | 'dead';
}
