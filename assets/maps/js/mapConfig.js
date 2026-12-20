export const MAP_SECTIONS = [
  {
    id: 'bay-1',
    type: 'vault-bay',
    position: [0, 0, -3.6],
    rotationY: 0,
    width: 3.8,
    depth: 3.6,
    pillarHeight: 2.08,
    archHeight: 0.66, // تاج نهایی 2.84m (کاملاً زیر کف طبقه بالا 2.88m)
    frontPillars: false,
    backPillars: true,
    slots: {
      left:  { type: 'deep-niche', depth: 1.5 },
      right: { type: 'entrance-door' },
      back:  'wall',
      front: 'open'
    }
  },
  {
    id: 'bay-2',
    type: 'vault-bay',
    position: [0, 0, 0],
    rotationY: 0,
    width: 3.8,
    depth: 3.6,
    pillarHeight: 2.08,
    archHeight: 0.66,
    frontPillars: false,
    backPillars: true,
    slots: {
      left:  { type: 'wide-recess', depth: 1.15 },
      right: { type: 'courtyard-window-recess', depth: 1.60, windowWidth: 2.0, windowArchH: 0.84 },
      back:  'open',
      front: 'open'
    }
  },
  {
    id: 'bay-3',
    type: 'vault-bay',
    position: [0, 0, 3.6],
    rotationY: 0,
    width: 3.8,
    depth: 3.6,
    pillarHeight: 2.08,
    archHeight: 0.66,
    frontPillars: true,
    backPillars: true,
    slots: {
      left:  { type: 'wide-recess', depth: 1.15 },
      right: { type: 'courtyard-window-recess', depth: 1.60, windowWidth: 2.35, windowArchH: 0.86 },
      back:  'open',
      front: 'doorway-steps'
    }
  },
  {
    id: 'back-room',
    type: 'vault-bay',
    position: [0, 0, 7.15],
    rotationY: 0,
    width: 3.8,
    depth: 3.5,
    pillarHeight: 1.68, // 0.36 + 1.68 + 0.68 + 0.10 = 2.82m
    archHeight: 0.68,
    elevation: 0.36,
    frontPillars: true,
    backPillars: false,
    slots: {
      back:  'open',
      front: 'wall',
      left:  'wall',
      right: { type: 'archway', holeW: 1.35, springY: 1.28, archH: 0.36 }
    }
  },
  {
    id: 'back-wing',
    type: 'back-wing',
    position: [1.9, 0, 7.15],
    rotationY: 0,
    upperElev: 0.36,
    lowerElev: 0.0,
    courtyardElev: 0.96,
    ceilingCapY: 2.86
  },
  {
    id: 'courtyard',
    type: 'courtyard',
    position: [3.5, 0, -3.6],
    rotationY: 0,
    courtyardElevation: 0.96,
    tunnelStartOffset: -1.6,
    bay2WindowLocalZ: 3.6,
    bay3WindowLocalZ: 7.2
  },
  {
    id: 'building-shell',
    type: 'shell',
    position: [0, 0, 0],
    upperFloorY: 3.18,
    slabThick: 0.30,
    upperStoryH: 2.55
  }
];

export const CAMERA_VIEWS = [
  { label: 'نمای کلی کل مجموعه (از بالا)',     pos: [18, 19, 3.0],     target: [7.5, 0.5, 2.5] },
  { label: 'حیاط، حوض و دو پنجره',             pos: [14.5, 3.2, 2.0],  target: [3.5, 1.8, 1.2] },
  { label: 'کف طبقه بالا (روی زیرزمین)',       pos: [9.0, 5.2, -2.5],  target: [0.0, 3.3, 2.0] },
  { label: 'سالن اصلی (ورودی تا پله انتها)',    pos: [-1.3, 1.50, -2.2], target: [2.5, 1.35, 3.5] },
  { label: '۱ و ۲: درگاه اتاق بالایی و اتاق ۲', pos: [-0.8, 1.75, 7.15], target: [5.0, 1.45, 7.15] },
  { label: '۳ و ۴: تونل پله و سالن پایینی',    pos: [5.2, 1.75, 7.15], target: [11.5, 1.2, 7.15] },
  { label: '۵ و ۸: راهرو طاق‌ضربی و پله حیاط', pos: [12.5, 2.1, 8.3],  target: [10.4, 1.2, 5.4] },
  { label: '۶ و ۷: راهرو باریک و گوشه انتها',  pos: [15.5, 1.65, 8.2], target: [20.5, 1.5, 7.8] }
];
