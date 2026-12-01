import * as THREE from 'three';
import { PcbMaterialSet } from './materials';
import { MOUNTING_HOLES, PCB_DIM, SectionKey } from './pcbSpecs';

export interface TraceSpec {
  points: ReadonlyArray<[number, number]>;
  width: number;
  layer: 'top' | 'bottom';
  bareCopper?: boolean;
  sections: ReadonlyArray<SectionKey>;
  pulse?: boolean;
  pulseColor?: 'copper' | 'emerald';
}

export const TOP_TRACES: ReadonlyArray<TraceSpec> = [
  // Edge connector bus -> U3 (SOIC-14 Logic) & U1 (MCU About)
  { points: [[-1.6, 5.2], [-1.6, 3.8], [-0.9, 3.1], [-0.9, 2.65]], width: 0.055, layer: 'top', bareCopper: true, sections: ['logic', 'about'], pulse: true, pulseColor: 'emerald' },
  { points: [[-1.3, 5.2], [-1.3, 3.65], [-0.7, 3.05], [-0.7, 2.65]], width: 0.055, layer: 'top', bareCopper: true, sections: ['logic'] },
  { points: [[-1.0, 5.2], [-1.0, 3.5], [-0.5, 3.0], [-0.5, 2.65]], width: 0.055, layer: 'top', bareCopper: true, sections: ['logic'] },
  { points: [[-0.4, 5.2], [-0.4, 3.45], [-0.1, 3.15], [-0.1, 2.65]], width: 0.055, layer: 'top', bareCopper: true, sections: ['logic'] },
  { points: [[0.2, 5.2], [0.2, 3.3], [0.5, 3.0], [0.5, 1.0], [0.4, 0.5]], width: 0.06, layer: 'top', bareCopper: true, sections: ['about'], pulse: true, pulseColor: 'copper' },
  { points: [[0.5, 5.2], [0.5, 3.45], [0.85, 3.1], [0.85, 0.9], [0.6, 0.5]], width: 0.06, layer: 'top', bareCopper: true, sections: ['about'] },
  { points: [[0.8, 5.2], [0.8, 3.6], [1.15, 3.25], [1.15, 0.7], [0.8, 0.5]], width: 0.06, layer: 'top', bareCopper: true, sections: ['about'] },
  { points: [[1.1, 5.2], [1.1, 3.75], [1.45, 3.4], [1.45, 0.55], [1.0, 0.45]], width: 0.06, layer: 'top', bareCopper: true, sections: ['about'] },

  // U3 (SOIC-14 Logic) -> U1 (MCU) & R1 shunt
  { points: [[-0.5, 1.95], [-0.5, 1.2], [0.1, 0.6], [0.1, 0.45]], width: 0.05, layer: 'top', sections: ['logic', 'about'] },
  { points: [[-0.1, 1.95], [-0.1, 1.15], [0.3, 0.75], [0.3, 0.45]], width: 0.05, layer: 'top', sections: ['logic', 'about'] },
  { points: [[-0.95, 2.25], [-1.45, 2.25], [-1.65, 2.1]], width: 0.06, layer: 'top', bareCopper: true, sections: ['logic', 'projects'] },

  // Power & Research path: J2 -> D1 -> Q1/Q2 -> L1 -> C9 -> L2 -> C10
  { points: [[-6.5, 2.45], [-6.5, 1.85], [-5.3, 1.85], [-5.1, 1.75]], width: 0.14, layer: 'top', bareCopper: true, sections: ['projects'], pulse: true, pulseColor: 'copper' },
  { points: [[-4.9, 1.75], [-4.2, 1.75], [-3.8, 1.45]], width: 0.14, layer: 'top', bareCopper: true, sections: ['projects', 'research'] },
  { points: [[-3.3, 1.8], [-3.3, 2.55]], width: 0.14, layer: 'top', bareCopper: true, sections: ['projects', 'research'] },
  { points: [[-3.8, 1.45], [-4.5, 1.45], [-5.0, 0.95], [-5.0, 0.3]], width: 0.15, layer: 'top', bareCopper: true, sections: ['projects'] },
  { points: [[-5.9, 0.2], [-6.4, 0.2], [-6.8, -0.2], [-6.8, -0.7]], width: 0.14, layer: 'top', bareCopper: true, sections: ['projects'] },
  { points: [[-5.7, -0.35], [-5.7, -1.9]], width: 0.14, layer: 'top', bareCopper: true, sections: ['projects', 'research'], pulse: true, pulseColor: 'copper' },
  { points: [[-5.1, -2.5], [-4.5, -2.5], [-4.1, -2.9], [-4.1, -3.2]], width: 0.12, layer: 'top', bareCopper: true, sections: ['research', 'certs'] },

  // U2 (BGA Skills) <-> U1 (MCU About) high-speed parallel bus
  { points: [[-2.25, -1.55], [-1.45, -1.55], [-0.95, -1.05], [-0.5, -1.05]], width: 0.045, layer: 'top', bareCopper: true, sections: ['skills', 'about'], pulse: true, pulseColor: 'emerald' },
  { points: [[-2.25, -1.35], [-1.35, -1.35], [-0.9, -0.9], [-0.5, -0.9]], width: 0.045, layer: 'top', bareCopper: true, sections: ['skills', 'about'] },
  { points: [[-2.25, -1.15], [-1.25, -1.15], [-0.85, -0.75], [-0.5, -0.75]], width: 0.045, layer: 'top', bareCopper: true, sections: ['skills', 'about'] },
  { points: [[-2.25, -0.95], [-1.15, -0.95], [-0.8, -0.6], [-0.5, -0.6]], width: 0.045, layer: 'top', bareCopper: true, sections: ['skills', 'about'] },
  { points: [[-2.25, -0.75], [-1.05, -0.75], [-0.75, -0.45], [-0.5, -0.45]], width: 0.045, layer: 'top', bareCopper: true, sections: ['skills', 'about'] },

  // U1 (MCU) <-> Y1 (25MHz Crystal)
  { points: [[1.3, -0.52], [1.95, -0.52]], width: 0.045, layer: 'top', bareCopper: true, sections: ['about', 'logic'], pulse: true, pulseColor: 'emerald' },
  { points: [[1.3, -0.28], [1.95, -0.28]], width: 0.045, layer: 'top', bareCopper: true, sections: ['about', 'logic'] },

  // U1 (MCU) <-> U5 (W25Q128 SPI Flash Certs)
  { points: [[1.25, 0.55], [1.75, 0.95], [2.15, 0.95], [2.15, 1.2]], width: 0.045, layer: 'top', bareCopper: true, sections: ['about', 'certs'], pulse: true, pulseColor: 'emerald' },
  { points: [[1.05, 0.65], [1.65, 1.15], [2.35, 1.15], [2.35, 1.2]], width: 0.045, layer: 'top', bareCopper: true, sections: ['about', 'certs'] },
  { points: [[0.9, 0.75], [1.55, 1.35], [2.55, 1.35], [2.55, 1.2]], width: 0.045, layer: 'top', sections: ['certs'] },

  // U1 (MCU) <-> U4 (RF QFN-24 Clubs) SPI bus
  { points: [[1.05, -1.3], [1.05, -2.1], [1.5, -2.55], [4.25, -2.55]], width: 0.045, layer: 'top', sections: ['clubs', 'about'], pulse: true, pulseColor: 'emerald' },
  { points: [[1.25, -1.3], [1.25, -1.95], [1.65, -2.35], [4.25, -2.35]], width: 0.045, layer: 'top', sections: ['clubs'] },
  { points: [[0.85, -1.3], [0.85, -2.25], [1.35, -2.75], [4.25, -2.75]], width: 0.045, layer: 'top', sections: ['clubs'] },

  // U4 (RF) -> 3D Meandered PCB Copper Antenna
  {
    points: [
      [4.95, -2.4],
      [5.55, -2.4],
      [5.55, -3.55],
      [5.85, -3.55],
      [5.85, -2.65],
      [6.15, -2.65],
      [6.15, -3.55],
      [6.45, -3.55],
      [6.45, -2.65],
      [6.75, -2.65],
      [6.75, -3.55],
    ],
    width: 0.075,
    layer: 'top',
    bareCopper: true,
    sections: ['clubs'],
    pulse: true,
    pulseColor: 'copper',
  },

  // U1 (MCU) <-> J3 (USB-C Contact) differential pair
  { points: [[1.35, 0.25], [3.6, 0.25], [4.0, 0.65], [6.65, 0.65]], width: 0.042, layer: 'top', bareCopper: true, sections: ['contact', 'about'], pulse: true, pulseColor: 'emerald' },
  { points: [[1.35, 0.37], [3.55, 0.37], [3.95, 0.77], [6.65, 0.77]], width: 0.042, layer: 'top', bareCopper: true, sections: ['contact', 'about'] },

  // U1 (MCU) <-> J1 (2x5 SWD Header Contact)
  { points: [[1.35, 0.05], [2.8, 0.05], [4.1, 1.35], [4.1, 2.55]], width: 0.05, layer: 'top', sections: ['contact'] },
  { points: [[1.35, -0.08], [2.95, -0.08], [4.35, 1.32], [4.35, 2.55]], width: 0.05, layer: 'top', sections: ['contact'] },
  { points: [[1.15, 0.55], [2.4, 1.8], [4.6, 1.8], [4.6, 2.55]], width: 0.05, layer: 'top', sections: ['contact'] },
  { points: [[0.95, 0.55], [2.2, 1.95], [4.85, 1.95], [4.85, 2.55]], width: 0.05, layer: 'top', sections: ['contact'] },

  // R1 to Q1/Q2 Kelvin feedback
  { points: [[-2.05, 2.1], [-2.55, 2.1], [-2.9, 1.75]], width: 0.05, layer: 'top', bareCopper: true, sections: ['projects', 'research'] },
  { points: [[-2.05, 2.3], [-2.55, 2.3], [-2.9, 2.65]], width: 0.05, layer: 'top', bareCopper: true, sections: ['projects'] },
];

