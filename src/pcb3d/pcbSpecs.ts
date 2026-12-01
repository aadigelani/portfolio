import * as THREE from 'three';

export type SectionKey =
  | 'about'
  | 'skills'
  | 'logic'
  | 'clubs'
  | 'projects'
  | 'certs'
  | 'research'
  | 'contact';

/**
 * Physical dimensions in scene units where 1 unit = 10 mm.
 * Standard 160 mm × 100 mm × 1.6 mm FR4 multilayer board.
 */
export const PCB_DIM = {
  width: 16.0, // 160 mm
  depth: 10.0, // 100 mm
  thickness: 0.16, // 1.6 mm
  halfThick: 0.08,
  cornerRadius: 0.35, // 3.5 mm
  maskThickness: 0.005, // 0.05 mm
  copperThickness: 0.008, // 0.08 mm (visible 3D copper tracks)
  padThickness: 0.009,
  edgeTabWidth: 4.6,
  edgeTabDepth: 0.72,
  edgeFingerCount: 16,
  mountingHoleRadius: 0.16, // M3 clearance (3.2 mm dia)
  mountingRingOuter: 0.30,
  boardTopY: 0.08,
  boardBotY: -0.08,
  maskTopY: 0.085,
  maskBotY: -0.085,
  traceTopY: 0.088,
  traceBotY: -0.088,
} as const;

export const MOUNTING_HOLES: ReadonlyArray<[number, number]> = [
  [-7.35, -4.35],
  [7.35, -4.35],
  [-7.35, 4.35],
  [7.35, 4.35],
];

export interface PcbComponentMeta {
  id: string;
  designator: string;
  label: string;
  packageName: string;
  specs: string;
  sectionKey: SectionKey;
  sectionTitle: string;
  shortNavLabel: string;
  isPrimaryNav?: boolean;
  position: [number, number, number];
  calloutHeight: number;
  focusOffset: [number, number, number];
}

