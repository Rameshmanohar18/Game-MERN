import { DEFAULT_GRID_CELL_SIZE } from '@battle-simulator/game-config';
import type { MapDTO, UnitDTO } from '@battle-simulator/game-contracts';
import { SimulationEngine } from '@battle-simulator/game-engine';
import { useEffect, useRef, useState } from 'react';
import { Camera } from '../../core/Camera';
import { CanvasRenderer, type RenderHoverCell } from '../../core/CanvasRenderer';
import { GameLoop } from '../../core/GameLoop';
import { useAppDispatch, useAppSelector } from '../../state/hooks';
import { syncEngineMetrics } from '../../state/slices/gameSlice';

interface GameCanvasProps {
  activeMap?: MapDTO;
  unitsCatalog: UnitDTO[];
  resetSignal: number;
}

export function GameCanvas({ activeMap, unitsCatalog, resetSignal }: GameCanvasProps) {
  const dispatch = useAppDispatch();
  const { selectedTeam, tool, paused, speed } = useAppSelector((s) => s.game);
  const selectedUnitType = useAppSelector((s) => s.units.selectedUnitType);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<SimulationEngine>(new SimulationEngine());
  const cameraRef = useRef<Camera>(new Camera());
  const rendererRef = useRef<CanvasRenderer>(new CanvasRenderer());
  const hoverCellRef = useRef<RenderHoverCell | null>(null);
  const [placementMessage, setPlacementMessage] = useState<string | null>(null);

  // Sync map into engine
  useEffect(() => {
    if (activeMap) {
      engineRef.current.loadMap(activeMap.dimensions, activeMap.terrain);
    }
  }, [activeMap, resetSignal]);

  // Sync pause and speed
  useEffect(() => {
    if (paused) {
      engineRef.current.pause();
    } else {
      engineRef.current.resume();
    }
  }, [paused]);

  useEffect(() => {
    engineRef.current.clock.setSpeed(speed);
  }, [speed]);

  // Start GameLoop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let metricsTick = 0;
    const loop = new GameLoop((deltaMs, fps) => {
      const engine = engineRef.current;
      engine.step(deltaMs);
      const snapshot = engine.getSnapshot();
      rendererRef.current.render(
        ctx,
        canvas.width,
        canvas.height,
        snapshot,
        cameraRef.current,
        hoverCellRef.current,
      );

      metricsTick += 1;
      if (metricsTick % 12 === 0) {
        dispatch(
          syncEngineMetrics({
            unitCount: snapshot.units.length,
            tick: snapshot.tick,
            fps,
          }),
        );
      }
    });

    loop.start();
    return () => loop.stop();
  }, [dispatch]);

  const toWorldPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const sx = (clientX - rect.left) * scaleX;
    const sy = (clientY - rect.top) * scaleY;
    return cameraRef.current.screenToWorld(sx, sy);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const world = toWorldPoint(e.clientX, e.clientY);
    if (!world) return;
    const engine = engineRef.current;
    const grid = engine.getGrid();

    if (!grid.isWithinBounds(world.x, world.y)) {
      hoverCellRef.current = null;
      return;
    }

    const snapped = grid.snapToGrid(world.x, world.y);
    const centerX = snapped.x + DEFAULT_GRID_CELL_SIZE / 2;
    const centerY = snapped.y + DEFAULT_GRID_CELL_SIZE / 2;
    const blocked = grid.isBlocked(centerX, centerY, engine.getSnapshot().terrain);

    hoverCellRef.current = {
      x: snapped.x,
      y: snapped.y,
      width: DEFAULT_GRID_CELL_SIZE,
      height: DEFAULT_GRID_CELL_SIZE,
      valid: !blocked,
    };
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const world = toWorldPoint(e.clientX, e.clientY);
    if (!world) return;
    const engine = engineRef.current;
    const grid = engine.getGrid();

    if (tool === 'erase') {
      const snapshot = engine.getSnapshot();
      const target = snapshot.units.find(
        (u) => Math.hypot(u.x - world.x, u.y - world.y) <= DEFAULT_GRID_CELL_SIZE * 0.6,
      );
      if (target) {
        engine.removeUnit(target.id);
        setPlacementMessage(null);
      }
      return;
    }

    const unitDef = unitsCatalog.find((u) => u.type === selectedUnitType && u.enabled);
    if (!unitDef) {
      setPlacementMessage('Select an enabled unit first');
      return;
    }

    const snapped = grid.snapToGrid(world.x, world.y);
    const spawnX = snapped.x + DEFAULT_GRID_CELL_SIZE / 2;
    const spawnY = snapped.y + DEFAULT_GRID_CELL_SIZE / 2;

    try {
      engine.placeUnit({
        id: crypto.randomUUID(),
        unitDef,
        team: selectedTeam,
        x: spawnX,
        y: spawnY,
      });
      setPlacementMessage(null);
    } catch (err) {
      setPlacementMessage(err instanceof Error ? err.message : 'Cannot place unit');
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.1 : 0.9;
    cameraRef.current.setZoom(cameraRef.current.zoom * factor);
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
      <canvas
        ref={canvasRef}
        width={960}
        height={576}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          hoverCellRef.current = null;
        }}
        onClick={handleCanvasClick}
        onWheel={handleWheel}
        className="block h-auto w-full cursor-crosshair"
      />
      <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950/80 px-4 py-2 text-xs text-slate-400">
        <span>
          Click grid cell to {tool === 'place' ? 'place selected unit' : 'erase unit'} • Scroll to zoom
        </span>
        {placementMessage && <span className="font-medium text-rose-400">{placementMessage}</span>}
        <button
          type="button"
          onClick={() => cameraRef.current.reset()}
          className="rounded border border-slate-700 px-2 py-0.5 text-slate-300 hover:bg-slate-800"
        >
          Reset Camera
        </button>
      </div>
    </div>
  );
}