const BOTTOM_TRACES: ReadonlyArray<TraceSpec> = [
  { points: [[-1.6, 5.2], [-1.6, 3.1], [-3.1, 1.6], [-3.1, -0.4]], width: 0.07, layer: 'bottom', bareCopper: true, sections: ['skills'] },
  { points: [[-1.1, 5.2], [-1.1, 2.9], [-2.7, 1.3], [-2.7, -0.4]], width: 0.07, layer: 'bottom', bareCopper: true, sections: ['skills'] },
  { points: [[0.4, 5.2], [0.4, 2.4], [2.0, 0.8], [6.4, 0.8]], width: 0.07, layer: 'bottom', bareCopper: true, sections: ['contact'] },
  { points: [[1.2, 5.2], [1.2, 3.0], [4.6, 3.0], [4.6, 2.6]], width: 0.07, layer: 'bottom', bareCopper: true, sections: ['contact'] },
  { points: [[-6.5, 2.8], [-6.5, -0.9], [-4.1, -3.3], [0.4, -3.3], [0.4, -0.9]], width: 0.14, layer: 'bottom', bareCopper: true, sections: ['projects', 'about'] },
  { points: [[-5.7, -2.5], [-3.1, -2.5], [-1.2, -0.6], [4.6, -2.4]], width: 0.10, layer: 'bottom', bareCopper: true, sections: ['research', 'clubs'] },
];

