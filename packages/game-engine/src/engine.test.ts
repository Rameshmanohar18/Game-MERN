import { describe, expect, it } from 'vitest';
import { DEFAULT_UNITS } from '@battle-simulator/game-config';
import { RandomGenerator, SimulationClock, SimulationEngine } from './index.js';

describe('@battle-simulator/game-engine', () => {
  it('advances fixed ticks deterministically at 20 ticks/sec', () => {
    const clock = new SimulationClock(20);
    expect(clock.advance(125)).toBe(2);
    expect(clock.tick).toBe(2);
    expect(clock.advance(25)).toBe(1);
    expect(clock.tick).toBe(3);
  });

  it('produces identical random sequences for the same seed', () => {
    const rngA = new RandomGenerator(42);
    const rngB = new RandomGenerator(42);
    expect([rngA.next(), rngA.next(), rngA.next()]).toEqual([
      rngB.next(),
      rngB.next(),
      rngB.next(),
    ]);
  });

  it('validates map bounds and blocked terrain during unit placement', () => {
    const engine = new SimulationEngine({
      dimensions: { width: 640, height: 480 },
      terrain: [{ type: 'wall', x: 100, y: 100, width: 64, height: 64, blocksMovement: true }],
    });

    const soldier = DEFAULT_UNITS[0];
    expect(() =>
      engine.placeUnit({ id: 'u1', unitDef: soldier, team: 'red', x: 120, y: 120 }),
    ).toThrow('Cannot place unit on blocked terrain');

    const placed = engine.placeUnit({ id: 'u2', unitDef: soldier, team: 'red', x: 50, y: 50 });
    expect(placed.health).toBe(soldier.stats.health);
    expect(engine.getSnapshot().units).toHaveLength(1);
  });
});
