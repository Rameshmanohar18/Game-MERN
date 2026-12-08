import { DEFAULT_UNITS } from '@battle-simulator/game-config';
import type { Team, UnitCategory } from '@battle-simulator/game-contracts';
import { useEffect, useState } from 'react';
import { GameCanvas } from '../components/canvas/GameCanvas';
import { useAppDispatch, useAppSelector } from '../state/hooks';
import {
  setPaused,
  setSandboxTool,
  setSelectedTeam,
  setSpeed,
} from '../state/slices/gameSlice';
import { fetchMaps, setActiveMapId } from '../state/slices/mapSlice';
import { fetchUnits, selectCategory, selectUnitType } from '../state/slices/unitsSlice';

export function GamePage() {
  const dispatch = useAppDispatch();
  const { items: units, categories, selectedCategory, selectedUnitType } = useAppSelector(
    (s) => s.units,
  );
  const { items: maps, activeMapId } = useAppSelector((s) => s.maps);
  const { selectedTeam, tool, paused, speed, unitCount, tick, fps } = useAppSelector(
    (s) => s.game,
  );

  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    void dispatch(fetchUnits());
    void dispatch(fetchMaps());
  }, [dispatch]);

  const effectiveUnits =
    units.length > 0
      ? units
      : DEFAULT_UNITS.map((u, i) => ({
          ...u,
          id: `fallback-${i}`,
          createdAt: '',
          updatedAt: '',
        }));

  const filteredUnits = effectiveUnits.filter(
    (u) => u.enabled && (selectedCategory === 'all' || u.category === selectedCategory),
  );
  const activeMap = maps.find((m) => m.id === activeMapId);

  return (
    <div className="mx-auto max-w-7xl space-y-4 px-4 py-6">
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => dispatch(setPaused(!paused))}
            className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition ${
              paused
                ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
            }`}
          >
            {paused ? 'Start Simulation' : 'Pause'}
          </button>

          <button
            type="button"
            onClick={() => {
              dispatch(setPaused(true));
              setResetSignal((n) => n + 1);
            }}
            className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-800"
          >
            Reset
          </button>

          <select
            aria-label="Simulation speed"
            value={speed}
            onChange={(e) => dispatch(setSpeed(Number(e.target.value)))}
            className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-sm text-slate-200"
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={2}>2x</option>
          </select>

          <select
            aria-label="Select battlefield map"
            value={activeMapId ?? ''}
            onChange={(e) => dispatch(setActiveMapId(e.target.value || null))}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-slate-200"
          >
            {maps.length === 0 ? (
              <option value="">Default Plains (1280x768)</option>
            ) : (
              maps.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.dimensions.width}x{m.dimensions.height})
                </option>
              ))
            )}
          </select>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-slate-300">
          <span>FPS: {fps}</span>
          <span>Tick: {tick}</span>
          <span>Units: {unitCount}</span>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        <aside className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Team & Tool
            </h2>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {(['red', 'blue', 'neutral'] as Team[]).map((team) => (
                <button
                  key={team}
                  type="button"
                  onClick={() => dispatch(setSelectedTeam(team))}
                  className={`rounded-md py-1.5 text-xs font-semibold capitalize transition ${
                    selectedTeam === team
                      ? 'bg-sky-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {team}
                </button>
              ))}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => dispatch(setSandboxTool('place'))}
                className={`rounded-md py-1.5 text-xs font-medium ${
                  tool === 'place' ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40' : 'bg-slate-800 text-slate-300'
                }`}
              >
                Place Unit
              </button>
              <button
                type="button"
                onClick={() => dispatch(setSandboxTool('erase'))}
                className={`rounded-md py-1.5 text-xs font-medium ${
                  tool === 'erase' ? 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/40' : 'bg-slate-800 text-slate-300'
                }`}
              >
                Eraser
              </button>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Unit Palette
            </h2>
            <div className="mt-2 flex flex-wrap gap-1">
              {(['all', ...categories] as Array<'all' | UnitCategory>).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => dispatch(selectCategory(cat))}
                  className={`rounded px-2 py-1 text-xs capitalize ${
                    selectedCategory === cat
                      ? 'bg-sky-500/25 text-sky-300'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-3 max-h-80 space-y-2 overflow-y-auto pr-1">
              {filteredUnits.map((unit) => (
                <button
                  key={unit.type}
                  type="button"
                  onClick={() => {
                    dispatch(selectUnitType(unit.type));
                    dispatch(setSandboxTool('place'));
                  }}
                  className={`w-full rounded-lg border p-2.5 text-left transition ${
                    selectedUnitType === unit.type
                      ? 'border-sky-500 bg-sky-500/10'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">{unit.name}</span>
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] uppercase text-slate-400">
                      {unit.category}
                    </span>
                  </div>
                  <div className="mt-1 flex gap-3 text-[11px] text-slate-400">
                    <span>HP {unit.stats.health}</span>
                    <span>DMG {unit.stats.damage}</span>
                    <span>RNG {unit.stats.attackRange}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section className="lg:col-span-3">
          <GameCanvas
            activeMap={activeMap}
            unitsCatalog={effectiveUnits}
            resetSignal={resetSignal}
          />
        </section>
      </div>
    </div>
  );
}
