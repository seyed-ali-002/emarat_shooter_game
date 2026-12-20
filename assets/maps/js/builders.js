import * as THREE from 'three';

function createArchRing({ innerRx, innerRy, thickness, depth, material }) {
  const shape = new THREE.Shape();
  const segs = 28;
  const outerRx = innerRx + thickness;
  const outerRy = innerRy + thickness;

  for (let i = 0; i <= segs; i++) {
    const t = Math.PI * (i / segs);
    const x = outerRx * Math.cos(t);
    const y = outerRy * Math.sin(t);
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  for (let i = segs; i >= 0; i--) {
    const t = Math.PI * (i / segs);
    shape.lineTo(innerRx * Math.cos(t), innerRy * Math.sin(t));
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  geo.translate(0, 0, -depth / 2);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function buildArchPath({ centerX = 0, holeW, holeBottom = 0, springY, holeArchH }) {
  const hole = new THREE.Path();
  hole.moveTo(centerX - holeW / 2, holeBottom);
  hole.lineTo(centerX - holeW / 2, springY);
  const segs = 24;
  for (let i = 1; i <= segs; i++) {
    const t = Math.PI * (1 - i / segs);
    hole.lineTo(centerX + (holeW / 2) * Math.cos(t), springY + holeArchH * Math.sin(t));
  }
  hole.lineTo(centerX + holeW / 2, holeBottom);
  hole.closePath();
  return hole;
}

function createArchedWall({ width, height, holeW, holeBottom = 0, springY, holeArchH, depth, material, extraHoles = [] }) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(width / 2, height);
  shape.lineTo(-width / 2, height);
  shape.closePath();

  shape.holes.push(buildArchPath({ centerX: 0, holeW, holeBottom, springY, holeArchH }));
  extraHoles.forEach((h) => shape.holes.push(buildArchPath(h)));

  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  geo.translate(0, 0, -depth / 2);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function createSmallStainedArchWindow(width, archH, mats) {
  const g = new THREE.Group();
  const rx = width / 2 - 0.03;
  const ry = archH - 0.03;
  const colors = [mats.glassGreen, mats.glassAmber, mats.glassRed, mats.glassBlue];
  const slices = 6;
  for (let i = 0; i < slices; i++) {
    const a1 = (Math.PI * i) / slices;
    const a2 = (Math.PI * (i + 1)) / slices;
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(rx * Math.cos(a1), ry * Math.sin(a1));
    s.lineTo(rx * Math.cos(a2), ry * Math.sin(a2));
    s.closePath();
    g.add(new THREE.Mesh(new THREE.ShapeGeometry(s), colors[i % colors.length]));
  }
  g.add(createArchRing({ innerRx: rx, innerRy: ry, thickness: 0.04, depth: 0.06, material: mats.woodFrame }));
  return g;
}

function createSemiCircularStainedWindow(width, archH, mats) {
  const g = new THREE.Group();
  const baseRowH = 0.32;
  const rx = width / 2 - 0.04;
  const upperRy = archH - baseRowH - 0.04;

  const cols = 6;
  const cellW = (width - 0.12) / cols;
  const rowColors = [mats.glassGreen, mats.glassBlue, mats.glassRed, mats.glassGreen, mats.glassBlue, mats.glassRed];
  for (let i = 0; i < cols; i++) {
    const cx = -((cols - 1) / 2) * cellW + i * cellW;
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(cellW - 0.04, baseRowH - 0.06), rowColors[i]);
    pane.position.set(cx, baseRowH / 2, 0);
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.035, baseRowH, 0.06), mats.woodFrame);
    mullion.position.set(cx - cellW / 2, baseRowH / 2, 0);
    g.add(pane, mullion);
  }
  const endMullion = new THREE.Mesh(new THREE.BoxGeometry(0.035, baseRowH, 0.06), mats.woodFrame);
  endMullion.position.set((cols / 2) * cellW, baseRowH / 2, 0);
  g.add(endMullion);

  const transomBar = new THREE.Mesh(new THREE.BoxGeometry(width - 0.06, 0.045, 0.07), mats.woodFrame);
  transomBar.position.set(0, baseRowH, 0);
  const sillBar = transomBar.clone();
  sillBar.position.y = 0.02;
  g.add(transomBar, sillBar);

  const slices = 8;
  const upperColors = [mats.glassAmber, mats.glassBlue, mats.glassRed, mats.glassGreen];
  for (let i = 0; i < slices; i++) {
    const a1 = (Math.PI * i) / slices;
    const a2 = (Math.PI * (i + 1)) / slices;
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(rx * Math.cos(a1), upperRy * Math.sin(a1));
    s.lineTo(rx * Math.cos(a2), upperRy * Math.sin(a2));
    s.closePath();

    const pane = new THREE.Mesh(new THREE.ShapeGeometry(s), upperColors[i % upperColors.length]);
    pane.position.set(0, baseRowH, 0);
    g.add(pane);

    const spokeLen = Math.hypot(rx * Math.cos(a1), upperRy * Math.sin(a1));
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(spokeLen, 0.03, 0.06), mats.woodFrame);
    spoke.position.set((rx * Math.cos(a1)) / 2, baseRowH + (upperRy * Math.sin(a1)) / 2, 0);
    spoke.rotation.z = Math.atan2(upperRy * Math.sin(a1), rx * Math.cos(a1));
    g.add(spoke);
  }

  const outerRim = createArchRing({ innerRx: rx, innerRy: archH - 0.05, thickness: 0.055, depth: 0.08, material: mats.woodFrame });
  outerRim.position.set(0, 0.04, 0);
  g.add(outerRim);
  return g;
}

function createStainedGlassDoor(width, springY, archH, mats) {
  const g = new THREE.Group();
  const transomColors = [mats.glassRed, mats.glassGreen, mats.glassAmber, mats.glassBlue];
  const slices = 6;
  for (let i = 0; i < slices; i++) {
    const a1 = (Math.PI * i) / slices;
    const a2 = (Math.PI * (i + 1)) / slices;
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo((width / 2 - 0.04) * Math.cos(a1), (archH - 0.04) * Math.sin(a1));
    s.lineTo((width / 2 - 0.04) * Math.cos(a2), (archH - 0.04) * Math.sin(a2));
    s.closePath();
    const pane = new THREE.Mesh(new THREE.ShapeGeometry(s), transomColors[i % transomColors.length]);
    pane.position.set(0, springY, 0);
    g.add(pane);
  }

  const frameArch = createArchRing({ innerRx: width / 2 - 0.04, innerRy: archH - 0.04, thickness: 0.05, depth: 0.08, material: mats.woodFrame });
  frameArch.position.set(0, springY, 0);
  g.add(frameArch);

  const leafW = width / 2 - 0.03;
  const leafH = springY;
  [-1, 1].forEach((side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * (width / 2 - 0.02), 0, 0);
    pivot.rotation.y = side === -1 ? -Math.PI * 0.46 : Math.PI * 0.46;

    const frame = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.04), mats.woodFrame);
    frame.position.set(-side * (leafW / 2), leafH / 2, 0);

    [mats.glassRed, mats.glassBlue, mats.glassGreen].forEach((mat, row) => {
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(leafW - 0.12, 0.36), mat);
      pane.position.set(-side * (leafW / 2), 0.32 + row * 0.46, 0.025);
      const paneBack = pane.clone();
      paneBack.position.z = -0.025;
      pivot.add(pane, paneBack);
    });

    pivot.add(frame);
    g.add(pivot);
  });

  return g;
}

