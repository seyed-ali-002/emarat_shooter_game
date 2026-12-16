import * as THREE from 'three';

export class DebugMode {
  readonly enabled: boolean;
  private readonly panel: HTMLDivElement;
  private readonly stats = new Map<string, HTMLSpanElement>();

  constructor(private readonly scene: THREE.Scene, private readonly camera: THREE.Camera) {
    this.enabled = new URLSearchParams(window.location.search).get('debug') === '1';
    this.panel = document.createElement('div');
    this.panel.className = 'debug-panel';
    this.panel.hidden = !this.enabled;
    document.body.appendChild(this.panel);
    this.addStat('fps', 'FPS');
    this.addStat('objects', 'Objects');
    this.addStat('camera', 'Camera');
  }

  update(deltaSeconds: number): void {
    if (!this.enabled) return;
    const fps = deltaSeconds > 0 ? Math.round(1 / deltaSeconds) : 0;
    this.stats.get('fps')!.textContent = String(fps);
    this.stats.get('objects')!.textContent = String(this.scene.children.length);
    this.stats.get('camera')!.textContent = this.camera.position.toArray().map((v) => v.toFixed(1)).join(', ');
  }

  private addStat(key: string, label: string): void {
    const row = document.createElement('div');
    row.innerHTML = `<span>${label}</span> <strong></strong>`;
    this.panel.appendChild(row);
    this.stats.set(key, row.querySelector('strong')!);
  }
}