export const PCB_COMPONENTS: ReadonlyArray<PcbComponentMeta> = [
  {
    id: 'U1',
    designator: 'U1',
    label: 'ARM Cortex-M7 SoC',
    packageName: 'TQFP-64 (14×14×1.4mm)',
    specs: '480MHz Core • 64 Gull-Wing Leads • Exposed Silicon Cavity',
    sectionKey: 'about',
    sectionTitle: 'ABOUT ME',
    shortNavLabel: 'ABOUT',
    isPrimaryNav: true,
    position: [0.4, PCB_DIM.boardTopY, -0.4],
    calloutHeight: 0.42,
    focusOffset: [2.1, 1.85, 2.3],
  },
  {
    id: 'U2',
    designator: 'U2',
    label: 'Artix-7 FPGA / DSP',
    packageName: 'FBGA-256 (13×13×1.8mm)',
    specs: '10×10 Visible Solder Ball Grid • Technical Skill Matrix',
    sectionKey: 'skills',
    sectionTitle: 'SKILLS',
    shortNavLabel: 'SKILLS',
    isPrimaryNav: true,
    position: [-3.1, PCB_DIM.boardTopY, -1.2],
    calloutHeight: 0.44,
    focusOffset: [1.9, 1.55, 2.2],
  },
  {
    id: 'U3',
    designator: 'U3',
    label: '74HC00 Quad NAND Gate',
    packageName: 'SOIC-14 (9.5×4.4×1.75mm)',
    specs: 'Interactive CMOS Logic Core • Live PCB Indicator Sync',
    sectionKey: 'logic',
    sectionTitle: 'LOGIC SIMULATOR',
    shortNavLabel: 'LOGIC',
    isPrimaryNav: true,
    position: [-0.3, PCB_DIM.boardTopY, 2.3],
    calloutHeight: 0.36,
    focusOffset: [1.6, 1.4, 2.0],
  },
  {
    id: 'U4',
    designator: 'U4',
    label: 'nRF52840 Wireless RF',
    packageName: 'QFN-24 (5.5×5.5×0.85mm)',
    specs: '2.4GHz Transceiver + Meander Antenna • Clubs & Chapters',
    sectionKey: 'clubs',
    sectionTitle: 'CLUBS & CHAPTERS',
    shortNavLabel: 'CLUBS',
    isPrimaryNav: true,
    position: [4.6, PCB_DIM.boardTopY, -2.4],
    calloutHeight: 0.34,
    focusOffset: [1.8, 1.55, 2.0],
  },
  {
    id: 'L1',
    designator: 'L1',
    label: 'Power Management Stage',
    packageName: '10µH Shielded Buck Inductor',
    specs: 'High-Current DC-DC Rail • Hardware & Embedded Projects',
    sectionKey: 'projects',
    sectionTitle: 'PROJECTS',
    shortNavLabel: 'PROJECTS',
    isPrimaryNav: true,
    position: [-5.5, PCB_DIM.boardTopY, 0.2],
    calloutHeight: 0.65,
    focusOffset: [2.0, 1.7, 2.2],
  },
  {
    id: 'U5',
    designator: 'U5',
    label: 'W25Q128 SPI Flash Memory',
    packageName: 'SOIC-8 (6.0×4.8×1.75mm)',
    specs: '128Mb Firmware Storage • Verified Certifications',
    sectionKey: 'certs',
    sectionTitle: 'CERTIFICATIONS',
    shortNavLabel: 'CERTS',
    isPrimaryNav: true,
    position: [2.45, PCB_DIM.boardTopY, 1.35],
    calloutHeight: 0.36,
    focusOffset: [1.5, 1.35, 1.8],
  },
  {
    id: 'L2',
    designator: 'L2',
    label: 'SiC Inverter EMI Filter',
    packageName: 'Toroidal Copper-Wound Choke',
    specs: '14-Turn Ferrite Core • Parasitic Inductance Research',
    sectionKey: 'research',
    sectionTitle: 'RESEARCH',
    shortNavLabel: 'RESEARCH',
    isPrimaryNav: true,
    position: [-5.7, PCB_DIM.boardTopY, -2.5],
    calloutHeight: 0.68,
    focusOffset: [2.0, 1.7, 2.1],
  },
  {
    id: 'J3',
    designator: 'J3',
    label: 'USB 3.1 Debug Interface',
    packageName: 'Type-C Stainless Receptacle',
    specs: 'Direct Serial & Contact Channel • Email, LinkedIn, GitHub',
    sectionKey: 'contact',
    sectionTitle: 'CONTACT',
    shortNavLabel: 'CONTACT',
    isPrimaryNav: true,
    position: [7.35, PCB_DIM.boardTopY, 0.7],
    calloutHeight: 0.52,
    focusOffset: [2.3, 1.5, 1.9],
  },
  // Secondary interactive components mapped to their parent subsystems
  {
    id: 'J1',
    designator: 'J1',
    label: 'SWD / JTAG Header',
    packageName: '2×5 Pin Header (2.54mm)',
    specs: 'Gold-Plated Debug Bus • Contact & Interface',
    sectionKey: 'contact',
    sectionTitle: 'CONTACT',
    shortNavLabel: 'DEBUG',
    position: [4.6, PCB_DIM.boardTopY, 2.7],
    calloutHeight: 0.95,
    focusOffset: [1.8, 1.8, 2.1],
  },
  {
    id: 'J2',
    designator: 'J2',
    label: '24V Power Input Terminal',
    packageName: '3-Pin Screw Terminal Block',
    specs: 'Brass Captive Screws • Power Entry',
    sectionKey: 'projects',
    sectionTitle: 'PROJECTS',
    shortNavLabel: 'PWR IN',
    position: [-6.5, PCB_DIM.boardTopY, 2.8],
    calloutHeight: 1.05,
    focusOffset: [2.0, 1.9, 2.2],
  },
  {
    id: 'Q1',
    designator: 'Q1',
    label: 'SiC Power MOSFET',
    packageName: 'TO-252 / DPAK',
    specs: 'Low-Inductance Switching Stage • SiC Research',
    sectionKey: 'research',
    sectionTitle: 'RESEARCH',
    shortNavLabel: 'SiC FET',
    position: [-3.3, PCB_DIM.boardTopY, 1.45],
    calloutHeight: 0.4,
    focusOffset: [1.6, 1.4, 1.8],
  },
  {
    id: 'Q2',
    designator: 'Q2',
    label: 'Synchronous Buck MOSFET',
    packageName: 'TO-252 / DPAK',
    specs: 'Kelvin Source Sense • Power Projects',
    sectionKey: 'projects',
    sectionTitle: 'PROJECTS',
    shortNavLabel: 'BUCK FET',
    position: [-3.3, PCB_DIM.boardTopY, 2.85],
    calloutHeight: 0.4,
    focusOffset: [1.6, 1.4, 1.8],
  },
  {
    id: 'C9',
    designator: 'C9',
    label: '470µF Bulk Capacitor',
    packageName: 'Radial Electrolytic (8×10mm)',
    specs: 'Brushed Aluminum Can • Power Filtering',
    sectionKey: 'projects',
    sectionTitle: 'PROJECTS',
    shortNavLabel: 'CAP',
    position: [-6.8, PCB_DIM.boardTopY, -0.9],
    calloutHeight: 1.1,
    focusOffset: [1.8, 1.9, 2.1],
  },
  {
    id: 'C10',
    designator: 'C10',
    label: '220µF Output Filter Cap',
    packageName: 'Radial Electrolytic (6.5×8mm)',
    specs: 'Low-ESR Polymer Aluminum • Certifications Bank',
    sectionKey: 'certs',
    sectionTitle: 'CERTIFICATIONS',
    shortNavLabel: 'CAP',
    position: [-4.1, PCB_DIM.boardTopY, -3.3],
    calloutHeight: 0.9,
    focusOffset: [1.7, 1.7, 1.9],
  },
  {
    id: 'Y1',
    designator: 'Y1',
    label: '25.000MHz Crystal Oscillator',
    packageName: 'HC-49/SMD Hermetic Can',
    specs: '±10ppm Reference Clock • Logic & Timing',
    sectionKey: 'logic',
    sectionTitle: 'LOGIC SIMULATOR',
    shortNavLabel: 'XTAL',
    position: [2.25, PCB_DIM.boardTopY, -0.4],
    calloutHeight: 0.34,
    focusOffset: [1.4, 1.25, 1.6],
  },
  {
    id: 'R1',
    designator: 'R1',
    label: '0.05Ω Kelvin Sense Shunt',
    packageName: 'SMD 1206 Precision Resistor',
    specs: 'Current-Sense Feedback • CrackCellA Hardware',
    sectionKey: 'projects',
    sectionTitle: 'PROJECTS',
    shortNavLabel: 'SHUNT',
    position: [-1.85, PCB_DIM.boardTopY, 2.1],
    calloutHeight: 0.25,
    focusOffset: [1.3, 1.1, 1.5],
  },
  {
    id: 'D1',
    designator: 'D1',
    label: 'Schottky Power Diode',
    packageName: 'SMA (DO-214AC)',
    specs: 'Reverse Polarity Protection • Power Stage',
    sectionKey: 'projects',
    sectionTitle: 'PROJECTS',
    shortNavLabel: 'DIODE',
    position: [-5.1, PCB_DIM.boardTopY, 1.75],
    calloutHeight: 0.3,
    focusOffset: [1.3, 1.1, 1.5],
  },
];