function createBrickNiche({ width = 0.85, sillY = 0.65, springY = 1.35, archH = 0.38, depth = 0.25, accentColorMat = null, mats }) {
  const g = new THREE.Group();
  const rim = createArchRing({ innerRx: width / 2, innerRy: archH, thickness: 0.08, depth: 0.12, material: mats.brick });
  rim.position.set(0, springY, 0.03);
  g.add(rim);

  const back = new THREE.Mesh(new THREE.BoxGeometry(width, springY + archH - sillY, 0.08), mats.brick);
  back.position.set(0, sillY + (springY + archH - sillY) / 2, -depth);
  g.add(back);

  if (accentColorMat) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(width - 0.2, 0.14, 0.02), accentColorMat);
    band.position.set(0, sillY + 0.48, -depth + 0.05);
    g.add(band);
  }

  const sill = new THREE.Mesh(new THREE.BoxGeometry(width + 0.16, 0.08, depth + 0.08), mats.brick);
  sill.position.set(0, sillY, -depth / 2);
  g.add(sill);

  [-width / 2 - 0.04, width / 2 + 0.04].forEach((sx) => {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.08, springY - sillY, depth), mats.brick);
    jamb.position.set(sx, sillY + (springY - sillY) / 2, -depth / 2);
    g.add(jamb);
  });
  return g;
}

export function createSlotModule(slotConfig, slotWidth, wallHeight, mats) {
  const group = new THREE.Group();
  const cfg = typeof slotConfig === 'string' ? { type: slotConfig } : slotConfig;
  const { type } = cfg;

  if (type === 'open') return group;

  if (type === 'wall') {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(slotWidth, wallHeight, 0.25), mats.brick);
    wall.position.set(0, wallHeight / 2, -0.125);
    wall.receiveShadow = true;
    group.add(wall);
    return group;
  }

  if (type === 'courtyard-window-recess') {
    const recessDepth = cfg.depth ?? 1.60;
    const winW = cfg.windowWidth ?? 2.2;
    const sillY = cfg.sillHeight ?? 1.04;
    const winArchH = cfg.windowArchH ?? 0.84;

    const archW = slotWidth - 0.24;
    const springY = 1.22;
    const archH = 0.68;

    group.add(createArchedWall({
      width: slotWidth, height: wallHeight, holeW: archW, springY, holeArchH: archH, depth: 0.16, material: mats.brick
    }));
    const tileBorder = createArchRing({ innerRx: archW / 2, innerRy: archH, thickness: 0.05, depth: 0.18, material: mats.tealTile });
    tileBorder.position.set(0, springY, 0.01);
    const brickRim = createArchRing({ innerRx: archW / 2 + 0.05, innerRy: archH + 0.05, thickness: 0.10, depth: 0.2, material: mats.brick });
    brickRim.position.set(0, springY, 0.02);
    group.add(tileBorder, brickRim);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(slotWidth, recessDepth), mats.carpet);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0.005, -recessDepth / 2);
    group.add(floor);

    [-slotWidth / 2 + 0.08, slotWidth / 2 - 0.08].forEach((sx) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.16, wallHeight, recessDepth), mats.brick);
      side.position.set(sx, wallHeight / 2, -recessDepth / 2);
      side.receiveShadow = true;
      group.add(side);
    });

    const barrelGeo = new THREE.CylinderGeometry(archW / 2, archW / 2, recessDepth, 20, 1, true, 0, Math.PI);
    barrelGeo.rotateZ(Math.PI / 2);
    barrelGeo.rotateY(Math.PI / 2);
    const barrelMesh = new THREE.Mesh(barrelGeo, new THREE.MeshStandardMaterial({
      map: mats.brick.map, roughness: 0.85, side: THREE.DoubleSide
    }));
    barrelMesh.scale.y = 0.56;
    barrelMesh.position.set(0, springY, -recessDepth / 2);
    barrelMesh.userData.isRoof = true;
    group.add(barrelMesh);

    const sillWall = new THREE.Mesh(new THREE.BoxGeometry(slotWidth, sillY, 0.24), mats.brick);
    sillWall.position.set(0, sillY / 2, -recessDepth + 0.08);
    sillWall.receiveShadow = true;
    group.add(sillWall);

    const stainedWin = createSemiCircularStainedWindow(winW, winArchH, mats);
    stainedWin.position.set(0, sillY, -recessDepth + 0.02);
    group.add(stainedWin);

    return group;
  }

  if (type === 'wide-recess') {
    const recessDepth = cfg.depth ?? 1.15;
    const archW = slotWidth - 0.25;
    const springY = 1.22;
    const archH = 0.68;

    group.add(createArchedWall({
      width: slotWidth, height: wallHeight, holeW: archW, springY, holeArchH: archH, depth: 0.16, material: mats.brick
    }));

    const tileBorder = createArchRing({ innerRx: archW / 2, innerRy: archH, thickness: 0.05, depth: 0.18, material: mats.tealTile });
    tileBorder.position.set(0, springY, 0.01);
    const brickRim = createArchRing({ innerRx: archW / 2 + 0.05, innerRy: archH + 0.05, thickness: 0.10, depth: 0.2, material: mats.brick });
    brickRim.position.set(0, springY, 0.02);
    group.add(tileBorder, brickRim);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(slotWidth, recessDepth), mats.carpet);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0.005, -recessDepth / 2);
    group.add(floor);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(slotWidth, wallHeight, 0.14), mats.herringbone);
    backWall.position.set(0, wallHeight / 2, -recessDepth);
    backWall.receiveShadow = true;
    group.add(backWall);

    [-slotWidth / 2 + 0.07, slotWidth / 2 - 0.07].forEach((sx) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.14, wallHeight, recessDepth), mats.brick);
      side.position.set(sx, wallHeight / 2, -recessDepth / 2);
      group.add(side);
    });
    const topCap = new THREE.Mesh(new THREE.BoxGeometry(slotWidth, 0.16, recessDepth), mats.brick);
    topCap.position.set(0, wallHeight - 0.08, -recessDepth / 2);
    topCap.userData.isRoof = true;
    group.add(topCap);
    return group;
  }

  if (type === 'deep-niche') {
    const nicheW = 1.25;
    const nicheDepth = cfg.depth ?? 1.5;
    const springY = 1.48;
    const archH = 0.44;

    group.add(createArchedWall({
      width: slotWidth, height: wallHeight, holeW: nicheW, springY, holeArchH: archH, depth: 0.2, material: mats.brick
    }));

    const floor = new THREE.Mesh(new THREE.BoxGeometry(nicheW, 0.04, nicheDepth), mats.carpet);
    floor.position.set(0, 0.02, -nicheDepth / 2);
    group.add(floor);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(nicheW + 0.24, wallHeight, 0.14), mats.brick);
    backWall.position.set(0, wallHeight / 2, -nicheDepth);
    group.add(backWall);

    const panelFrame = new THREE.Mesh(new THREE.BoxGeometry(nicheW - 0.22, 1.5, 0.04), mats.blueTile);
    panelFrame.position.set(0, 1.05, -nicheDepth + 0.08);
    const panelInner = new THREE.Mesh(new THREE.BoxGeometry(nicheW - 0.34, 1.38, 0.05), mats.herringbone);
    panelInner.position.set(0, 1.05, -nicheDepth + 0.09);
    group.add(panelFrame, panelInner);

    [-nicheW / 2 - 0.06, nicheW / 2 + 0.06].forEach((sx) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.14, wallHeight, nicheDepth), mats.brick);
      side.position.set(sx, wallHeight / 2, -nicheDepth / 2);
      group.add(side);
    });

    const blueArch = createArchRing({ innerRx: nicheW / 2, innerRy: archH, thickness: 0.06, depth: 0.22, material: mats.blueTile });
    blueArch.position.set(0, springY, 0.02);
    group.add(blueArch);
    return group;
  }

  if (type === 'entrance-door') {
    const doorW = 1.35;
    const springY = 1.56;
    const archH = 0.38;
    group.add(createArchedWall({
      width: slotWidth, height: wallHeight, holeW: doorW, springY, holeArchH: archH, depth: 0.24, material: mats.brick
    }));
    group.add(createStainedGlassDoor(doorW, springY, archH, mats));

    [-doorW / 2 - 0.16, doorW / 2 + 0.16].forEach((cx) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, wallHeight - 0.1, 16), mats.plaster);
      col.position.set(cx, (wallHeight - 0.1) / 2, 0.16);
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.32), mats.plaster);
      base.position.set(cx, 0.08, 0.16);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.34), mats.plaster);
      cap.position.set(cx, wallHeight - 0.12, 0.16);
      group.add(col, base, cap);
    });
    return group;
  }

  if (type === 'doorway-steps') {
    const doorW = 1.4;
    const springY = 1.66;
    const archH = 0.38;
    group.add(createArchedWall({
      width: slotWidth, height: wallHeight, holeW: doorW, springY, holeArchH: archH, depth: 0.3, material: mats.brick
    }));
    for (let s = 0; s < 3; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.04, 0.12, 0.28), mats.brick);
      step.position.set(0, 0.06 + s * 0.12, 0.28 - s * 0.24);
      step.castShadow = true;
      step.receiveShadow = true;
      group.add(step);
    }
    return group;
  }

  if (type === 'archway') {
    const holeW = cfg.holeW ?? 1.4;
    const springY = cfg.springY ?? 1.28;
    const archH = cfg.archH ?? 0.36;
    group.add(createArchedWall({
      width: slotWidth, height: wallHeight, holeW, springY, holeArchH: archH, depth: 0.24, material: mats.brick
    }));
    return group;
  }

  return group;
}

