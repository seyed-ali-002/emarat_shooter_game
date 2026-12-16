import * as THREE from 'three';

export class Camera {
  readonly instance: THREE.PerspectiveCamera;
  private aspect = 1;

  constructor(fov = 75, near = 0.1, far = 1000) {
    this.instance = new THREE.PerspectiveCamera(fov, this.aspect, near, far);
    this.instance.position.set(0, 2, 6);
  }

  resize(width: number, height: number): void {
    this.aspect = Math.max(width, 1) / Math.max(height, 1);
    this.instance.aspect = this.aspect;
    this.instance.updateProjectionMatrix();
  }
}
