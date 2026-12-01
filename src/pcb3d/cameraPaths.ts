import * as THREE from 'three';

export interface CameraStage {
  tStart: number;
  tEnd: number;
  label: string;
}

export const FLYTHROUGH_STAGES: ReadonlyArray<CameraStage> = [
  { tStart: 0.0, tEnd: 0.14, label: '01 // BOARD OVERVIEW' },
  { tStart: 0.14, tEnd: 0.28, label: '02 // DESCENT TO PCB' },
  { tStart: 0.28, tEnd: 0.43, label: '03 // COPPER BUS ROUTING' },
  { tStart: 0.43, tEnd: 0.57, label: '04 // PASSIVE ARRAY FLYBY' },
  { tStart: 0.57, tEnd: 0.72, label: '05 // POWER & IC CORRIDOR' },
  { tStart: 0.72, tEnd: 0.87, label: '06 // MAIN PROCESSOR ORBIT' },
  { tStart: 0.87, tEnd: 1.0, label: '07 // REVERSE & EDGE PROFILE' },
];

export interface CameraSplineRig {
  positionCurve: THREE.CatmullRomCurve3;
  lookAtCurve: THREE.CatmullRomCurve3;
}

/**
 * 7-stage cinematic flythrough spline covering:
 * 1. Wide board overview
 * 2. Descending approach
 * 3. Traveling along actual copper tracks from edge connector
 * 4. Passing close to SMD resistors and ceramic capacitors
 * 5. Flying between taller inductors, electrolytic caps, and BGA/MOSFETs
 * 6. Orbiting around the main U1 TQFP-64 processor
 * 7. Revealing the board thickness, edge connector, and opposite angle
 */
export function createCameraSplineRig(): CameraSplineRig {
  const positionCurve = new THREE.CatmullRomCurve3(
    [
      // 1. Wide overview
      new THREE.Vector3(0.0, 11.2, 13.8),
      // 2. Descend towards front edge connector & copper bus
      new THREE.Vector3(2.8, 4.4, 7.6),
      // 3. Travel low along copper pathways from edge fingers toward SOIC U3 / MCU
      new THREE.Vector3(0.8, 1.35, 4.6),
      new THREE.Vector3(-0.6, 1.05, 3.1),
      // 4. Skim close past SMD resistors (R1) & ceramic caps toward MOSFETs
      new THREE.Vector3(-2.35, 0.92, 2.05),
      // 5. Fly between taller IC packages / electrolytic caps (C9) & inductor (L1) / BGA (U2)
      new THREE.Vector3(-4.6, 1.85, 0.8),
      new THREE.Vector3(-4.2, 2.15, -1.8),
      // 6. Sweep around the main processor (U1)
      new THREE.Vector3(-0.5, 2.25, -2.9),
      new THREE.Vector3(2.9, 1.85, -1.8),
      new THREE.Vector3(3.4, 1.95, 1.4),
      // 7. Reveal edge profile, board thickness & overall board from opposite angle
      new THREE.Vector3(9.8, 2.2, 5.2),
      new THREE.Vector3(6.8, -1.1, 8.8),
      new THREE.Vector3(-8.2, 6.8, 10.6),
      new THREE.Vector3(0.0, 11.2, 13.8),
    ],
    true,
    'catmullrom',
    0.45,
  );

  const lookAtCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0.0, 0.1, 0.0),
      new THREE.Vector3(0.3, 0.15, 3.2),
      new THREE.Vector3(-0.3, 0.12, 2.2),
      new THREE.Vector3(-1.8, 0.18, 2.0),
      new THREE.Vector3(-3.3, 0.25, 1.4),
      new THREE.Vector3(-5.2, 0.45, -0.6),
      new THREE.Vector3(-3.1, 0.35, -1.2),
      new THREE.Vector3(0.4, 0.25, -0.4),
      new THREE.Vector3(0.4, 0.22, -0.4),
      new THREE.Vector3(1.5, 0.2, 0.3),
      new THREE.Vector3(4.2, 0.05, 1.2),
      new THREE.Vector3(0.0, -0.05, 2.8),
      new THREE.Vector3(0.0, 0.15, 0.0),
      new THREE.Vector3(0.0, 0.1, 0.0),
    ],
    true,
    'catmullrom',
    0.45,
  );

  return { positionCurve, lookAtCurve };
}

export function getStageLabel(t: number): string {
  const norm = ((t % 1) + 1) % 1;
  const stage = FLYTHROUGH_STAGES.find(
    (s) => norm >= s.tStart && norm <= s.tEnd,
  );
  return stage ? stage.label : FLYTHROUGH_STAGES[0].label;
}