export function createVaultBay(cfg, mats) {
  const {
    width = 3.8,
    depth = 3.6,
    pillarHeight = 2.08,
    archHeight = 0.66, // همراه با ضخامت رینگ 0.10 -> تاج نهایی 2.84m (زیر کف طبقه بالا 2.88m)
    elevation = 0,
    frontPillars = true,
    backPillars = false,
    slots = {}
  } = cfg;

  const bayGroup = new THREE.Group();
  const roofGroup = new THREE.Group();
  bayGroup.userData.roofGroup = roofGroup;

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), mats.carpet);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  bayGroup.add(floor);

  const pw = 0.72;
  const createPillar = (px, pz) => {
    const p = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(pw, pillarHeight, pw), mats.brick);
    shaft.position.y = pillarHeight / 2;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.06, 0.26, pw + 0.06), mats.plaster);
    plinth.position.y = 0.13;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.08, 0.12, pw + 0.08), mats.brick);
    cap.position.y = pillarHeight - 0.06;
    const sconce = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), mats.warmBulb);
    sconce.position.set(px < 0 ? pw / 2 + 0.03 : -pw / 2 - 0.03, pillarHeight - 0.18, 0);
    p.add(shaft, plinth, cap, sconce);
    p.position.set(px, 0, pz);
    return p;
  };

  if (frontPillars) bayGroup.add(createPillar(-width / 2, depth / 2), createPillar(width / 2, depth / 2));
  if (backPillars) bayGroup.add(createPillar(-width / 2, -depth / 2), createPillar(width / 2, -depth / 2));

  const segs = 24;
  const vaultGeo = new THREE.PlaneGeometry(width, depth, segs, segs);
  vaultGeo.rotateX(-Math.PI / 2);
  const pos = vaultGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const nx = Math.min(1, Math.abs(x) / (width / 2));
    const nz = Math.min(1, Math.abs(z) / (depth / 2));
    const hX = archHeight * Math.sqrt(Math.max(0, 1 - nx * nx));
    const hZ = archHeight * Math.sqrt(Math.max(0, 1 - nz * nz));
    pos.setY(i, pillarHeight + Math.max(hX, hZ));
  }
  vaultGeo.computeVertexNormals();
  roofGroup.add(new THREE.Mesh(vaultGeo, mats.plaster));

  [depth / 2, -depth / 2].forEach((zPos) => {
    const arch = createArchRing({ innerRx: width / 2, innerRy: archHeight, thickness: 0.10, depth: 0.24, material: mats.brick });
    arch.position.set(0, pillarHeight, zPos);
    roofGroup.add(arch);
  });

  const diagSpan = Math.hypot(width, depth);
  const diagAngle = Math.atan2(depth, width);
  [diagAngle, -diagAngle].forEach((rotY) => {
    const rib = createArchRing({
      innerRx: diagSpan / 2 - 0.04, innerRy: archHeight - 0.02, thickness: 0.09, depth: 0.15, material: mats.blueTile
    });
    rib.position.set(0, pillarHeight, 0);
    rib.rotation.y = rotY;
    roofGroup.add(rib);
  });

  const light = new THREE.PointLight(0xfff5e4, 2.0, 8.5, 1.5);
  light.position.set(0, pillarHeight + archHeight - 0.42, 0);
  roofGroup.add(light);

  roofGroup.traverse((o) => { o.userData.isRoof = true; });
  bayGroup.add(roofGroup);

  const slotMappings = [
    { key: 'left',  w: depth - pw, pos: [-width / 2, 0, 0], rotY: Math.PI / 2 },
    { key: 'right', w: depth - pw, pos: [width / 2, 0, 0],  rotY: -Math.PI / 2 },
    { key: 'back',  w: width - pw, pos: [0, 0, -depth / 2], rotY: 0 },
    { key: 'front', w: width - pw, pos: [0, 0, depth / 2],  rotY: Math.PI }
  ];
  slotMappings.forEach(({ key, w, pos: p, rotY }) => {
    if (slots[key]) {
      const mod = createSlotModule(slots[key], w, pillarHeight, mats);
      mod.position.set(...p);
      mod.rotation.y = rotY;
      bayGroup.add(mod);
    }
  });

  bayGroup.position.y = elevation;
  return bayGroup;
}

