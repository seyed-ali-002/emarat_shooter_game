import * as THREE from 'three';

function createCanvasTexture(drawFn, width = 512, height = 512, repeatX = 1, repeatY = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMaterials() {
  // آجر سنتی دیوارها و نما
  const brickTex = createCanvasTexture((ctx, w, h) => {
    ctx.fillStyle = '#ddd3c4';
    ctx.fillRect(0, 0, w, h);
    const rows = 16, cols = 6;
    const bh = h / rows, bw = w / cols;
    const tones = ['#cfb28e', '#d6bc99', '#c5a57e', '#dcc5a4', '#cbb08a'];
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (bw * 0.5);
      for (let c = -1; c <= cols; c++) {
        ctx.fillStyle = tones[(r * 7 + c * 3 + 10) % tones.length];
        ctx.fillRect(c * bw + offset + 3, r * bh + 3, bw - 6, bh - 6);
      }
    }
  }, 512, 512, 2, 2);

  // آجرچینی حصیری داخل تورفتگی‌ها و سردر ورودی
  const herringboneTex = createCanvasTexture((ctx, w, h) => {
    ctx.fillStyle = '#dfd6c7';
    ctx.fillRect(0, 0, w, h);
    const cell = 64;
    const tones = ['#cfb18a', '#d7bd98', '#c3a27b', '#dcc6a5'];
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        const isVertical = ((x / cell + y / cell) % 2) === 0;
        const pad = 3;
        if (isVertical) {
          for (let i = 0; i < 2; i++) {
            ctx.fillStyle = tones[(x + y + i * 3) % tones.length];
            ctx.fillRect(x + i * (cell / 2) + pad, y + pad, cell / 2 - pad * 2, cell - pad * 2);
          }
        } else {
          for (let i = 0; i < 2; i++) {
            ctx.fillStyle = tones[(x + y + i * 5) % tones.length];
            ctx.fillRect(x + pad, y + i * (cell / 2) + pad, cell - pad * 2, cell / 2 - pad * 2);
          }
        }
      }
    }
  }, 512, 512, 2, 2);

  // سنگ‌فرش/آجر فرش حیاط
  const paverTex = createCanvasTexture((ctx, w, h) => {
    ctx.fillStyle = '#bfb4a2';
    ctx.fillRect(0, 0, w, h);
    const step = 64;
    const tones = ['#9d8b79', '#a89683', '#92806f', '#b29f8c'];
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        ctx.fillStyle = tones[((x / step) * 3 + (y / step) * 5) % tones.length];
        ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
      }
    }
  }, 512, 512, 5, 5);

  // کاشی هفت‌رنگ بدنه حوض حیاط
  const poolTileTex = createCanvasTexture((ctx, w, h) => {
    ctx.fillStyle = '#194a7a';
    ctx.fillRect(0, 0, w, h);
    const s = 64;
    for (let y = 0; y < h; y += s) {
      for (let x = 0; x < w; x += s) {
        ctx.strokeStyle = '#e8d8b5';
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 4, y + 4, s - 8, s - 8);
        ctx.fillStyle = '#00a8b5';
        ctx.beginPath();
        ctx.arc(x + s / 2, y + s / 2, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d97a26';
        ctx.beginPath();
        ctx.arc(x + s / 2, y + s / 2, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, 256, 128, 4, 1);

  // موکت طوسی کف زیرزمین
  const carpetTex = createCanvasTexture((ctx, w, h) => {
    ctx.fillStyle = '#5a5d62';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 12000; i++) {
      const v = 75 + Math.floor(Math.random() * 35);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }, 256, 256, 6, 6);

  return {
    brick: new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.85 }),
    herringbone: new THREE.MeshStandardMaterial({ map: herringboneTex, roughness: 0.85 }),
    paver: new THREE.MeshStandardMaterial({ map: paverTex, roughness: 0.9 }),
    poolSideTile: new THREE.MeshStandardMaterial({ map: poolTileTex, roughness: 0.3 }),
    turquoise: new THREE.MeshStandardMaterial({ color: 0x0ea5b7, roughness: 0.28, metalness: 0.1 }),
    water: new THREE.MeshStandardMaterial({
      color: 0x2b7a78, roughness: 0.1, metalness: 0.25, transparent: true, opacity: 0.82
    }),
    blueTile: new THREE.MeshStandardMaterial({ color: 0x2c6684, roughness: 0.35, metalness: 0.1 }),
    tealTile: new THREE.MeshStandardMaterial({ color: 0x1e5c5c, roughness: 0.35, metalness: 0.1 }),
    plaster: new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.9, side: THREE.DoubleSide }),
    carpet: new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.95 }),
    woodFrame: new THREE.MeshStandardMaterial({ color: 0x8b4d24, roughness: 0.6 }),
    glassRed: new THREE.MeshStandardMaterial({ color: 0xb91c1c, transparent: true, opacity: 0.65, side: THREE.DoubleSide }),
    glassBlue: new THREE.MeshStandardMaterial({ color: 0x1d4ed8, transparent: true, opacity: 0.65, side: THREE.DoubleSide }),
    glassGreen: new THREE.MeshStandardMaterial({ color: 0x15803d, transparent: true, opacity: 0.65, side: THREE.DoubleSide }),
    glassAmber: new THREE.MeshStandardMaterial({ color: 0xd97706, transparent: true, opacity: 0.65, side: THREE.DoubleSide }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x1e2024, roughness: 0.45, metalness: 0.4 }),
    warmBulb: new THREE.MeshBasicMaterial({ color: 0xffd27d }),
    coolBulb: new THREE.MeshBasicMaterial({ color: 0xfff8eb })
  };
}
