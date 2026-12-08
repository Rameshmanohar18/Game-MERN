export class Camera {
  x = 0;
  y = 0;
  zoom = 1;

  setZoom(nextZoom: number): void {
    this.zoom = Math.max(0.4, Math.min(2.5, nextZoom));
  }

  pan(dx: number, dy: number): void {
    this.x += dx;
    this.y += dy;
  }

  reset(): void {
    this.x = 0;
    this.y = 0;
    this.zoom = 1;
  }

  screenToWorld(screenX: number, screenY: number): { x: number; y: number } {
    return {
      x: (screenX - this.x) / this.zoom,
      y: (screenY - this.y) / this.zoom,
    };
  }
}
