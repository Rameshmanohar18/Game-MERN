import type { UnitInstanceState } from '@battle-simulator/game-contracts';

/**
 * Deterministic FNV-1a 32-bit state hash for detecting simulation divergence
 * across client prediction, server authority, and replays.
 */
export function hashSimulationState(tick: number, units: readonly UnitInstanceState[]): string {
  let hash = 2166136261;

  const mix = (value: string): void => {
    for (let i = 0; i < value.length; i += 1) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
  };

  mix(`t:${tick}`);
  const sorted = [...units].sort((a, b) => a.id.localeCompare(b.id));
  for (const unit of sorted) {
    mix(
      `|${unit.id}:${unit.type}:${unit.team}:${Math.round(unit.x)}:${Math.round(unit.y)}:${Math.round(unit.health)}:${unit.state}`,
    );
  }

  return (hash >>> 0).toString(16).padStart(8, '0');
}
