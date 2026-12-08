import {
  DEFAULT_GRID_CELL_SIZE,
  DEFAULT_MAP_HEIGHT,
  DEFAULT_MAP_WIDTH,
  TERRAIN_COLORS,
} from '@battle-simulator/game-config';
import type { MapVisibility, TerrainTileDTO, TerrainType } from '@battle-simulator/game-contracts';
import { createMapSchema } from '@battle-simulator/validation';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../state/hooks';
import {
  createMap,
  deleteMap,
  duplicateMap,
  fetchMaps,
  setActiveMapId,
} from '../state/slices/mapSlice';

const BRUSH_TYPES: Array<{ type: TerrainType; label: string; blocksMovement: boolean }> = [
  { type: 'wall', label: 'Wall (Blocks)', blocksMovement: true },
  { type: 'water', label: 'Water (Blocks)', blocksMovement: true },
  { type: 'forest', label: 'Forest', blocksMovement: false },
  { type: 'stone', label: 'Stone', blocksMovement: false },
  { type: 'bridge', label: 'Bridge', blocksMovement: false },
];

export function MapsPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((s) => s.auth.user);
  const { items: maps, error } = useAppSelector((s) => s.maps);

  const [name, setName] = useState('Custom Arena');
  const [width, setWidth] = useState(DEFAULT_MAP_WIDTH);
  const [height, setHeight] = useState(DEFAULT_MAP_HEIGHT);
  const [visibility, setVisibility] = useState<MapVisibility>('private');
  const [brush, setBrush] = useState<(typeof BRUSH_TYPES)[number]>(BRUSH_TYPES[0]);
  const [terrain, setTerrain] = useState<TerrainTileDTO[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    void dispatch(fetchMaps());
  }, [dispatch]);

  const tileSize = DEFAULT_GRID_CELL_SIZE * 2; // 64px blocks for quick map painting

  const handleEditorClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = width / rect.width;
    const scaleY = height / rect.height;
    const rawX = (e.clientX - rect.left) * scaleX;
    const rawY = (e.clientY - rect.top) * scaleY;
    const x = Math.floor(rawX / tileSize) * tileSize;
    const y = Math.floor(rawY / tileSize) * tileSize;

    if (x + tileSize > width || y + tileSize > height) return;

    const existingIdx = terrain.findIndex((t) => t.x === x && t.y === y);
    if (existingIdx !== -1) {
      setTerrain((prev) => prev.filter((_, idx) => idx !== existingIdx));
      return;
    }

    setTerrain((prev) => [
      ...prev,
      {
        type: brush.type,
        x,
        y,
        width: tileSize,
        height: tileSize,
        blocksMovement: brush.blocksMovement,
      },
    ]);
  };

  const handleCreateMap = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!user) {
      setFormError('Sign in to save custom maps');
      return;
    }

    const parsed = createMapSchema.safeParse({
      name: name.trim(),
      dimensions: { width, height },
      terrain,
      visibility,
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? 'Invalid map configuration');
      return;
    }

    const action = await dispatch(createMap(parsed.data));
    if (createMap.fulfilled.match(action)) {
      setTerrain([]);
      setName('Custom Arena');
    } else if (createMap.rejected.match(action)) {
      setFormError((action.payload as string) ?? 'Failed to save map');
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Map Studio</h1>
        <p className="text-sm text-slate-400">
          Paint custom terrain obstacles, duplicate public arenas, or load a map into Sandbox.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs text-rose-300">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Saved Maps List */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            Available Maps ({maps.length})
          </h2>
          <div className="space-y-2.5">
            {maps.map((m) => {
              const isOwner = user && (m.ownerId === user.id || user.role === 'admin');
              return (
                <div
                  key={m.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-white">{m.name}</h3>
                      <p className="text-xs text-slate-400">
                        {m.dimensions.width}x{m.dimensions.height} • {m.terrain.length} tiles •{' '}
                        <span className="capitalize">{m.visibility}</span>
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        dispatch(setActiveMapId(m.id));
                        navigate('/');
                      }}
                      className="rounded bg-sky-500 px-2.5 py-1 text-xs font-semibold text-slate-950 hover:bg-sky-400"
                    >
                      Play on Map
                    </button>
                    {user && (
                      <button
                        type="button"
                        onClick={() => void dispatch(duplicateMap(m.id))}
                        className="rounded border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
                      >
                        Duplicate
                      </button>
                    )}
                    {isOwner && (
                      <button
                        type="button"
                        onClick={() => void dispatch(deleteMap(m.id))}
                        className="rounded border border-rose-500/40 px-2.5 py-1 text-xs text-rose-300 hover:bg-rose-500/10"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Visual Map Editor */}
        <form
          onSubmit={(e) => void handleCreateMap(e)}
          className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4 lg:col-span-2"
        >
          <div className="grid gap-3 sm:grid-cols-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Map name"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-white sm:col-span-2"
            />
            <select
              value={`${width}x${height}`}
              onChange={(e) => {
                const [w, h] = e.target.value.split('x').map(Number);
                setWidth(w);
                setHeight(h);
                setTerrain([]);
              }}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-white"
            >
              <option value="960x576">Small (960x576)</option>
              <option value="1280x768">Standard (1280x768)</option>
              <option value="1600x960">Large (1600x960)</option>
            </select>
            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as MapVisibility)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-white"
            >
              <option value="private">Private</option>
              <option value="public">Public</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BRUSH_TYPES.map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() => setBrush(item)}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
                  brush.type === item.type
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                <span
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: TERRAIN_COLORS[item.type] }}
                />
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setTerrain([])}
              className="ml-auto rounded border border-slate-700 px-2.5 py-1 text-xs text-slate-400 hover:text-white"
            >
              Clear Terrain
            </button>
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            onClick={handleEditorClick}
            className="w-full cursor-pointer rounded-lg border border-slate-800 bg-slate-950"
          >
            {terrain.map((tile, idx) => (
              <rect
                key={`${tile.x}-${tile.y}-${idx}`}
                x={tile.x}
                y={tile.y}
                width={tile.width}
                height={tile.height}
                fill={TERRAIN_COLORS[tile.type]}
                stroke="rgba(255,255,255,0.2)"
                strokeWidth={2}
              />
            ))}
          </svg>

          {formError && <p className="text-xs text-rose-400">{formError}</p>}

          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Click grid cells to place or remove 64x64 terrain blocks ({terrain.length} placed)
            </span>
            <button
              type="submit"
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Save Map
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
