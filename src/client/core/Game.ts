import * as THREE from 'three';
import { AssetLoader } from './AssetLoader';
import { GameLoop } from './GameLoop';
import { Renderer } from '../renderer/Renderer';
import { Camera } from '../renderer/Camera';
import { GameScene } from '../scene/GameScene';
import { DebugMode } from '../debug/DebugMode';

export class Game {
  private readonly renderer: Renderer;
  private readonly camera: Camera;
  private readonly scene: GameScene;
  private readonly debug: DebugMode;
  private readonly loop: GameLoop;
  readonly assets = new AssetLoader();

  constructor(private readonly container: HTMLElement) {
    this.renderer = new Renderer(container);
    this.camera = new Camera();
    this.scene = new GameScene();
    this.debug = new DebugMode(this.scene.instance, this.camera.instance);
    this.loop = new GameLoop((delta, elapsed) => this.update(delta, elapsed));
    this.handleResize();
    window.addEventListener('resize', this.handleResize);
  }

  start(): void { this.loop.start(); }

  stop(): void { this.loop.stop(); }

  dispose(): void {
    this.stop();
    window.removeEventListener('resize', this.handleResize);
    this.renderer.dispose();
  }

  private update(delta: number, elapsed: number): void {
    this.scene.update(delta, elapsed);
    this.debug.update(delta);
    this.renderer.render(this.scene.instance, this.camera.instance);
  }

  private readonly handleResize = (): void => {
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.renderer.resize(width, height);
    this.camera.resize(width, height);
  };
}

export type { THREE };