export const PRIMARY_PCB_COMPONENTS: ReadonlyArray<PcbComponentMeta> =
  PCB_COMPONENTS.filter((c) => c.isPrimaryNav);

export function getComponentMeta(id: string): PcbComponentMeta | undefined {
  return PCB_COMPONENTS.find((c) => c.id === id);
}

export function getPrimaryComponentForSection(
  sectionKey: SectionKey,
): PcbComponentMeta | undefined {
  return PRIMARY_PCB_COMPONENTS.find((c) => c.sectionKey === sectionKey);
}

export function createFocusVectors(
  meta: PcbComponentMeta,
  shiftLeftForPanel = false,
): {
  cameraPos: THREE.Vector3;
  targetPos: THREE.Vector3;
} {
  // Slight right-shift on target moves the 3D component slightly left of viewport center
  // so the right-docked schematic datasheet leaves the physical chip unobstructed.
  const targetOffsetX = shiftLeftForPanel ? 0.65 : 0;
  const targetPos = new THREE.Vector3(
    meta.position[0] + targetOffsetX,
    meta.position[1] + 0.22,
    meta.position[2],
  );
  const cameraPos = new THREE.Vector3(
    meta.position[0] + meta.focusOffset[0] + targetOffsetX * 0.5,
    meta.position[1] + meta.focusOffset[1],
    meta.position[2] + meta.focusOffset[2],
  );
  return { cameraPos, targetPos };
}