const VIA_POSITIONS: ReadonlyArray<[number, number]> = [
  [-6.8, -0.9], [-6.5, 2.8], [-5.7, -2.5], [-4.1, -3.3], [-5.2, 1.1],
  [-3.8, 1.9], [-3.8, 2.4], [-2.5, 1.5], [-2.2, 2.5], [-1.8, 3.5],
  [-1.2, 3.9], [-0.6, 3.9], [0.0, 3.9], [0.6, 3.9], [1.2, 3.9],
  [-2.6, -2.2], [-2.0, -2.2], [-1.4, -2.2], [-0.8, -2.2], [-0.2, -2.2],
  [0.4, -2.2], [1.0, -2.2], [1.6, -2.2], [2.2, -2.2], [2.8, -2.2],
  [-2.2, -0.2], [-1.6, -0.2], [-1.0, 0.2], [-0.8, 1.2], [0.2, 1.4],
  [1.6, 0.9], [2.2, 0.9], [2.8, 0.9], [3.4, 0.9], [4.0, 0.9],
  [4.8, 0.9], [5.4, 0.9], [6.0, 0.9], [6.2, 1.6], [5.4, 2.0],
  [3.6, 2.1], [3.6, 3.3], [5.6, 3.3], [6.4, -0.8], [5.8, -1.6],
  [4.0, -1.5], [3.2, -1.5], [2.6, -0.9], [2.6, 0.1], [-4.8, -1.2],
  [-4.8, -0.4], [-6.2, 1.4], [-6.2, -1.8], [-3.1, -3.8], [2.0, -3.8],
];

