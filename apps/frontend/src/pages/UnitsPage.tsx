import type { UnitCategory } from '@battle-simulator/game-contracts';
import { createUnitSchema } from '@battle-simulator/validation';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../state/hooks';
import {
  createAdminUnit,
  fetchUnits,
  selectCategory,
  toggleAdminUnitStatus,
} from '../state/slices/unitsSlice';

export function UnitsPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const { items: units, categories, selectedCategory, loading, error } = useAppSelector(
    (s) => s.units,
  );

  const isAdmin = user?.role === 'admin';

  const [type, setType] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<UnitCategory>('army');
  const [health, setHealth] = useState(120);
  const [damage, setDamage] = useState(18);
  const [attackRange, setAttackRange] = useState(40);
  const [movementSpeed, setMovementSpeed] = useState(90);
  const [armor, setArmor] = useState(4);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    void dispatch(fetchUnits({ includeDisabled: isAdmin }));
  }, [dispatch, isAdmin]);

  const visibleUnits = units.filter(
    (u) => selectedCategory === 'all' || u.category === selectedCategory,
  );

  const handleCreateUnit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const parsed = createUnitSchema.safeParse({
      type: type.trim().toLowerCase(),
      name: name.trim(),
      category,
      stats: {
        health: Number(health),
        damage: Number(damage),
        attackRange: Number(attackRange),
        attackSpeed: 1,
        movementSpeed: Number(movementSpeed),
        armor: Number(armor),
      },
      abilities: [],
      asset: { spriteUrl: `/assets/units/${type.trim().toLowerCase() || 'unit'}.svg` },
      enabled: true,
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? 'Invalid unit payload');
      return;
    }

    const action = await dispatch(createAdminUnit(parsed.data));
    if (createAdminUnit.fulfilled.match(action)) {
      setType('');
      setName('');
    } else if (createAdminUnit.rejected.match(action)) {
      setFormError((action.payload as string) ?? 'Failed to create unit');
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Unit Catalog</h1>
          <p className="text-sm text-slate-400">
            Browse combat stats across Army, Animals, Mythical, and Terrain units.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['all', ...categories] as Array<'all' | UnitCategory>).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => dispatch(selectCategory(cat))}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                selectedCategory === cat
                  ? 'bg-sky-500 text-slate-950'
                  : 'border border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs text-rose-300">
          {error}
        </div>
      )}

      {loading && units.length === 0 ? (
        <div className="text-sm text-slate-400">Loading units...</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleUnits.map((unit) => (
            <div
              key={unit.id}
              className={`rounded-xl border p-4 ${
                unit.enabled
                  ? 'border-slate-800 bg-slate-900/80'
                  : 'border-slate-800/60 bg-slate-900/40 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-semibold text-white">{unit.name}</h3>
                  <span className="text-xs font-mono text-slate-400">{unit.type}</span>
                </div>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] uppercase text-sky-300">
                  {unit.category}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded bg-slate-950/70 p-2">
                  <dt className="text-slate-400">HP</dt>
                  <dd className="font-semibold text-white">{unit.stats.health}</dd>
                </div>
                <div className="rounded bg-slate-950/70 p-2">
                  <dt className="text-slate-400">Damage</dt>
                  <dd className="font-semibold text-white">{unit.stats.damage}</dd>
                </div>
                <div className="rounded bg-slate-950/70 p-2">
                  <dt className="text-slate-400">Armor</dt>
                  <dd className="font-semibold text-white">{unit.stats.armor}</dd>
                </div>
                <div className="rounded bg-slate-950/70 p-2">
                  <dt className="text-slate-400">Range</dt>
                  <dd className="font-semibold text-white">{unit.stats.attackRange}</dd>
                </div>
                <div className="rounded bg-slate-950/70 p-2">
                  <dt className="text-slate-400">Atk Spd</dt>
                  <dd className="font-semibold text-white">{unit.stats.attackSpeed}</dd>
                </div>
                <div className="rounded bg-slate-950/70 p-2">
                  <dt className="text-slate-400">Move</dt>
                  <dd className="font-semibold text-white">{unit.stats.movementSpeed}</dd>
                </div>
              </dl>

              {isAdmin && (
                <div className="mt-3 flex justify-end border-t border-slate-800 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      void dispatch(toggleAdminUnitStatus({ id: unit.id, enabled: !unit.enabled }))
                    }
                    className={`rounded-md px-3 py-1 text-xs font-medium ${
                      unit.enabled
                        ? 'border border-rose-500/40 text-rose-300 hover:bg-rose-500/10'
                        : 'border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10'
                    }`}
                  >
                    {unit.enabled ? 'Disable Unit' : 'Enable Unit'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {isAdmin && (
        <form
          onSubmit={(e) => void handleCreateUnit(e)}
          className="space-y-4 rounded-xl border border-amber-500/30 bg-slate-900/90 p-5"
        >
          <h2 className="text-lg font-semibold text-amber-300">Admin: Add New Unit Type</h2>
          <div className="grid gap-3 sm:grid-cols-4">
            <input
              type="text"
              placeholder="type (e.g. paladin)"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            <input
              type="text"
              placeholder="Display Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as UnitCategory)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Health"
              value={health}
              onChange={(e) => setHealth(Number(e.target.value))}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-4">
            <input
              type="number"
              placeholder="Damage"
              value={damage}
              onChange={(e) => setDamage(Number(e.target.value))}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            <input
              type="number"
              placeholder="Attack Range"
              value={attackRange}
              onChange={(e) => setAttackRange(Number(e.target.value))}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            <input
              type="number"
              placeholder="Move Speed"
              value={movementSpeed}
              onChange={(e) => setMovementSpeed(Number(e.target.value))}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
            <input
              type="number"
              placeholder="Armor"
              value={armor}
              onChange={(e) => setArmor(Number(e.target.value))}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          {formError && <p className="text-xs text-rose-400">{formError}</p>}
          <button
            type="submit"
            className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
          >
            Create Unit
          </button>
        </form>
      )}
    </div>
  );
}