// =========================================================
// بال جدید (۱ تا ۸) - تراز دقیق دیوارها زیر طاق + بدون هیچ حفره یا چاله
// =========================================================
export function createBackWingModule(cfg, mats) {
  const {
    upperElev = 0.36,
    lowerElev = 0.0,
    courtyardElev = 0.96,
    ceilingCapY = 2.86
  } = cfg;

  const group = new THREE.Group();
  const roofGroup = new THREE.Group();
  group.userData.roofGroup = roofGroup;

  // -------------------------------------------------------
  // ۱. اتاق ۲ (x: 0..3.8، z: -1.75..+1.75، تراز +0.36)
  // -------------------------------------------------------
  const r2W = 3.8, r2D = 3.5, r2H = 1.72;
  const r2Group = new THREE.Group();
  r2Group.position.set(r2W / 2, upperElev, 0);

  const r2Floor = new THREE.Mesh(new THREE.PlaneGeometry(r2W, r2D), mats.carpet);
  r2Floor.rotation.x = -Math.PI / 2;
  r2Floor.receiveShadow = true;
  r2Group.add(r2Floor);

  // دیوار بیرونی (+Z) تا خط شروع طاق (r2H = 1.72 -> تراز 2.08) + پرکردن پشت قوس تا ceilingCapY
  const r2OuterWall = new THREE.Mesh(new THREE.BoxGeometry(r2W, r2H, 0.24), mats.brick);
  r2OuterWall.position.set(0, r2H / 2, r2D / 2);
  r2Group.add(r2OuterWall);
  [-0.95, 0.85].forEach((nx) => {
    const niche = createBrickNiche({ width: 0.78, sillY: 0.62, springY: 1.22, archH: 0.34, depth: 0.2, accentColorMat: mats.blueTile, mats });
    niche.rotation.y = Math.PI;
    niche.position.set(nx, 0, r2D / 2 - 0.12);
    r2Group.add(niche);
  });

  // دیوار سمت حیاط (-Z): تا زیر کف طبقه بالا (2.86) بدون شکاف، همراه پنجره رنگی
  const r2YardWall = createArchedWall({
    width: r2W, height: ceilingCapY, holeW: 0.9, holeBottom: upperElev + 1.48, springY: upperElev + 1.48, holeArchH: 0.40, depth: 0.24, material: mats.brick
  });
  r2YardWall.position.set(0, -upperElev, -r2D / 2);
  r2Group.add(r2YardWall);
  const r2YardWin = createSmallStainedArchWindow(0.88, 0.39, mats);
  r2YardWin.position.set(0, 1.48, -r2D / 2);
  r2Group.add(r2YardWin);

  // دیوار شرقی اتاق ۲ (هم‌محور با تونل ۳ در z=0)
  const tunnelZ = 0;
  const tW = 1.15;
  const r2EastWall = createArchedWall({
    width: r2D,
    height: ceilingCapY - upperElev,
    holeW: tW,
    holeBottom: 0,
    springY: 1.32,
    holeArchH: 0.42,
    depth: 0.24,
    material: mats.brick,
    extraHoles: [
      { centerX: 0, holeW: 0.9, holeBottom: 1.86, springY: 1.86, holeArchH: 0.38 }
    ]
  });
  r2EastWall.rotation.y = -Math.PI / 2;
  r2EastWall.position.set(r2W / 2, 0, 0);
  r2Group.add(r2EastWall);

  const r2EastWin = createSmallStainedArchWindow(0.88, 0.37, mats);
  r2EastWin.rotation.y = -Math.PI / 2;
  r2EastWin.position.set(r2W / 2, 1.86, tunnelZ);
  r2Group.add(r2EastWin);

  const r2VaultGeo = new THREE.CylinderGeometry(r2D / 2, r2D / 2, r2W, 20, 1, true, 0, Math.PI);
  r2VaultGeo.rotateZ(Math.PI / 2);
  const r2Vault = new THREE.Mesh(r2VaultGeo, mats.plaster);
  r2Vault.scale.y = 0.42; // 0.36 + 1.72 + 1.75*0.42 = 2.815m
  r2Vault.position.set(r2W / 2, upperElev + r2H, 0);
  roofGroup.add(r2Vault);

  const r2Light = new THREE.PointLight(0xfff5e4, 1.8, 7, 1.5);
  r2Light.position.set(r2W / 2, upperElev + r2H + 0.35, 0);
  roofGroup.add(r2Light);
  group.add(r2Group);

  // -------------------------------------------------------
  // ۲. تونل ۳ (x: 3.8..6.7) + پر کردن یکپارچه طرفین تونل
  // -------------------------------------------------------
  const tStart = r2W;
  const tLen = 2.9;
  const tEnd = tStart + tLen;
  const tCenter = tStart + tLen / 2;

  for (let s = 0; s < 3; s++) {
    const stepH = upperElev - s * (upperElev / 3);
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.32, Math.max(0.06, stepH), tW), mats.carpet);
    step.position.set(tStart + 0.16 + s * 0.3, Math.max(0.03, stepH / 2), tunnelZ);
    group.add(step);
  }
  const tFlatFloor = new THREE.Mesh(new THREE.PlaneGeometry(tLen - 0.9, tW), mats.carpet);
  tFlatFloor.rotation.x = -Math.PI / 2;
  tFlatFloor.position.set(tStart + 0.9 + (tLen - 0.9) / 2, lowerElev + 0.005, tunnelZ);
  group.add(tFlatFloor);

  const sidePocketDepth = (r2D - tW) / 2;
  [-1, 1].forEach((side) => {
    const block = new THREE.Mesh(new THREE.BoxGeometry(tLen, ceilingCapY, sidePocketDepth), mats.brick);
    block.position.set(tCenter, ceilingCapY / 2, side * (tW / 2 + sidePocketDepth / 2));
    block.castShadow = true;
    block.receiveShadow = true;
    group.add(block);

    const blueLine = new THREE.Mesh(new THREE.BoxGeometry(tLen, 0.07, 0.04), mats.blueTile);
    blueLine.position.set(tCenter, 1.5, side * (tW / 2 - 0.01));
    group.add(blueLine);
  });

  const tVaultGeo = new THREE.CylinderGeometry(tW / 2, tW / 2, tLen, 16, 1, true, 0, Math.PI);
  tVaultGeo.rotateZ(Math.PI / 2);
  tVaultGeo.rotateY(Math.PI / 2);
  const tRoof = new THREE.Mesh(tVaultGeo, mats.plaster);
  tRoof.position.set(tCenter, 1.55, tunnelZ);
  roofGroup.add(tRoof);

  // -------------------------------------------------------
  // ۳. سالن ۴ و ۵ (x: 6.7..14.6، z: -1.75..+1.75، تراز 0.0)
  // -------------------------------------------------------
  const hStart = tEnd;
  const hLen = 7.9;
  const hEnd = hStart + hLen;
  const hCenter = hStart + hLen / 2;
  const hW = 3.5;
  const hWallH = 2.15; // ارتفاع دیواره تا خط شروع طاق ضربی (سقف تا 2.85m)

  const hallFloor = new THREE.Mesh(new THREE.PlaneGeometry(hLen, hW), mats.carpet);
  hallFloor.rotation.x = -Math.PI / 2;
  hallFloor.position.set(hCenter, lowerElev, 0);
  hallFloor.receiveShadow = true;
  group.add(hallFloor);

  const westMainWall = createArchedWall({
    width: hW, height: ceilingCapY, holeW: tW, holeBottom: 0, springY: 1.45, holeArchH: 0.45, depth: 0.24, material: mats.brick
  });
  westMainWall.rotation.y = Math.PI / 2;
  westMainWall.position.set(hStart, lowerElev, 0);
  group.add(westMainWall);

  // ارتفاع ستون متناسب با قوس سقف در z=1.05 (تا سقف را سوراخ نکند!)
  const centralPillar = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.66, 0.85), mats.brick);
  centralPillar.position.set(hStart + 0.45, 2.66 / 2, 1.05);
  centralPillar.castShadow = true;
  group.add(centralPillar);

  const northWall = new THREE.Mesh(new THREE.BoxGeometry(hLen, hWallH, 0.24), mats.brick);
  northWall.position.set(hCenter, hWallH / 2, hW / 2);
  group.add(northWall);

  const midPillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, hWallH, 0.55), mats.brick);
  midPillar.position.set(hStart + 3.4, hWallH / 2, hW / 2 - 0.2);
  group.add(midPillar);

  // دیواره سمت حیاط (-Z = -1.75) هم‌تراز سقف 2.15m، جز در بخش درگاه خروج به حیاط
  const leftCornerWall = new THREE.Mesh(new THREE.BoxGeometry(1.4, hWallH, 0.24), mats.brick);
  leftCornerWall.position.set(hStart + 0.7, hWallH / 2, -hW / 2);
  group.add(leftCornerWall);

  // درگاه خروج به حیاط + ۵ پله توپر دقیقاً چسبیده به آستانه حیاط
  const doorSecX = hStart + 1.4;
  const doorSecW = 1.6;
  const exitWall = createArchedWall({
    width: doorSecW,
    height: ceilingCapY,
    holeW: 1.25,
    holeBottom: courtyardElev,
    springY: 2.38,
    holeArchH: 0.40,
    depth: 0.24,
    material: mats.brick
  });
  exitWall.position.set(doorSecX + doorSecW / 2, lowerElev, -hW / 2);
  group.add(exitWall);

  // آستانه هم‌تراز حیاط زیر درگاه (برای حذف کامل هرگونه شکاف زیر در)
  const threshold = new THREE.Mesh(new THREE.BoxGeometry(doorSecW, courtyardElev, 0.36), mats.brick);
  threshold.position.set(doorSecX + doorSecW / 2, courtyardElev / 2, -hW / 2 + 0.06);
  group.add(threshold);

  const exitSteps = 5;
  const exitStepRise = courtyardElev / exitSteps;
  const exitStepRun = 0.26;
  for (let s = 0; s < exitSteps; s++) {
    const h = exitStepRise * (s + 1);
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.32, h, exitStepRun + 0.02), mats.brick);
    step.position.set(doorSecX + doorSecW / 2, h / 2, -hW / 2 + 0.24 + (exitSteps - 1 - s) * exitStepRun);
    step.castShadow = true;
    step.receiveShadow = true;
    group.add(step);
  }

  const nichesWallStart = doorSecX + doorSecW;
  const nichesWallLen = hEnd - nichesWallStart;
  const nichesWall = new THREE.Mesh(new THREE.BoxGeometry(nichesWallLen, hWallH, 0.24), mats.brick);
  nichesWall.position.set(nichesWallStart + nichesWallLen / 2, hWallH / 2, -hW / 2);
  group.add(nichesWall);

  for (let n = 0; n < 3; n++) {
    const niche = createBrickNiche({
      width: 0.92, sillY: 0.62, springY: 1.32, archH: 0.38, depth: 0.24, accentColorMat: mats.tealTile, mats
    });
    niche.position.set(nichesWallStart + 1.05 + n * 1.35, lowerElev, -hW / 2 + 0.12);
    group.add(niche);
  }

  const hallVaultGeo = new THREE.CylinderGeometry(hW / 2, hW / 2, hLen, 24, 1, true, 0, Math.PI);
  hallVaultGeo.rotateZ(Math.PI / 2);
  const hallVault = new THREE.Mesh(hallVaultGeo, new THREE.MeshStandardMaterial({
    map: mats.brick.map, roughness: 0.85, side: THREE.DoubleSide
  }));
  hallVault.scale.y = 0.40; // 2.15 + 1.75*0.40 = 2.85m
  hallVault.position.set(hCenter, lowerElev + hWallH, 0);
  roofGroup.add(hallVault);

  const hLight1 = new THREE.PointLight(0xfff5e4, 2.0, 9, 1.5);
  hLight1.position.set(hStart + 2.0, lowerElev + hWallH + 0.35, 0);
  const hLight2 = new THREE.PointLight(0xfff5e4, 2.2, 9, 1.5);
  hLight2.position.set(hStart + 5.8, lowerElev + hWallH + 0.35, 0);
  roofGroup.add(hLight1, hLight2);

  // دیواره انتهایی (+X = hEnd) تا تراز طاق
  const corrZ = 1.05;
  const corrW = 1.05;
  const eastSouthPiece = createArchedWall({
    width: 2.3, height: ceilingCapY, holeW: 0.85, holeBottom: 1.8, springY: 1.8, holeArchH: 0.38, depth: 0.24, material: mats.brick
  });
  eastSouthPiece.rotation.y = -Math.PI / 2;
  eastSouthPiece.position.set(hEnd, lowerElev, -0.6);
  const eastDoorTop = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.72, corrW + 0.2), mats.brick);
  eastDoorTop.position.set(hEnd, 1.9 + 0.36, corrZ);
  group.add(eastSouthPiece, eastDoorTop);

  const endWin = createSmallStainedArchWindow(0.84, 0.37, mats);
  endWin.rotation.y = -Math.PI / 2;
  endWin.position.set(hEnd, lowerElev + 1.8, -0.6);
  const endLowArch = createArchRing({ innerRx: 0.42, innerRy: 0.36, thickness: 0.08, depth: 0.12, material: mats.brick });
  endLowArch.rotation.y = -Math.PI / 2;
  endLowArch.position.set(hEnd - 0.14, lowerElev + 0.72, -0.6);
  group.add(endWin, endLowArch);

  // -------------------------------------------------------
  // ۴. راهرو ۶ و آشپزخانه ۷ (پرکردن کامل اطراف راهرو تا سقف یکدست 2.86m)
  // -------------------------------------------------------
  const cLen = 1.7;
  const cEnd = hEnd + cLen;
  const kLen = 2.9;
  const kW = 3.5;
  const kElev = lowerElev + 0.16;

  const corrFloor = new THREE.Mesh(new THREE.PlaneGeometry(cLen, corrW), mats.carpet);
  corrFloor.rotation.x = -Math.PI / 2;
  corrFloor.position.set(hEnd + cLen / 2, lowerElev + 0.005, corrZ);
  group.add(corrFloor);

  const corrSouthFill = new THREE.Mesh(new THREE.BoxGeometry(cLen, ceilingCapY, 2.275), mats.brick);
  corrSouthFill.position.set(hEnd + cLen / 2, ceilingCapY / 2, -hW / 2 + 2.275 / 2);
  const corrNorthFill = new THREE.Mesh(new THREE.BoxGeometry(cLen, ceilingCapY, 0.25), mats.brick);
  corrNorthFill.position.set(hEnd + cLen / 2, ceilingCapY / 2, hW / 2 - 0.125);
  group.add(corrSouthFill, corrNorthFill);

  const cRoof = new THREE.Mesh(new THREE.BoxGeometry(cLen, 0.7, corrW + 0.4), mats.brick);
  cRoof.position.set(hEnd + cLen / 2, ceilingCapY - 0.35, corrZ);
  roofGroup.add(cRoof);

  const kStep = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, corrW), mats.carpet);
  kStep.position.set(cEnd - 0.12, 0.08, corrZ);
  group.add(kStep);

  const kCenterX = cEnd + kLen / 2;
  const kFloor = new THREE.Mesh(new THREE.PlaneGeometry(kLen, kW), mats.carpet);
  kFloor.rotation.x = -Math.PI / 2;
  kFloor.position.set(kCenterX, kElev, 0);
  group.add(kFloor);

  const kWallH = 1.98;
  const kEastW = new THREE.Mesh(new THREE.BoxGeometry(0.24, kWallH, kW), mats.brick);
  kEastW.position.set(cEnd + kLen, kElev + kWallH / 2, 0);
  const kNorthW = new THREE.Mesh(new THREE.BoxGeometry(kLen, kWallH, 0.24), mats.brick);
  kNorthW.position.set(kCenterX, kElev + kWallH / 2, kW / 2);
  const kSouthW = new THREE.Mesh(new THREE.BoxGeometry(kLen, kWallH + kElev, 0.24), mats.brick);
  kSouthW.position.set(kCenterX, (kWallH + kElev) / 2, -kW / 2);
  const kWestSouthW = new THREE.Mesh(new THREE.BoxGeometry(0.24, kWallH, 2.275), mats.brick);
  kWestSouthW.position.set(cEnd, kElev + kWallH / 2, -hW / 2 + 2.275 / 2);
  group.add(kEastW, kNorthW, kSouthW, kWestSouthW);

  const kVaultGeo = new THREE.CylinderGeometry(kW / 2, kW / 2, kLen, 18, 1, true, 0, Math.PI);
  kVaultGeo.rotateZ(Math.PI / 2);
  const kVault = new THREE.Mesh(kVaultGeo, mats.plaster);
  kVault.scale.y = 0.40; // 0.16 + 1.98 + 1.75*0.40 = 2.84m
  kVault.position.set(kCenterX, kElev + kWallH, 0);
  roofGroup.add(kVault);

  const kLight = new THREE.PointLight(0xffffff, 1.7, 6, 1.5);
  kLight.position.set(kCenterX, kElev + 2.1, 0);
  roofGroup.add(kLight);

  roofGroup.traverse((o) => { o.userData.isRoof = true; });
  group.add(roofGroup);
  return group;
}