export interface TraceBuildResult {
  boardGroup: THREE.Group;
  sectionTraceMats: Map<SectionKey, THREE.MeshStandardMaterial[]>;
  pulseCurves: Array<{
    curve: THREE.CatmullRomCurve3;
    color: 'copper' | 'emerald';
    speed: number;
    phase: number;
  }>;
}

function createRoundedBoardShape(
  width: number,
  depth: number,
  radius: number,
  includeEdgeTab: boolean,
  includeHoles: boolean,
): THREE.Shape {
  const hw = width / 2;
  const hd = depth / 2;
  const r = radius;
  const tabW = PCB_DIM.edgeTabWidth / 2;
  const tabD = PCB_DIM.edgeTabDepth;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);

  if (includeEdgeTab) {
    shape.lineTo(-tabW - 0.15, -hd);
    shape.lineTo(-tabW, -hd - 0.15);
    shape.lineTo(-tabW, -hd - tabD);
    shape.lineTo(tabW, -hd - tabD);
    shape.lineTo(tabW, -hd - 0.15);
    shape.lineTo(tabW + 0.15, -hd);
  }

  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  if (includeHoles) {
    MOUNTING_HOLES.forEach(([hx, hz]) => {
      const hole = new THREE.Path();
      hole.absarc(hx, -hz, PCB_DIM.mountingHoleRadius, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    });
  }

  return shape;
}

export function createExtrudedTraceGeometry(
  points: ReadonlyArray<[number, number]>,
  width: number,
  thickness: number,
): THREE.BufferGeometry {
  const n = points.length;
  const hw = width * 0.5;
  const leftPts: Array<[number, number]> = [];
  const rightPts: Array<[number, number]> = [];

  for (let i = 0; i < n; i++) {
    const [x, z] = points[i];
    let nx = 0;
    let nz = 0;

    if (i === 0) {
      const dx = points[1][0] - x;
      const dz = points[1][1] - z;
      const len = Math.hypot(dx, dz) || 1;
      nx = dz / len;
      nz = -dx / len;
    } else if (i === n - 1) {
      const dx = x - points[i - 1][0];
      const dz = z - points[i - 1][1];
      const len = Math.hypot(dx, dz) || 1;
      nx = dz / len;
      nz = -dx / len;
    } else {
      const dx1 = x - points[i - 1][0];
      const dz1 = z - points[i - 1][1];
      const len1 = Math.hypot(dx1, dz1) || 1;
      const n1x = dz1 / len1;
      const n1z = -dx1 / len1;

      const dx2 = points[i + 1][0] - x;
      const dz2 = points[i + 1][1] - z;
      const len2 = Math.hypot(dx2, dz2) || 1;
      const n2x = dz2 / len2;
      const n2z = -dx2 / len2;

      const mx = n1x + n2x;
      const mz = n1z + n2z;
      const mLen = Math.hypot(mx, mz) || 1;
      const miterX = mx / mLen;
      const miterZ = mz / mLen;
      const dot = Math.max(0.45, miterX * n1x + miterZ * n1z);
      const scale = 1 / dot;
      nx = miterX * scale;
      nz = miterZ * scale;
    }

    leftPts.push([x + nx * hw, z + nz * hw]);
    rightPts.push([x - nx * hw, z - nz * hw]);
  }

  const positions: number[] = [];
  const pushTri = (
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number],
  ) => {
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
  };

  for (let i = 0; i < n - 1; i++) {
    const l0t: [number, number, number] = [leftPts[i][0], thickness, leftPts[i][1]];
    const r0t: [number, number, number] = [rightPts[i][0], thickness, rightPts[i][1]];
    const l1t: [number, number, number] = [leftPts[i + 1][0], thickness, leftPts[i + 1][1]];
    const r1t: [number, number, number] = [rightPts[i + 1][0], thickness, rightPts[i + 1][1]];

    const l0b: [number, number, number] = [leftPts[i][0], 0, leftPts[i][1]];
    const r0b: [number, number, number] = [rightPts[i][0], 0, rightPts[i][1]];
    const l1b: [number, number, number] = [leftPts[i + 1][0], 0, leftPts[i + 1][1]];
    const r1b: [number, number, number] = [rightPts[i + 1][0], 0, rightPts[i + 1][1]];

    pushTri(l0t, r1t, l1t);
    pushTri(l0t, r0t, r1t);
    pushTri(l0b, l1b, r1b);
    pushTri(l0b, r1b, r0b);
    pushTri(l0t, l1t, l1b);
    pushTri(l0t, l1b, l0b);
    pushTri(r0t, r0b, r1b);
    pushTri(r0t, r1b, r1t);
  }

  const slt: [number, number, number] = [leftPts[0][0], thickness, leftPts[0][1]];
  const srt: [number, number, number] = [rightPts[0][0], thickness, rightPts[0][1]];
  const slb: [number, number, number] = [leftPts[0][0], 0, leftPts[0][1]];
  const srb: [number, number, number] = [rightPts[0][0], 0, rightPts[0][1]];
  pushTri(slt, slb, srb);
  pushTri(slt, srb, srt);

  const last = n - 1;
  const elt: [number, number, number] = [leftPts[last][0], thickness, leftPts[last][1]];
  const ert: [number, number, number] = [rightPts[last][0], thickness, rightPts[last][1]];
  const elb: [number, number, number] = [leftPts[last][0], 0, leftPts[last][1]];
  const erb: [number, number, number] = [rightPts[last][0], 0, rightPts[last][1]];
  pushTri(elt, ert, erb);
  pushTri(elt, erb, elb);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

function createSilkscreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const toX = (worldX: number) =>
    ((worldX + PCB_DIM.width / 2) / PCB_DIM.width) * canvas.width;
  const toY = (worldZ: number) =>
    ((worldZ + PCB_DIM.depth / 2) / PCB_DIM.depth) * canvas.height;

  ctx.strokeStyle = 'rgba(235, 242, 232, 0.85)';
  ctx.fillStyle = 'rgba(235, 242, 232, 0.90)';
  ctx.lineWidth = 2.5;

  ctx.strokeRect(
    toX(-7.75),
    toY(-4.75),
    toX(7.75) - toX(-7.75),
    toY(4.75) - toY(-4.75),
  );

  const label = (txt: string, wx: number, wz: number, size = 22) => {
    ctx.font = `700 ${size}px "Share Tech Mono", monospace`;
    ctx.fillText(txt, toX(wx), toY(wz));
  };

  const outline = (cx: number, cz: number, w: number, d: number) => {
    const x0 = toX(cx - w / 2);
    const y0 = toY(cz - d / 2);
    const pw = toX(cx + w / 2) - x0;
    const ph = toY(cz + d / 2) - y0;
    ctx.strokeRect(x0, y0, pw, ph);
  };

  const pin1Dot = (wx: number, wz: number) => {
    ctx.beginPath();
    ctx.arc(toX(wx), toY(wz), 5, 0, Math.PI * 2);
    ctx.fill();
  };

  outline(0.4, -0.4, 2.0, 2.0);
  pin1Dot(-0.68, -1.48);
  label('U1  STM32H743  [ABOUT]', -0.5, -1.62, 20);

  outline(-3.1, -1.2, 1.55, 1.55);
  pin1Dot(-3.95, -2.05);
  label('U2  XC7A35T  [SKILLS]', -3.9, -2.18, 19);

  outline(-0.3, 2.3, 1.2, 0.85);
  pin1Dot(-1.0, 1.85);
  label('U3  74HC00  [LOGIC]', -0.95, 1.72, 18);

  outline(4.6, -2.4, 0.85, 0.85);
  pin1Dot(4.1, -2.9);
  label('U4  nRF52840  [CLUBS]', 4.1, -3.05, 18);
  label('ANT1 2.4GHz', 5.55, -3.85, 17);

  outline(2.45, 1.35, 0.9, 0.7);
  pin1Dot(1.92, 0.98);
  label('U5  W25Q128  [CERTS]', 1.82, 0.88, 17);

  label('J1  SWD/JTAG', 3.95, 3.45, 19);
  label('J2  +24V IN', -7.25, 3.72, 19);
  label('J3  USB-C [CONTACT]', 5.75, 1.52, 18);
  label('L1  10uH [PROJECTS]', -6.25, 1.15, 18);
  label('L2  CHOKE [RESEARCH]', -6.45, -3.45, 18);
  label('Q1', -3.55, 0.92, 19);
  label('Q2', -3.55, 2.32, 19);
  label('C9 +', -7.35, -1.55, 19);
  label('C10 +', -4.55, -3.95, 19);
  label('Y1 25MHz', 1.85, -0.95, 17);
  label('R1 0R05', -2.25, 1.75, 17);
  label('D1', -5.4, 1.38, 17);

  ctx.font = '700 28px "Orbitron", monospace';
  ctx.fillText('AADITYA GELANI // ECE-MB REV 2.1', toX(0.9), toY(-4.22));
  ctx.font = '600 18px "Share Tech Mono", monospace';
  ctx.fillStyle = 'rgba(235, 242, 232, 0.72)';
  ctx.fillText('FR4 1.6MM • 4-LAYER ENIG • 160x100MM', toX(0.9), toY(-3.82));
  ctx.fillText('PCIe / EXPANSION EDGE BUS', toX(-1.8), toY(4.65));

  for (let mm = -70; mm <= 70; mm += 10) {
    const rx = toX(mm / 10);
    const tickH = mm % 20 === 0 ? 16 : 9;
    ctx.beginPath();
    ctx.moveTo(rx, toY(-4.75));
    ctx.lineTo(rx, toY(-4.75) + tickH);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export function buildPcbSubstrateAndLayers(
  mats: PcbMaterialSet,
  maxAnisotropy: number,
): TraceBuildResult {
  const boardGroup = new THREE.Group();
  boardGroup.name = 'PCB_SUBSTRATE_AND_LAYERS';

  // 1. Thick FR4 Substrate (1.6 mm total including bevels)
  const fr4Shape = createRoundedBoardShape(
    PCB_DIM.width,
    PCB_DIM.depth,
    PCB_DIM.cornerRadius,
    true,
    true,
  );
  const bevel = 0.012;
  const coreDepth = PCB_DIM.thickness - bevel * 2;
  const fr4Geo = new THREE.ExtrudeGeometry(fr4Shape, {
    depth: coreDepth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 16,
  });
  fr4Geo.rotateX(-Math.PI / 2);
  fr4Geo.translate(0, -coreDepth / 2, 0);

  const fr4Mesh = new THREE.Mesh(fr4Geo, mats.fr4);
  fr4Mesh.castShadow = true;
  fr4Mesh.receiveShadow = true;
  boardGroup.add(fr4Mesh);

  // 2. Top & Bottom Matte Green Solder Mask
  const maskShape = createRoundedBoardShape(
    PCB_DIM.width - 0.04,
    PCB_DIM.depth - 0.04,
    PCB_DIM.cornerRadius - 0.02,
    false,
    true,
  );
  const maskGeo = new THREE.ExtrudeGeometry(maskShape, {
    depth: PCB_DIM.maskThickness,
    bevelEnabled: false,
    curveSegments: 16,
  });
  maskGeo.rotateX(-Math.PI / 2);

  const topMask = new THREE.Mesh(maskGeo, mats.solderMask);
  topMask.position.y = PCB_DIM.boardTopY;
  topMask.receiveShadow = true;
  boardGroup.add(topMask);

  const botMask = new THREE.Mesh(maskGeo, mats.solderMask);
  botMask.position.y = PCB_DIM.boardBotY - PCB_DIM.maskThickness;
  botMask.receiveShadow = true;
  boardGroup.add(botMask);

  // 3. Exposed Edge Connector Gold Fingers
  const fingerGeo = new THREE.BoxGeometry(0.16, 0.012, 0.62);
  const fingerCount = PCB_DIM.edgeFingerCount;
  const fingerInst = new THREE.InstancedMesh(
    fingerGeo,
    mats.gold,
    fingerCount * 2,
  );
  fingerInst.castShadow = true;
  fingerInst.receiveShadow = true;
  const dummy = new THREE.Object3D();
  let fIdx = 0;
  for (let i = 0; i < fingerCount; i++) {
    const fx = -2.0 + i * (4.0 / (fingerCount - 1));
    dummy.position.set(fx, PCB_DIM.boardTopY + 0.006, PCB_DIM.depth / 2 + 0.36);
    dummy.updateMatrix();
    fingerInst.setMatrixAt(fIdx++, dummy.matrix);
    dummy.position.set(fx, PCB_DIM.boardBotY - 0.006, PCB_DIM.depth / 2 + 0.36);
    dummy.updateMatrix();
    fingerInst.setMatrixAt(fIdx++, dummy.matrix);
  }
  fingerInst.instanceMatrix.needsUpdate = true;
  boardGroup.add(fingerInst);

  // 4. Mounting Hole Plated Copper Annular Rings & Through-Barrels
  const barrelGeo = new THREE.CylinderGeometry(
    PCB_DIM.mountingHoleRadius + 0.015,
    PCB_DIM.mountingHoleRadius + 0.015,
    PCB_DIM.thickness + 0.018,
    24,
    1,
    true,
  );
  const holeBarrelInst = new THREE.InstancedMesh(
    barrelGeo,
    mats.copper,
    MOUNTING_HOLES.length,
  );

  const annularShape = new THREE.Shape();
  annularShape.absarc(0, 0, PCB_DIM.mountingRingOuter, 0, Math.PI * 2, false);
  const innerHole = new THREE.Path();
  innerHole.absarc(0, 0, PCB_DIM.mountingHoleRadius, 0, Math.PI * 2, true);
  annularShape.holes.push(innerHole);

  const annularGeo = new THREE.ExtrudeGeometry(annularShape, {
    depth: 0.01,
    bevelEnabled: false,
    curveSegments: 24,
  });
  annularGeo.rotateX(-Math.PI / 2);

  const openRingInst = new THREE.InstancedMesh(
    annularGeo,
    mats.gold,
    MOUNTING_HOLES.length * 2,
  );
  openRingInst.receiveShadow = true;

  let rIdx = 0;
  MOUNTING_HOLES.forEach(([hx, hz], idx) => {
    dummy.position.set(hx, PCB_DIM.maskTopY, hz);
    dummy.updateMatrix();
    openRingInst.setMatrixAt(rIdx++, dummy.matrix);

    dummy.position.set(hx, PCB_DIM.maskBotY - 0.01, hz);
    dummy.updateMatrix();
    openRingInst.setMatrixAt(rIdx++, dummy.matrix);

    dummy.position.set(hx, 0, hz);
    dummy.updateMatrix();
    holeBarrelInst.setMatrixAt(idx, dummy.matrix);
  });
  openRingInst.instanceMatrix.needsUpdate = true;
  holeBarrelInst.instanceMatrix.needsUpdate = true;
  boardGroup.add(openRingInst, holeBarrelInst);

  // 5. Bottom Copper Ground Pour
  const gndPourGeo = new THREE.BoxGeometry(5.6, 0.006, 2.2);
  const gndPour = new THREE.Mesh(gndPourGeo, mats.copper);
  gndPour.position.set(-1.5, PCB_DIM.maskBotY - 0.003, -0.5);
  boardGroup.add(gndPour);

  // 6. Individual 3D Copper Traces grouped by SectionKey for interactive net highlighting
  const sectionTraceMats = new Map<SectionKey, THREE.MeshStandardMaterial[]>();
  const registerTraceMat = (sec: SectionKey, mat: THREE.MeshStandardMaterial) => {
    const arr = sectionTraceMats.get(sec);
    if (arr) arr.push(mat);
    else sectionTraceMats.set(sec, [mat]);
  };

  const pulseCurves: TraceBuildResult['pulseCurves'] = [];
  let pulseSeed = 0;

  const addTraces = (list: ReadonlyArray<TraceSpec>, yOffset: number) => {
    list.forEach((trace) => {
      const geo = createExtrudedTraceGeometry(
        trace.points,
        trace.width,
        PCB_DIM.copperThickness,
      );
      const baseMat = trace.bareCopper ? mats.copper : mats.solderMaskTrace;
      const mat = baseMat.clone();
      mat.userData.baseEmissive = mat.emissive.clone();
      mat.userData.baseIntensity = mat.emissiveIntensity;
      trace.sections.forEach((sec) => registerTraceMat(sec, mat));

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = yOffset;
      mesh.receiveShadow = true;
      boardGroup.add(mesh);

      if (trace.pulse) {
        const curvePts = trace.points.map(
          ([px, pz]) =>
            new THREE.Vector3(
              px,
              PCB_DIM.maskTopY + PCB_DIM.copperThickness + 0.006,
              pz,
            ),
        );
        pulseCurves.push({
          curve: new THREE.CatmullRomCurve3(curvePts, false, 'catmullrom', 0.08),
          color: trace.pulseColor ?? 'emerald',
          speed: 0.18 + (pulseSeed % 3) * 0.045,
          phase: (pulseSeed * 0.17) % 1,
        });
        pulseSeed++;
      }
    });
  };

  addTraces(TOP_TRACES, PCB_DIM.maskTopY);
  addTraces(BOTTOM_TRACES, PCB_DIM.maskBotY - PCB_DIM.copperThickness);

  // 7. Drilled Vias Connecting Top & Bottom Layers (InstancedMesh)
  const viaPadGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.012, 14);
  const viaBarrelGeo = new THREE.CylinderGeometry(
    0.048,
    0.048,
    PCB_DIM.thickness + 0.024,
    12,
  );
  const viaBoreGeo = new THREE.CylinderGeometry(
    0.032,
    0.032,
    PCB_DIM.thickness + 0.028,
    10,
  );

  const viaPadInst = new THREE.InstancedMesh(
    viaPadGeo,
    mats.gold,
    VIA_POSITIONS.length * 2,
  );
  const viaBarrelInst = new THREE.InstancedMesh(
    viaBarrelGeo,
    mats.copper,
    VIA_POSITIONS.length,
  );
  const viaBoreInst = new THREE.InstancedMesh(
    viaBoreGeo,
    mats.viaBore,
    VIA_POSITIONS.length,
  );

  let vpIdx = 0;
  VIA_POSITIONS.forEach(([vx, vz], idx) => {
    dummy.position.set(vx, PCB_DIM.maskTopY + 0.003, vz);
    dummy.updateMatrix();
    viaPadInst.setMatrixAt(vpIdx++, dummy.matrix);

    dummy.position.set(vx, PCB_DIM.maskBotY - 0.003, vz);
    dummy.updateMatrix();
    viaPadInst.setMatrixAt(vpIdx++, dummy.matrix);

    dummy.position.set(vx, 0, vz);
    dummy.updateMatrix();
    viaBarrelInst.setMatrixAt(idx, dummy.matrix);
    viaBoreInst.setMatrixAt(idx, dummy.matrix);
  });
  viaPadInst.instanceMatrix.needsUpdate = true;
  viaBarrelInst.instanceMatrix.needsUpdate = true;
  viaBoreInst.instanceMatrix.needsUpdate = true;
  boardGroup.add(viaPadInst, viaBarrelInst, viaBoreInst);

  // 8. Silkscreen Layer
  const silkTex = createSilkscreenTexture(maxAnisotropy);
  const silkMat = new THREE.MeshStandardMaterial({
    map: silkTex,
    transparent: true,
    alphaTest: 0.08,
    roughness: 0.7,
    metalness: 0.02,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const silkGeo = new THREE.PlaneGeometry(PCB_DIM.width, PCB_DIM.depth);
  silkGeo.rotateX(-Math.PI / 2);
  const silkMesh = new THREE.Mesh(silkGeo, silkMat);
  silkMesh.position.y = PCB_DIM.maskTopY + 0.003;
  boardGroup.add(silkMesh);

  return { boardGroup, sectionTraceMats, pulseCurves };
}
