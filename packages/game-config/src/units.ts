import type { UnitAbilityDTO, UnitCategory, UnitStatsDTO } from '@battle-simulator/game-contracts';

export interface DefaultUnitDefinition {
  type: string;
  name: string;
  category: UnitCategory;
  stats: UnitStatsDTO;
  abilities: UnitAbilityDTO[];
  asset: {
    spriteUrl: string;
    animationUrl?: string;
  };
  enabled: boolean;
  version: number;
}

export const DEFAULT_UNITS: DefaultUnitDefinition[] = [
  {
    type: 'soldier',
    name: 'Foot Soldier',
    category: 'army',
    stats: {
      health: 120,
      damage: 15,
      attackRange: 36,
      attackSpeed: 1.2,
      movementSpeed: 95,
      armor: 4,
    },
    abilities: [{ name: 'Shield Bash', cooldown: 6, damage: 22, range: 36 }],
    asset: { spriteUrl: '/assets/units/soldier.svg' },
    enabled: true,
    version: 1,
  },
  {
    type: 'archer',
    name: 'Longbow Archer',
    category: 'army',
    stats: {
      health: 75,
      damage: 18,
      attackRange: 240,
      attackSpeed: 1.0,
      movementSpeed: 85,
      armor: 1,
    },
    abilities: [{ name: 'Volley Shot', cooldown: 8, damage: 28, range: 260 }],
    asset: { spriteUrl: '/assets/units/archer.svg' },
    enabled: true,
    version: 1,
  },
  {
    type: 'knight',
    name: 'Armored Knight',
    category: 'army',
    stats: {
      health: 220,
      damage: 24,
      attackRange: 42,
      attackSpeed: 0.9,
      movementSpeed: 110,
      armor: 10,
    },
    abilities: [{ name: 'Cavalry Charge', cooldown: 10, damage: 45, range: 64 }],
    asset: { spriteUrl: '/assets/units/knight.svg' },
    enabled: true,
    version: 1,
  },
  {
    type: 'dire_wolf',
    name: 'Dire Wolf',
    category: 'animals',
    stats: {
      health: 95,
      damage: 20,
      attackRange: 32,
      attackSpeed: 1.6,
      movementSpeed: 150,
      armor: 2,
    },
    abilities: [{ name: 'Pack Pounce', cooldown: 5, damage: 30, range: 50 }],
    asset: { spriteUrl: '/assets/units/dire_wolf.svg' },
    enabled: true,
    version: 1,
  },
  {
    type: 'dragon',
    name: 'Ember Dragon',
    category: 'mythical',
    stats: {
      health: 520,
      damage: 55,
      attackRange: 170,
      attackSpeed: 0.7,
      movementSpeed: 120,
      armor: 12,
    },
    abilities: [{ name: 'Flame Breath', cooldown: 9, damage: 85, range: 190 }],
    asset: { spriteUrl: '/assets/units/dragon.svg' },
    enabled: true,
    version: 1,
  },
  {
    type: 'barricade',
    name: 'Wooden Barricade',
    category: 'terrain',
    stats: {
      health: 300,
      damage: 0,
      attackRange: 0,
      attackSpeed: 0,
      movementSpeed: 0,
      armor: 15,
    },
    abilities: [],
    asset: { spriteUrl: '/assets/units/barricade.svg' },
    enabled: true,
    version: 1,
  },
];
