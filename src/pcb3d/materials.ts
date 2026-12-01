import * as THREE from 'three';

export interface PcbMaterialSet {
  fr4: THREE.MeshStandardMaterial;
  solderMask: THREE.MeshStandardMaterial;
  solderMaskTrace: THREE.MeshStandardMaterial;
  copper: THREE.MeshStandardMaterial;
  gold: THREE.MeshStandardMaterial;
  solder: THREE.MeshStandardMaterial;
  icEpoxy: THREE.MeshStandardMaterial;
  siliconDie: THREE.MeshStandardMaterial;
  bgaSubstrate: THREE.MeshStandardMaterial;
  bgaDie: THREE.MeshStandardMaterial;
  leadMetal: THREE.MeshStandardMaterial;
  usbSteel: THREE.MeshStandardMaterial;
  ceramicRes: THREE.MeshStandardMaterial;
  resFilm: THREE.MeshStandardMaterial;
  ceramicCap: THREE.MeshStandardMaterial;
  electrolyticSleeve: THREE.MeshStandardMaterial;
  electrolyticStripe: THREE.MeshStandardMaterial;
  aluminumTop: THREE.MeshStandardMaterial;
  ferrite: THREE.MeshStandardMaterial;
  enamelCopper: THREE.MeshStandardMaterial;
  plasticBlack: THREE.MeshStandardMaterial;
  terminalGreen: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  diodeBody: THREE.MeshStandardMaterial;
  diodeBand: THREE.MeshStandardMaterial;
  ledGreen: THREE.MeshStandardMaterial;
  ledAmber: THREE.MeshStandardMaterial;
  viaBore: THREE.MeshStandardMaterial;
}

export function createPcbMaterials(): PcbMaterialSet {
  return {
    fr4: new THREE.MeshStandardMaterial({
      color: 0x243020,
      roughness: 0.86,
      metalness: 0.04,
    }),
    solderMask: new THREE.MeshStandardMaterial({
      color: 0x114926,
      roughness: 0.68,
      metalness: 0.06,
    }),
    solderMaskTrace: new THREE.MeshStandardMaterial({
      color: 0x196334,
      roughness: 0.52,
      metalness: 0.14,
    }),
    copper: new THREE.MeshStandardMaterial({
      color: 0xd07e47,
      roughness: 0.24,
      metalness: 0.94,
    }),
    gold: new THREE.MeshStandardMaterial({
      color: 0xdfb14a,
      roughness: 0.19,
      metalness: 0.96,
    }),
    solder: new THREE.MeshStandardMaterial({
      color: 0xc9cfd6,
      roughness: 0.22,
      metalness: 0.92,
    }),
    icEpoxy: new THREE.MeshStandardMaterial({
      color: 0x1b1d21,
      roughness: 0.62,
      metalness: 0.08,
    }),
    siliconDie: new THREE.MeshStandardMaterial({
      color: 0x1c4a3a,
      roughness: 0.18,
      metalness: 0.86,
    }),
    bgaSubstrate: new THREE.MeshStandardMaterial({
      color: 0x173e2e,
      roughness: 0.55,
      metalness: 0.10,
    }),
    bgaDie: new THREE.MeshStandardMaterial({
      color: 0x2f343d,
      roughness: 0.24,
      metalness: 0.82,
    }),
    leadMetal: new THREE.MeshStandardMaterial({
      color: 0xc2c8cf,
      roughness: 0.23,
      metalness: 0.92,
    }),
    usbSteel: new THREE.MeshStandardMaterial({
      color: 0xb1b8c1,
      roughness: 0.28,
      metalness: 0.91,
    }),
    ceramicRes: new THREE.MeshStandardMaterial({
      color: 0xe2ddd0,
      roughness: 0.54,
      metalness: 0.04,
    }),
    resFilm: new THREE.MeshStandardMaterial({
      color: 0x1d2024,
      roughness: 0.50,
      metalness: 0.10,
    }),
    ceramicCap: new THREE.MeshStandardMaterial({
      color: 0x9e744b,
      roughness: 0.42,
      metalness: 0.06,
    }),
    electrolyticSleeve: new THREE.MeshStandardMaterial({
      color: 0x132b4f,
      roughness: 0.48,
      metalness: 0.08,
    }),
    electrolyticStripe: new THREE.MeshStandardMaterial({
      color: 0xd2d8de,
      roughness: 0.45,
      metalness: 0.12,
    }),
    aluminumTop: new THREE.MeshStandardMaterial({
      color: 0xd0d5db,
      roughness: 0.26,
      metalness: 0.90,
    }),
    ferrite: new THREE.MeshStandardMaterial({
      color: 0x2b2d31,
      roughness: 0.78,
      metalness: 0.12,
    }),
    enamelCopper: new THREE.MeshStandardMaterial({
      color: 0xc4632c,
      roughness: 0.26,
      metalness: 0.92,
    }),
    plasticBlack: new THREE.MeshStandardMaterial({
      color: 0x15171a,
      roughness: 0.65,
      metalness: 0.05,
    }),
    terminalGreen: new THREE.MeshStandardMaterial({
      color: 0x1c663a,
      roughness: 0.58,
      metalness: 0.04,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xc8a44b,
      roughness: 0.25,
      metalness: 0.90,
    }),
    diodeBody: new THREE.MeshStandardMaterial({
      color: 0x181a1e,
      roughness: 0.56,
      metalness: 0.08,
    }),
    diodeBand: new THREE.MeshStandardMaterial({
      color: 0xd9dde2,
      roughness: 0.52,
      metalness: 0.10,
    }),
    ledGreen: new THREE.MeshStandardMaterial({
      color: 0x22a854,
      emissive: 0x126b32,
      emissiveIntensity: 0.45,
      roughness: 0.28,
      metalness: 0.05,
    }),
    ledAmber: new THREE.MeshStandardMaterial({
      color: 0xd9921e,
      emissive: 0x8a5808,
      emissiveIntensity: 0.40,
      roughness: 0.28,
      metalness: 0.05,
    }),
    viaBore: new THREE.MeshStandardMaterial({
      color: 0x090b09,
      roughness: 0.95,
      metalness: 0.0,
    }),
  };
}