// =========================================================
// پوسته یکپارچه + کف طبقه بالا (y = 3.18m) + پرکردن تمام حفره‌های بین ستون‌ها و حیاط
// =========================================================
export function createShellModule(cfg, mats) {
  const {
    upperFloorY = 3.18,
    slabThick = 0.30, // از y = 2.88 تا 3.18 (کف طبقه بالا کاملاً روی سقف زیرزمین می‌نشیند)
    upperStoryH = 2.55
  } = cfg;

  const group = new THREE.Group();
  const roofGroup = new THREE.Group();
  group.userData.roofGroup = roofGroup;

  // ۱. کف طبقه بالای بال اصلی (x: -3.5..+3.5، z: -5.4..+8.9)
  const mainDeck = new THREE.Mesh(new THREE.BoxGeometry(7.0, slabThick, 14.3), mats.paver);
  mainDeck.position.set(0.0, upperFloorY - slabThick / 2, 1.75);
  mainDeck.receiveShadow = true;
  roofGroup.add(mainDeck);

  // ۲. کف طبقه بالای بال جدید (x: +3.5..+21.1، z: +5.4..+8.9)
  const wingDeck = new THREE.Mesh(new THREE.BoxGeometry(17.6, slabThick, 3.5), mats.paver);
  wingDeck.position.set(12.3, upperFloorY - slabThick / 2, 7.15);
  wingDeck.receiveShadow = true;
  roofGroup.add(wingDeck);

  // ۳. دیواره‌های طبقه دوم (تا نمای طبقه بالا در هوا معلق نباشد؛ با مخفی کردن سقف این‌ها هم باز می‌شوند)
  const uWallY = upperFloorY + upperStoryH / 2;
  const uWestW = new THREE.Mesh(new THREE.BoxGeometry(0.24, upperStoryH, 14.3), mats.brick);
  uWestW.position.set(-3.45, uWallY, 1.75);
  const uSouthW = new THREE.Mesh(new THREE.BoxGeometry(7.0, upperStoryH, 0.24), mats.brick);
  uSouthW.position.set(0.0, uWallY, -5.3);
  const uNorthMainW = new THREE.Mesh(new THREE.BoxGeometry(24.6, upperStoryH, 0.24), mats.brick);
  uNorthMainW.position.set(8.8, uWallY, 8.85);
  const uWingSouthW = new THREE.Mesh(new THREE.BoxGeometry(17.6, upperStoryH, 0.24), mats.brick);
  uWingSouthW.position.set(12.3, uWallY, 5.4);
  const uWingEastW = new THREE.Mesh(new THREE.BoxGeometry(0.24, upperStoryH, 3.5), mats.brick);
  uWingEastW.position.set(21.0, uWallY, 7.15);
  roofGroup.add(uWestW, uSouthW, uNorthMainW, uWingSouthW, uWingEastW);

  // ۴. پر کردن تمام چاله‌ها و فضای خالی بین ستون‌ها و دیوارهای بیرونی زیرزمین (y = 0..2.88m)
  const fillH = upperFloorY - slabThick; // 2.88m

  // سمت چپ (-X): پرکردن کامل پشت تورفتگی‌ها تا خط -3.5m
  const westOuterWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, fillH, 14.3), mats.brick);
  westOuterWall.position.set(-3.45, fillH / 2, 1.75);
  const backRoomWestFill = new THREE.Mesh(new THREE.BoxGeometry(1.55, fillH, 3.5), mats.brick);
  backRoomWestFill.position.set(-2.65, fillH / 2, 7.15);
  const bay2NicheFill = new THREE.Mesh(new THREE.BoxGeometry(0.42, fillH, 3.6), mats.brick);
  bay2NicheFill.position.set(-3.24, fillH / 2, 0.0);
  const bay3NicheFill = new THREE.Mesh(new THREE.BoxGeometry(0.42, fillH, 3.6), mats.brick);
  bay3NicheFill.position.set(-3.24, fillH / 2, 3.6);
  group.add(westOuterWall, backRoomWestFill, bay2NicheFill, bay3NicheFill);

  // سمت راست (+X): پرکردن فواصل بین ستون‌ها در x = 1.9..3.5 تا هیچ چاله‌ای کنار پنجره‌ها و تونل ورودی نماند!
  [
    [-4.88, 1.04], // کنار تونل ورودی bay-1 سمت -Z
    [-2.32, 1.04], // کنار تونل ورودی bay-1 سمت +Z
    [-1.80, 0.72], // پشت ستون بین bay-1 و bay-2
    [ 1.80, 0.72], // پشت ستون بین bay-2 و bay-3
    [ 5.22, 0.36]  // گوشه اتصال bay-3 به اتاق ۲
  ].forEach(([cz, dz]) => {
    const pillarBackFill = new THREE.Mesh(new THREE.BoxGeometry(1.6, fillH, dz), mats.brick);
    pillarBackFill.position.set(2.7, fillH / 2, cz);
    group.add(pillarBackFill);
  });

  // ۵. دیوارهای پیرامونی بسته برای حیاط (جلو و سمت راست، بدون ایجاد چاله پشت نمای سمت راست)
  const yardWallH = 2.1;
  const yardBaseY = 0.96;
  const southYardWall = new THREE.Mesh(new THREE.BoxGeometry(17.6, yardWallH, 0.28), mats.brick);
  southYardWall.position.set(12.3, yardBaseY + yardWallH / 2, -9.0);
  const eastYardWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, yardWallH, 14.4), mats.brick);
  eastYardWall.position.set(21.0, yardBaseY + yardWallH / 2, -1.8);
  // پرکردن بخش انتهای راست نمای حیاط (z = -9.0..-5.4) که اتاقی ندارد
  const southRightMass = new THREE.Mesh(new THREE.BoxGeometry(7.0, upperFloorY + upperStoryH, 3.6), mats.brick);
  southRightMass.position.set(0.0, (upperFloorY + upperStoryH) / 2, -7.2);
  group.add(southYardWall, eastYardWall, southRightMass);

  roofGroup.traverse((o) => { o.userData.isRoof = true; });
  group.add(roofGroup);
  return group;
}

