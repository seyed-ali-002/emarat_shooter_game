import * as THREE from 'three';

export class Renderer {
  readonly instance: THREE.WebGLRenderer;

  constructor(container: HTMLElement, antialias = true) {
    this.instance = new THREE.WebGLRenderer({ antialias, powerPreference: 'high-performance' });
    this.instance.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.instance.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight, false);
    this.instance.outputColorSpace = THREE.SRGBColorSpace;
    this.instance.toneMapping = THREE.ACESFilmicToneMapping;
    this.instance.toneMappingExposure = 1;
    this.instance.shadowMap.enabled = true;
    this.instance.shadowMap.type = THREE.PCFSoftShadowMap;
    this.instance.domElement.className = 'game-canvas';
    container.appendChild(this.instance.domElement);
  }

  resize(width: number, height: number): void {
    this.instance.setSize(Math.max(width, 1), Math.max(height, 1), false);
  }

  render(scene: THREE.Scene, camera: THREE.Camera): void {
    this.instance.render(scene, camera);
  }

  dispose(): void {
    this.instance.dispose();
  }
}
