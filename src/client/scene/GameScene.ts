import * as THREE from 'three';

export class GameScene {
  readonly instance = new THREE.Scene();
  private readonly animatedObjects: THREE.Object3D[] = [];

  constructor() {
    this.instance.background = new THREE.Color(0x101722);
    this.instance.fog = new THREE.Fog(0x101722, 18, 60);
    this.buildMinimalScene();
  }

  update(deltaSeconds: number, elapsedSeconds: number): void {
    for (const object of this.animatedObjects) {
      object.rotation.y = elapsedSeconds * 0.35;
      object.position.y = 1.15 + Math.sin(elapsedSeconds * 1.5) * 0.08;
    }
    void deltaSeconds;
  }

  private buildMinimalScene(): void {
    const ambient = new THREE.HemisphereLight(0xbfd7ff, 0x202020, 1.5);
    this.instance.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3);
    keyLight.position.set(5, 9, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    this.instance.add(keyLight);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.MeshStandardMaterial({ color: 0x30353b, roughness: 0.88, metalness: 0.05 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.instance.add(floor);

    const grid = new THREE.GridHelper(30, 30, 0x68717d, 0x3d444c);
    grid.position.y = 0.012;
    this.instance.add(grid);

    const cube = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 2.2, 1.6),
      new THREE.MeshStandardMaterial({ color: 0x4d7cff, roughness: 0.5, metalness: 0.15 }),
    );
    cube.position.set(0, 1.1, 0);
    cube.castShadow = true;
    cube.receiveShadow = true;
    this.instance.add(cube);
    this.animatedObjects.push(cube);

    const marker = new THREE.Mesh(
      new THREE.TorusGeometry(1.8, 0.025, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0x66ccff }),
    );
    marker.rotation.x = -Math.PI / 2;
    marker.position.y = 0.03;
    this.instance.add(marker);
  }
}
