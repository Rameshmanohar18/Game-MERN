import { DEFAULT_GRID_CELL_SIZE, TEAM_COLORS, TERRAIN_COLORS } from '@battle-simulator/game-config';
import type { SimulationSnapshot } from '@battle-simulator/game-engine';
import type { Camera } from './Camera';

export interface RenderHoverCell {
  x: number;
  y: number;
  width: number;
  height: number;
  valid: boolean;
}

export class CanvasRenderer {
  render(
    ctx: CanvasRenderingContext2D,
    canvasWidth: number,
    canvasHeight: number,
    snapshot: SimulationSnapshot,
    camera: Camera,
    hoverCell?: RenderHoverCell | null,
  ): void {
    ctx.save();
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx.translate(camera.x, camera.y);
    ctx.scale(camera.zoom, camera.zoom);

    const { width, height } = snapshot.dimensions;

    // 1. Battlefield base
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, width, height);

    // 2. Terrain tiles
    for (const tile of snapshot.terrain) {
      ctx.fillStyle = TERRAIN_COLORS[tile.type] ?? '#334155';
      ctx.fillRect(tile.x, tile.y, tile.width, tile.height);
      if (tile.blocksMovement) {
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.18)';
        ctx.lineWidth = 1;
        ctx.strokeRect(tile.x, tile.y, tile.width, tile.height);
      }
    }

    // 3. Battlefield Grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= width; x += DEFAULT_GRID_CELL_SIZE) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y <= height; y += DEFAULT_GRID_CELL_SIZE) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Battlefield border + team midline guide
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, width, height);

    ctx.save();
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();
    ctx.restore();

    // 4. Hover placement indicator
    if (hoverCell) {
      ctx.fillStyle = hoverCell.valid ? 'rgba(34, 197, 94, 0.25)' : 'rgba(239, 68, 68, 0.28)';
      ctx.fillRect(hoverCell.x, hoverCell.y, hoverCell.width, hoverCell.height);
      ctx.strokeStyle = hoverCell.valid ? '#4ade80' : '#f87171';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(hoverCell.x, hoverCell.y, hoverCell.width, hoverCell.height);
    }

    // 5. Units
    for (const unit of snapshot.units) {
      const radius = 11;
      ctx.fillStyle = TEAM_COLORS[unit.team] ?? '#94a3b8';
      ctx.beginPath();
      ctx.arc(unit.x, unit.y, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Unit initial label
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(unit.type.slice(0, 2).toUpperCase(), unit.x, unit.y);

      // Health bar
      const barWidth = 24;
      const hpRatio = unit.maxHealth > 0 ? Math.max(0, unit.health / unit.maxHealth) : 0;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(unit.x - barWidth / 2, unit.y - radius - 8, barWidth, 4);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(unit.x - barWidth / 2, unit.y - radius - 8, barWidth * hpRatio, 4);
    }

    ctx.restore();
  }
}