// =========================================================
// سازنده حیاط (تراز balconyY = 3.18m و ایوان و نرده‌های دقیق)
// =========================================================
export function createCourtyardModule(cfg, mats) {
  const {
    courtyardElevation = 0.96,
    tunnelStartOffset = -1.6,
    bay2WindowLocalZ = 3.6,
    bay3WindowLocalZ = 7.2,
    yardWidth = 17.5,
    yardDepth = 14.4
  } = cfg;

  const group = new THREE.Group();
  const roofGroup = new THREE.Group();
  group.userData.roofGroup = roofGroup;

  const facadeX = 0;
  const balconyY = 3.18;
  const tunnelW = 1.45;
  const tunnelArchH = 0.52;
  const tunnelSpringY = 1.82;

  const portalX = 1.75;
  const tunnelLen = portalX - tunnelStartOffset;
  const tunnelCenterX = (portalX + tunnelStartOffset) / 2;

  const landingLen = 1.5;
  const landingFloor = new THREE.Mesh(new THREE.BoxGeometry(landingLen, 0.08, tunnelW + 0.2), mats.paver);
  landingFloor.position.set(tunnelStartOffset + landingLen / 2, -0.04, 0);
  landingFloor.receiveShadow = true;
  group.add(landingFloor);

  const numSteps = 6;
  const stepStartX = tunnelStartOffset + landingLen;
  const stepRun = (portalX - stepStartX) / numSteps;
  const stepRise = courtyardElevation / numSteps;
  for (let i = 0; i < numSteps; i++) {
    const h = stepRise * (i + 1);
    const step = new THREE.Mesh(new THREE.BoxGeometry(stepRun + 0.02, h, tunnelW), mats.brick);
    step.position.set(stepStartX + stepRun * (i + 0.5), h / 2, 0);
    step.castShadow = true;
    step.receiveShadow = true;
    group.add(step);
  }

  [-tunnelW / 2 - 0.14, tunnelW / 2 + 0.14].forEach((zPos) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(tunnelLen, balconyY, 0.28), mats.brick);
    wall.position.set(tunnelCenterX, balconyY / 2, zPos);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
  });

  const vaultGeo = new THREE.CylinderGeometry(tunnelW / 2, tunnelW / 2, tunnelLen, 20, 1, true, 0, Math.PI);
  vaultGeo.rotateZ(Math.PI / 2);
  vaultGeo.rotateY(Math.PI / 2);
  const tunnelRoof = new THREE.Mesh(vaultGeo, mats.plaster);
  tunnelRoof.position.set(tunnelCenterX, tunnelSpringY, 0);
  roofGroup.add(tunnelRoof);

  const tunnelLight = new THREE.PointLight(0xffe5b8, 1.5, 5.5, 1.5);
  tunnelLight.position.set(tunnelCenterX, 2.0, 0);
  roofGroup.add(tunnelLight);

  const portalWall = createArchedWall({
    width: 2.3, height: balconyY, holeW: tunnelW, springY: tunnelSpringY, holeArchH: tunnelArchH, depth: 0.35, material: mats.herringbone
  });
  portalWall.rotation.y = Math.PI / 2;
  portalWall.position.set(portalX, 0, 0);
  group.add(portalWall);

  // کف بالکن جلویی روی تونل ورودی (هم‌تراز 3.18m)
  const centerDeck = new THREE.Mesh(new THREE.BoxGeometry(portalX - facadeX + 0.2, 0.30, 2.3), mats.paver);
  centerDeck.position.set((portalX + facadeX) / 2, balconyY - 0.15, 0);
  roofGroup.add(centerDeck);

  for (let i = -1; i <= 1; i++) {
    const miniArch = createArchRing({ innerRx: 0.22, innerRy: 0.26, thickness: 0.08, depth: 0.18, material: mats.brick });
    miniArch.rotation.y = Math.PI / 2;
    miniArch.position.set(portalX - 0.05, balconyY + 0.04, i * 0.65);
    group.add(miniArch);
  }

  // پله‌های دوقلوی حیاط
  const stairCount = 12;
  const stairRun = 0.33;
  const stairRise = (balconyY - courtyardElevation) / stairCount;
  const stairInnerX = 0.72;
  const stairWidth = 1.1;

  [-1, 1].forEach((side) => {
    const zStart = side * 1.15;
    for (let s = 0; s < stairCount; s++) {
      const stepTop = (balconyY - courtyardElevation) - s * stairRise;
      const stepZ = zStart + side * (s * stairRun + stairRun / 2);
      const thickness = s >= 8 ? stepTop : 0.24;
      const posY = s >= 8 ? courtyardElevation + stepTop / 2 : courtyardElevation + stepTop - thickness / 2;

      const step = new THREE.Mesh(new THREE.BoxGeometry(stairWidth, thickness, stairRun + 0.02), mats.brick);
      step.position.set(stairInnerX + stairWidth / 2, posY, stepZ);
      step.castShadow = true;
      step.receiveShadow = true;
      group.add(step);

      if (s % 2 === 1 && s < stairCount - 1) {
        const mini = createArchRing({ innerRx: 0.15, innerRy: 0.22, thickness: 0.065, depth: 0.15, material: mats.brick });
        mini.rotation.y = Math.PI / 2;
        mini.position.set(stairInnerX + stairWidth - 0.06, courtyardElevation + stepTop + 0.05, stepZ);
        group.add(mini);
      }
    }

    const underBridgeWall = createArchedWall({
      width: 2.6, height: balconyY - courtyardElevation - 0.3, holeW: 1.5, holeBottom: 0, springY: 0.65, holeArchH: 0.55, depth: 0.22, material: mats.brick
    });
    underBridgeWall.rotation.y = Math.PI / 2;
    underBridgeWall.position.set(stairInnerX + stairWidth - 0.12, courtyardElevation, zStart + side * 1.35);
    group.add(underBridgeWall);

    const endZ = zStart + side * (stairCount * stairRun + 0.22);
    [stairInnerX + 0.2, stairInnerX + stairWidth - 0.2].forEach((px) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.92, 0.38), mats.brick);
      post.position.set(px, courtyardElevation + 0.46, endZ);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.42), mats.turquoise);
      cap.position.set(px, courtyardElevation + 0.96, endZ);
      group.add(post, cap);
    });
  });

  // کف توپر حیاط
  const yardFloor = new THREE.Mesh(new THREE.BoxGeometry(yardWidth, courtyardElevation, yardDepth), mats.paver);
  yardFloor.position.set(facadeX + yardWidth / 2, courtyardElevation / 2, 1.8);
  yardFloor.receiveShadow = true;
  group.add(yardFloor);

  // حوض فیروزه‌ای
  const pool = new THREE.Group();
  pool.position.set(6.4, courtyardElevation, 1.5);
  const pw = 2.6, pd = 3.8, ph = 0.56;

  const poolOuter = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, pd), mats.poolSideTile);
  poolOuter.position.y = ph / 2;
  poolOuter.castShadow = true;
  poolOuter.receiveShadow = true;
  pool.add(poolOuter);

  const rimThick = 0.22;
  const rimN = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.08, 0.1, rimThick), mats.turquoise);
  rimN.position.set(0, ph + 0.03, -pd / 2 + rimThick / 2);
  const rimS = rimN.clone(); rimS.position.z = pd / 2 - rimThick / 2;
  const rimW = new THREE.Mesh(new THREE.BoxGeometry(rimThick, 0.1, pd + 0.08), mats.turquoise);
  rimW.position.set(-pw / 2 + rimThick / 2, ph + 0.03, 0);
  const rimE = rimW.clone(); rimE.position.x = pw / 2 - rimThick / 2;
  pool.add(rimN, rimS, rimW, rimE);

  const water = new THREE.Mesh(new THREE.PlaneGeometry(pw - rimThick * 1.8, pd - rimThick * 1.8), mats.water);
  water.rotation.x = -Math.PI / 2;
  water.position.y = ph + 0.01;
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.07, 0.25, 12), mats.darkMetal);
  spout.position.y = ph + 0.08;
  pool.add(water, spout);
  group.add(pool);

  // نمای طبقه همکف حیاط (دقیقاً منطبق بر دهانه‌های واقعی)
  const groundWallH = balconyY - courtyardElevation;
  const bay2Wall = createArchedWall({
    width: 3.6, height: groundWallH, holeW: 2.0, holeBottom: 0.08, springY: 0.08, holeArchH: 0.88, depth: 0.24, material: mats.brick
  });
  bay2Wall.rotation.y = Math.PI / 2;
  bay2Wall.position.set(facadeX, courtyardElevation, bay2WindowLocalZ);
  group.add(bay2Wall);

  const bay3Wall = createArchedWall({
    width: 3.6, height: groundWallH, holeW: 2.35, holeBottom: 0.08, springY: 0.08, holeArchH: 0.92, depth: 0.24, material: mats.brick
  });
  bay3Wall.rotation.y = Math.PI / 2;
  bay3Wall.position.set(facadeX, courtyardElevation, bay3WindowLocalZ);
  group.add(bay3Wall);

  [-1.25, 1.25].forEach((zOff) => {
    const flank = new THREE.Mesh(new THREE.BoxGeometry(0.24, groundWallH, 1.1), mats.brick);
    flank.position.set(facadeX, courtyardElevation + groundWallH / 2, zOff);
    group.add(flank);
  });

  // نرده کاشی فیروزه‌ای لبه جلویی ایوان بالا (روی سر در و پله‌ها)
  [-1.55, 1.55].forEach((zPos) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 1.1), mats.turquoise);
    rail.position.set(portalX - 0.12, balconyY + 0.36, zPos);
    roofGroup.add(rail);
  });

  // نمای پنجره‌های طبقه بالا دقیقاً روی طول واقعی ساختمان (بدون بیرون‌زدگی!)
  const upperWallH = 2.55;
  [-1.3, 0, 1.3, 3.6, 7.2].forEach((zPos) => {
    const segW = Math.abs(zPos) <= 1.5 ? 1.3 : 3.6;
    const upperWin = createArchedWall({
      width: segW, height: upperWallH, holeW: 0.95, holeBottom: 0.15, springY: 1.75, holeArchH: 0.46, depth: 0.24, material: mats.brick
    });
    upperWin.rotation.y = Math.PI / 2;
    upperWin.position.set(facadeX, balconyY, zPos);
    roofGroup.add(upperWin);

    const frame = createArchRing({ innerRx: 0.46, innerRy: 0.44, thickness: 0.05, depth: 0.08, material: mats.woodFrame });
    frame.rotation.y = Math.PI / 2;
    frame.position.set(facadeX + 0.04, balconyY + 1.75, zPos);
    roofGroup.add(frame);
  });

  // دو ستون سفید جلوی ایوان طبقه بالا + سقف ایوان
  [-0.75, 0.75].forEach((zPos) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, upperWallH, 16), mats.plaster);
    col.position.set(portalX - 0.25, balconyY + upperWallH / 2, zPos);
    roofGroup.add(col);
  });
  const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(portalX - facadeX + 0.2, 0.2, 2.3), mats.brick);
  porchRoof.position.set((portalX + facadeX) / 2, balconyY + upperWallH - 0.1, 0);
  roofGroup.add(porchRoof);

  const yardLight = new THREE.DirectionalLight(0xfff6e5, 1.15);
  yardLight.position.set(12, 15, 6);
  yardLight.castShadow = true;
  group.add(yardLight);

  roofGroup.traverse((o) => { o.userData.isRoof = true; });
  group.add(roofGroup);
  return group;
}
