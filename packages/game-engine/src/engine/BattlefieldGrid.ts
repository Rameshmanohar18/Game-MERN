import type { TerrainTileDTO } from '@battle-simulator/game-contracts';
import { DEFAULT_GRID_CELL_SIZE } from '@battle-simulator/game-config';

export interface GridCoordinates {
  col: number;
  row: number;
}

export class BattlefieldGrid {
  readonly width: number;
  readonly height: number;
  readonly cellSize: number;

  constructor(width: number, height: number, cellSize = DEFAULT_GRID_CELL_SIZE) {
    this.width = width;
    this.height = height;
    this.cellSize = cellSize;
  }

  get columns(): number {
    return Math.floor(this.width / this.cellSize);
  }

  get rows(): number {
    return Math.floor(this.height / this.cellSize);
  }

  snapToGrid(x: number, y: number): { x: number; y: number } {
    const snappedX = Math.floor(x / this.cellSize) * this.cellSize;
    const snappedY = Math.floor(y / this.cellSize) * this.cellSize;
    return {
      x: Math.max(0, Math.min(snappedX, this.width - this.cellSize)),
      y: Math.max(0, Math.min(snappedY, this.height - this.cellSize)),
    };
  }

  worldToCell(x: number, y: number): GridCoordinates {
    return {
      col: Math.floor(x / this.cellSize),
      row: Math.floor(y / this.cellSize),
    };
  }

  isWithinBounds(x: number, y: number): boolean {
    return x >= 0 && y >= 0 && x <= this.width && y <= this.height;
  }

  isBlocked(x: number, y: number, terrain: readonly TerrainTileDTO[]): boolean {
    return terrain.some(
      (tile) =>
        tile.blocksMovement &&
        x >= tile.x &&
        x < tile.x + tile.width &&
        y >= tile.y &&
        y < tile.y + tile.height,
    );
  }
}
