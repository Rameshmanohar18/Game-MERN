import { describe, expect, it } from 'vitest';
import { createMapSchema, createUnitSchema, registerSchema } from './index.js';

describe('validation schemas', () => {
  it('validates user registration input', () => {
    const parsed = registerSchema.parse({
      username: 'commander_01',
      email: 'Commander@Example.com',
      password: 'Password123!',
    });

    expect(parsed.email).toBe('commander@example.com');
  });

  it('rejects out-of-bounds terrain tiles in map creation', () => {
    const result = createMapSchema.safeParse({
      name: 'Invalid Map',
      dimensions: { width: 640, height: 480 },
      terrain: [
        { type: 'wall', x: 600, y: 100, width: 64, height: 64, blocksMovement: true },
      ],
    });

    expect(result.success).toBe(false);
  });

  it('validates unit creation payload', () => {
    const parsed = createUnitSchema.parse({
      type: 'paladin',
      name: 'Paladin',
      category: 'army',
      stats: {
        health: 200,
        damage: 25,
        attackRange: 40,
        attackSpeed: 1,
        movementSpeed: 90,
        armor: 8,
      },
      asset: { spriteUrl: '/assets/units/paladin.svg' },
    });

    expect(parsed.enabled).toBe(true);
    expect(parsed.abilities).toEqual([]);
  });
});
