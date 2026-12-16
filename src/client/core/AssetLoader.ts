import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js';
import * as THREE from 'three';

export class AssetLoader {
  private readonly gltfLoader = new GLTFLoader();
  private readonly textureLoader = new THREE.TextureLoader();

  loadGLTF(url: string): Promise<GLTF> {
    return this.gltfLoader.loadAsync(url);
  }

  loadTexture(url: string): Promise<THREE.Texture> {
    return this.textureLoader.loadAsync(url);
  }
}
