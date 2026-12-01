import * as THREE from 'three';
import { PcbMaterialSet } from './materials';
import { PCB_DIM } from './pcbSpecs';

export interface OpenablePart {
  lid: THREE.Object3D;
  closedY: number;
  openY: number;
}

export interface ComponentsBuildResult {
  componentsGroup: THREE.Group;
  interactiveGroups: Map<string, THREE.Group>;
  openableParts: Map<string, OpenablePart>;
  logicLedMat: THREE.MeshStandardMaterial;
  rfLedMat: THREE.MeshStandardMaterial;
}

function tagGroup(group: THREE.Group, componentId: string): THREE.Group {
  group.userData.componentId = componentId;
  group.traverse((obj) => {
    obj.userData.componentId = componentId;
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  return group;
}

function createLaserLabelTexture(
  title: string,
  subtitle: string,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);

  ctx.fillStyle = 'rgba(200, 210, 200, 0.35)';
  ctx.beginPath();
  ctx.arc(64, 64, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(218, 224, 218, 0.72)';
  ctx.font = '700 44px "Share Tech Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(title, 256, 232);

  ctx.fillStyle = 'rgba(180, 190, 180, 0.55)';
  ctx.font = '600 28px "Share Tech Mono", monospace';
  ctx.fillText(subtitle, 256, 286);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** U1: TQFP-64 Main Microprocessor with separable die lid & internal silicon cavity */
function buildTqfp64Mcu(
  mats: PcbMaterialSet,
  openableParts: Map<string, OpenablePart>,
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0.4, PCB_DIM.maskTopY, -0.4);

  // Lower package base + exposed silicon die cavity (revealed when lid lifts!)
  const baseTray = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.075, 1.36),
    mats.icEpoxy,
  );
  baseTray.position.y = 0.052;
  g.add(baseTray);

  const goldLeadFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.012, 0.95),
    mats.gold,
  );
  goldLeadFrame.position.y = 0.095;
  g.add(goldLeadFrame);

  const siliconDie = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.025, 0.62),
    mats.siliconDie,
  );
  siliconDie.position.y = 0.11;
  g.add(siliconDie);

  // Separable top epoxy cap
  const lidGroup = new THREE.Group();
  lidGroup.position.y = 0.125;

  const lidBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.06, 1.4),
    mats.icEpoxy,
  );
  lidGroup.add(lidBody);

  const cap = new THREE.Mesh(
    new THREE.BoxGeometry(1.32, 0.025, 1.32),
    mats.icEpoxy,
  );
  cap.position.y = 0.04;
  lidGroup.add(cap);

  const labelTex = createLaserLabelTexture('STM32H7', 'ARM CM7 • ABOUT');
  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTex,
    transparent: true,
    roughness: 0.7,
    depthWrite: false,
  });
  const labelGeo = new THREE.PlaneGeometry(1.24, 1.24);
  labelGeo.rotateX(-Math.PI / 2);
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.y = 0.055;
  lidGroup.add(labelMesh);

  g.add(lidGroup);
  openableParts.set('U1', { lid: lidGroup, closedY: 0.125, openY: 0.62 });

  // 64 gull-wing pins + pads + solder fillets
  const pinsPerSide = 16;
  const totalPins = pinsPerSide * 4;
  const padGeo = new THREE.BoxGeometry(0.042, 0.01, 0.13);
  const leadUpperGeo = new THREE.BoxGeometry(0.034, 0.022, 0.11);
  const leadFootGeo = new THREE.BoxGeometry(0.034, 0.02, 0.09);
  const solderGeo = new THREE.SphereGeometry(0.026, 8, 6);

  const padInst = new THREE.InstancedMesh(padGeo, mats.gold, totalPins);
  const upperInst = new THREE.InstancedMesh(leadUpperGeo, mats.leadMetal, totalPins);
  const footInst = new THREE.InstancedMesh(leadFootGeo, mats.leadMetal, totalPins);
  const solderInst = new THREE.InstancedMesh(solderGeo, mats.solder, totalPins);

  const dummy = new THREE.Object3D();
  dummy.rotation.order = 'YXZ';
  let idx = 0;
  const pitch = 1.2 / (pinsPerSide - 1);

  for (let side = 0; side < 4; side++) {
    const angle = (side * Math.PI) / 2;
    for (let p = 0; p < pinsPerSide; p++) {
      const offset = -0.6 + p * pitch;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      const place = (
        localX: number,
        localY: number,
        localZ: number,
        extraRotX = 0,
        scaleY = 1,
      ) => {
        const wx = localX * cos + localZ * sin;
        const wz = -localX * sin + localZ * cos;
        dummy.position.set(wx, localY, wz);
        dummy.rotation.set(extraRotX, angle, 0);
        dummy.scale.set(1, scaleY, 1);
        dummy.updateMatrix();
      };

      place(offset, 0.005, 0.84);
      padInst.setMatrixAt(idx, dummy.matrix);

      place(offset, 0.055, 0.74, 0.52);
      upperInst.setMatrixAt(idx, dummy.matrix);

      place(offset, 0.02, 0.84);
      footInst.setMatrixAt(idx, dummy.matrix);

      place(offset, 0.018, 0.85, 0, 0.65);
      solderInst.setMatrixAt(idx, dummy.matrix);

      idx++;
    }
  }
  [padInst, upperInst, footInst, solderInst].forEach((inst) => {
    inst.instanceMatrix.needsUpdate = true;
    g.add(inst);
  });

  return tagGroup(g, 'U1');
}

/** U2: BGA-256 FPGA with visible 10x10 solder balls + separable lid */
function buildBgaChip(
  mats: PcbMaterialSet,
  openableParts: Map<string, OpenablePart>,
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(-3.1, PCB_DIM.maskTopY, -1.2);

  const gridN = 10;
  const ballGeo = new THREE.SphereGeometry(0.032, 8, 8);
  const padGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.008, 10);
  const ballInst = new THREE.InstancedMesh(ballGeo, mats.solder, gridN * gridN);
  const padInst = new THREE.InstancedMesh(padGeo, mats.gold, gridN * gridN);
  const dummy = new THREE.Object3D();
  let bIdx = 0;
  for (let ix = 0; ix < gridN; ix++) {
    for (let iz = 0; iz < gridN; iz++) {
      const bx = -0.54 + ix * (1.08 / (gridN - 1));
      const bz = -0.54 + iz * (1.08 / (gridN - 1));
      dummy.position.set(bx, 0.004, bz);
      dummy.updateMatrix();
      padInst.setMatrixAt(bIdx, dummy.matrix);

      dummy.position.set(bx, 0.036, bz);
      dummy.updateMatrix();
      ballInst.setMatrixAt(bIdx, dummy.matrix);
      bIdx++;
    }
  }
  padInst.instanceMatrix.needsUpdate = true;
  ballInst.instanceMatrix.needsUpdate = true;
  g.add(padInst, ballInst);

  const sub = new THREE.Mesh(
    new THREE.BoxGeometry(1.32, 0.055, 1.32),
    mats.bgaSubstrate,
  );
  sub.position.y = 0.088;
  g.add(sub);

  // Internal FPGA silicon die visible when lid opens
  const innerDie = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.025, 0.72),
    mats.siliconDie,
  );
  innerDie.position.y = 0.125;
  g.add(innerDie);

  const lidGroup = new THREE.Group();
  lidGroup.position.y = 0.16;

  const die = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 0.095, 1.06),
    mats.bgaDie,
  );
  lidGroup.add(die);

  const labelTex = createLaserLabelTexture('XC7A35T', 'FPGA • SKILLS');
  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTex,
    transparent: true,
    roughness: 0.65,
    depthWrite: false,
  });
  const labelGeo = new THREE.PlaneGeometry(0.95, 0.95);
  labelGeo.rotateX(-Math.PI / 2);
  const label = new THREE.Mesh(labelGeo, labelMat);
  label.position.y = 0.05;
  lidGroup.add(label);

  g.add(lidGroup);
  openableParts.set('U2', { lid: lidGroup, closedY: 0.16, openY: 0.58 });

  return tagGroup(g, 'U2');
}

/** U3: SOIC-14 Logic IC (74HC00 Quad NAND) with separable cap */
function buildSoic14(
  mats: PcbMaterialSet,
  openableParts: Map<string, OpenablePart>,
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(-0.3, PCB_DIM.maskTopY, 2.3);

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(0.90, 0.085, 0.42),
    mats.icEpoxy,
  );
  base.position.y = 0.065;
  g.add(base);

  const innerDie = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.02, 0.24),
    mats.siliconDie,
  );
  innerDie.position.y = 0.115;
  g.add(innerDie);

  const lidGroup = new THREE.Group();
  lidGroup.position.y = 0.138;

  const cap = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.055, 0.44),
    mats.icEpoxy,
  );
  lidGroup.add(cap);

  const labelTex = createLaserLabelTexture('74HC00', 'NAND • LOGIC');
  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTex,
    transparent: true,
    roughness: 0.7,
    depthWrite: false,
  });
  const labelGeo = new THREE.PlaneGeometry(0.84, 0.38);
  labelGeo.rotateX(-Math.PI / 2);
  const label = new THREE.Mesh(labelGeo, labelMat);
  label.position.y = 0.03;
  lidGroup.add(label);

  g.add(lidGroup);
  openableParts.set('U3', { lid: lidGroup, closedY: 0.138, openY: 0.48 });

  const padGeo = new THREE.BoxGeometry(0.055, 0.01, 0.14);
  const pinGeo = new THREE.BoxGeometry(0.044, 0.022, 0.15);
  const solderGeo = new THREE.SphereGeometry(0.03, 8, 6);

  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const px = -0.38 + i * (0.76 / 6);
      const pad = new THREE.Mesh(padGeo, mats.gold);
      pad.position.set(px, 0.005, side * 0.32);
      g.add(pad);

      const pin = new THREE.Mesh(pinGeo, mats.leadMetal);
      pin.position.set(px, 0.042, side * 0.27);
      pin.rotation.x = side * 0.45;
      g.add(pin);

      const solder = new THREE.Mesh(solderGeo, mats.solder);
      solder.position.set(px, 0.02, side * 0.32);
      solder.scale.set(1, 0.6, 1.3);
      g.add(solder);
    }
  }

  return tagGroup(g, 'U3');
}

/** U4: QFN-24 RF SoC with separable RF lid */
function buildQfn24(
  mats: PcbMaterialSet,
  openableParts: Map<string, OpenablePart>,
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(4.6, PCB_DIM.maskTopY, -2.4);

  const thermalPad = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.01, 0.36),
    mats.gold,
  );
  thermalPad.position.y = 0.005;
  g.add(thermalPad);

  const innerDie = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.025, 0.32),
    mats.siliconDie,
  );
  innerDie.position.y = 0.03;
  g.add(innerDie);

  const lidGroup = new THREE.Group();
  lidGroup.position.y = 0.055;
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.075, 0.55),
    mats.icEpoxy,
  );
  lidGroup.add(body);
  g.add(lidGroup);
  openableParts.set('U4', { lid: lidGroup, closedY: 0.055, openY: 0.42 });

  const padGeo = new THREE.BoxGeometry(0.04, 0.014, 0.1);
  const solderGeo = new THREE.BoxGeometry(0.042, 0.022, 0.06);
  for (let side = 0; side < 4; side++) {
    const a = (side * Math.PI) / 2;
    for (let p = 0; p < 6; p++) {
      const off = -0.2 + p * 0.08;
      const wx = off * Math.cos(a) + 0.28 * Math.sin(a);
      const wz = -off * Math.sin(a) + 0.28 * Math.cos(a);

      const pad = new THREE.Mesh(padGeo, mats.gold);
      pad.position.set(wx, 0.007, wz);
      pad.rotation.y = a;
      g.add(pad);

      const sol = new THREE.Mesh(solderGeo, mats.solder);
      sol.position.set(wx * 1.03, 0.015, wz * 1.03);
      sol.rotation.y = a;
      g.add(sol);
    }
  }

  return tagGroup(g, 'U4');
}

/** U5: W25Q128 SOIC-8 SPI NOR Flash Memory IC (Certifications / Firmware) */
function buildSoic8Flash(
  mats: PcbMaterialSet,
  openableParts: Map<string, OpenablePart>,
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(2.45, PCB_DIM.maskTopY, 1.35);

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.08, 0.40),
    mats.icEpoxy,
  );
  base.position.y = 0.06;
  g.add(base);

  const memDie = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.02, 0.22),
    mats.siliconDie,
  );
  memDie.position.y = 0.11;
  g.add(memDie);

  const lidGroup = new THREE.Group();
  lidGroup.position.y = 0.132;
  const cap = new THREE.Mesh(
    new THREE.BoxGeometry(0.60, 0.055, 0.42),
    mats.icEpoxy,
  );
  lidGroup.add(cap);

  const labelTex = createLaserLabelTexture('W25Q128', 'FLASH • CERTS');
  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTex,
    transparent: true,
    roughness: 0.7,
    depthWrite: false,
  });
  const labelGeo = new THREE.PlaneGeometry(0.54, 0.36);
  labelGeo.rotateX(-Math.PI / 2);
  const label = new THREE.Mesh(labelGeo, labelMat);
  label.position.y = 0.03;
  lidGroup.add(label);

  g.add(lidGroup);
  openableParts.set('U5', { lid: lidGroup, closedY: 0.132, openY: 0.46 });

  const padGeo = new THREE.BoxGeometry(0.058, 0.01, 0.14);
  const pinGeo = new THREE.BoxGeometry(0.045, 0.022, 0.15);
  const solderGeo = new THREE.SphereGeometry(0.03, 8, 6);

  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const px = -0.20 + i * (0.40 / 3);
      const pad = new THREE.Mesh(padGeo, mats.gold);
      pad.position.set(px, 0.005, side * 0.29);
      g.add(pad);

      const pin = new THREE.Mesh(pinGeo, mats.leadMetal);
      pin.position.set(px, 0.042, side * 0.25);
      pin.rotation.x = side * 0.45;
      g.add(pin);

      const solder = new THREE.Mesh(solderGeo, mats.solder);
      solder.position.set(px, 0.02, side * 0.29);
      solder.scale.set(1, 0.6, 1.3);
      g.add(solder);
    }
  }

  return tagGroup(g, 'U5');
}

/** J3: USB Type-C Edge Receptacle */
function buildUsbTypeC(
  mats: PcbMaterialSet,
  openableParts: Map<string, OpenablePart>,
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(7.35, PCB_DIM.maskTopY, 0.7);

  const w = 0.92;
  const h = 0.32;
  const d = 0.92;
  const wall = 0.035;

  // Inner tongue & gold contacts stay fixed on board
  const tongue = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.06, 0.64),
    mats.plasticBlack,
  );
  tongue.position.set(0.12, h / 2, 0);
  g.add(tongue);

  for (let i = 0; i < 8; i++) {
    const cz = -0.24 + i * (0.48 / 7);
    const contact = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.012, 0.025),
      mats.gold,
    );
    contact.position.set(0.15, h / 2 + 0.034, cz);
    g.add(contact);
  }

  // Outer steel shell lifts cleanly on select to reveal gold contacts!
  const shellGroup = new THREE.Group();
  shellGroup.position.y = 0;
  const top = new THREE.Mesh(new THREE.BoxGeometry(w, wall, d), mats.usbSteel);
  top.position.y = h;
  const bot = new THREE.Mesh(new THREE.BoxGeometry(w, wall, d), mats.usbSteel);
  bot.position.y = wall / 2;
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(w, h, wall), mats.usbSteel);
  sideL.position.set(0, h / 2, -d / 2 + wall / 2);
  const sideR = new THREE.Mesh(new THREE.BoxGeometry(w, h, wall), mats.usbSteel);
  sideR.position.set(0, h / 2, d / 2 - wall / 2);
  const back = new THREE.Mesh(new THREE.BoxGeometry(wall, h, d), mats.usbSteel);
  back.position.set(-w / 2 + wall / 2, h / 2, 0);
  shellGroup.add(top, bot, sideL, sideR, back);
  g.add(shellGroup);

  openableParts.set('J3', { lid: shellGroup, closedY: 0, openY: 0.42 });

  for (const sz of [-d / 2 - 0.04, d / 2 + 0.04]) {
    for (const sx of [-0.25, 0.2]) {
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.012, 0.14),
        mats.gold,
      );
      pad.position.set(sx, 0.006, sz);
      const sol = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 8, 6),
        mats.solder,
      );
      sol.position.set(sx, 0.035, sz);
      sol.scale.set(1.2, 0.7, 0.8);
      g.add(pad, sol);
    }
  }

  return tagGroup(g, 'J3');
}

/** J1: 2x5 Pin Header (2.54mm pitch) */
function buildPinHeader2x5(mats: PcbMaterialSet): THREE.Group {
  const g = new THREE.Group();
  g.position.set(4.6, PCB_DIM.maskTopY, 2.7);

  const shroudBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 0.26, 0.64),
    mats.plasticBlack,
  );
  shroudBase.position.y = 0.13;
  g.add(shroudBase);

  const pinGeo = new THREE.BoxGeometry(0.064, 0.86, 0.064);
  const padGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.012, 12);
  const solderConeGeo = new THREE.ConeGeometry(0.072, 0.11, 10);

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 5; col++) {
      const px = -0.5 + col * 0.254;
      const pz = -0.127 + row * 0.254;

      const pin = new THREE.Mesh(pinGeo, mats.gold);
      pin.position.set(px, 0.36, pz);
      g.add(pin);

      const topPad = new THREE.Mesh(padGeo, mats.gold);
      topPad.position.set(px, 0.006, pz);
      g.add(topPad);

      const botCone = new THREE.Mesh(solderConeGeo, mats.solder);
      botCone.rotation.x = Math.PI;
      botCone.position.set(px, -PCB_DIM.thickness - 0.05, pz);
      g.add(botCone);
    }
  }

  return tagGroup(g, 'J1');
}

/** J2: 3-Pin Screw Terminal Block */
function buildScrewTerminal(mats: PcbMaterialSet): THREE.Group {
  const g = new THREE.Group();
  g.position.set(-6.5, PCB_DIM.maskTopY, 2.8);

  const housing = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.95, 0.82),
    mats.terminalGreen,
  );
  housing.position.y = 0.475;
  g.add(housing);

  for (let i = 0; i < 3; i++) {
    const sx = -0.5 + i * 0.5;
    const screw = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.08, 16),
      mats.brass,
    );
    screw.position.set(sx, 0.94, 0.08);
    g.add(screw);

    const port = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.28, 0.18),
      mats.plasticBlack,
    );
    port.position.set(sx, 0.36, 0.36);
    g.add(port);

    const botPin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.26, 8),
      mats.leadMetal,
    );
    botPin.position.set(sx, -PCB_DIM.thickness / 2 - 0.06, 0);
    g.add(botPin);
  }

  return tagGroup(g, 'J2');
}

/** L1: Shielded SMD Power Inductor with liftable ferrite shield exposing copper coil */
function buildShieldedInductor(
  mats: PcbMaterialSet,
  openableParts: Map<string, OpenablePart>,
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(-5.5, PCB_DIM.maskTopY, 0.2);

  // Inner copper winding revealed when ferrite cap lifts
  const innerBobbin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.32, 20),
    mats.ferrite,
  );
  innerBobbin.position.y = 0.17;
  g.add(innerBobbin);

  for (let ring = 0; ring < 4; ring++) {
    const coil = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.032, 8, 22),
      mats.enamelCopper,
    );
    coil.rotation.x = Math.PI / 2;
    coil.position.y = 0.08 + ring * 0.07;
    g.add(coil);
  }

  const lidGroup = new THREE.Group();
  lidGroup.position.y = 0.24;
  const core = new THREE.Mesh(
    new THREE.BoxGeometry(1.02, 0.44, 1.02),
    mats.ferrite,
  );
  const ringMark = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.015, 24),
    mats.ferrite,
  );
  ringMark.position.y = 0.228;
  lidGroup.add(core, ringMark);
  g.add(lidGroup);
  openableParts.set('L1', { lid: lidGroup, closedY: 0.24, openY: 0.72 });

  for (const sx of [-0.52, 0.52]) {
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.012, 0.78),
      mats.copper,
    );
    pad.position.set(sx, 0.006, 0);
    const term = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.22, 0.65),
      mats.leadMetal,
    );
    term.position.set(sx * 0.95, 0.11, 0);
    const fillet = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.07, 0.68),
      mats.solder,
    );
    fillet.position.set(sx * 1.03, 0.038, 0);
    g.add(pad, term, fillet);
  }

  return tagGroup(g, 'L1');
}

/** L2: Toroidal Copper-Wound Filter Choke (elevates slightly on select) */
function buildToroidalInductor(
  mats: PcbMaterialSet,
  openableParts: Map<string, OpenablePart>,
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(-5.7, PCB_DIM.maskTopY, -2.5);

  const ringGroup = new THREE.Group();
  ringGroup.position.y = 0.26;

  const torus = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.16, 14, 28),
    mats.ferrite,
  );
  torus.rotation.x = Math.PI / 2;
  ringGroup.add(torus);

  const turns = 14;
  const wireGeo = new THREE.TorusGeometry(0.19, 0.032, 8, 16);
  for (let i = 0; i < turns; i++) {
    const angle = (i / turns) * Math.PI * 2;
    const turn = new THREE.Mesh(wireGeo, mats.enamelCopper);
    turn.position.set(Math.cos(angle) * 0.42, 0, Math.sin(angle) * 0.42);
    turn.rotation.y = -angle;
    ringGroup.add(turn);
  }
  g.add(ringGroup);
  openableParts.set('L2', { lid: ringGroup, closedY: 0.26, openY: 0.56 });

  for (const sx of [-0.42, 0.42]) {
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 0.012, 12),
      mats.gold,
    );
    pad.position.set(sx, 0.006, 0);
    const lead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.22, 8),
      mats.enamelCopper,
    );
    lead.position.set(sx, 0.11, 0);
    const sol = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 8, 6),
      mats.solder,
    );
    sol.position.set(sx, 0.025, 0);
    g.add(pad, lead, sol);
  }

  return tagGroup(g, 'L2');
}

/** Q1 / Q2: TO-252 (DPAK) Power MOSFET */
function buildMosfetDpak(
  id: string,
  pos: [number, number, number],
  mats: PcbMaterialSet,
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(pos[0], PCB_DIM.maskTopY, pos[2]);

  const drainPad = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.01, 0.72),
    mats.copper,
  );
  drainPad.position.set(0, 0.005, -0.08);
  g.add(drainPad);

  const tab = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.045, 0.56),
    mats.leadMetal,
  );
  tab.position.set(0, 0.032, -0.08);
  g.add(tab);

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.2, 0.54),
    mats.icEpoxy,
  );
  body.position.set(0, 0.13, 0.02);
  g.add(body);

  for (const px of [-0.22, 0.22]) {
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.01, 0.22),
      mats.gold,
    );
    pad.position.set(px, 0.005, 0.44);
    const lead = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.035, 0.26),
      mats.leadMetal,
    );
    lead.position.set(px, 0.055, 0.36);
    lead.rotation.x = 0.25;
    const sol = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 8, 6),
      mats.solder,
    );
    sol.position.set(px, 0.025, 0.45);
    g.add(pad, lead, sol);
  }

  return tagGroup(g, id);
}

/** C9 / C10: Radial Aluminum Electrolytic Capacitor */
function buildElectrolyticCap(
  id: string,
  pos: [number, number, number],
  radius: number,
  height: number,
  mats: PcbMaterialSet,
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(pos[0], PCB_DIM.maskTopY, pos[2]);

  const sleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, height - 0.04, 24),
    mats.electrolyticSleeve,
  );
  sleeve.position.y = height / 2 + 0.02;
  g.add(sleeve);

  const stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(
      radius + 0.004,
      radius + 0.004,
      height - 0.08,
      12,
      1,
      true,
      -0.32,
      0.64,
    ),
    mats.electrolyticStripe,
  );
  stripe.position.y = height / 2 + 0.02;
  g.add(stripe);

  const topDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.94, radius * 0.94, 0.04, 24),
    mats.aluminumTop,
  );
  topDisc.position.y = height + 0.01;
  g.add(topDisc);

  for (const lx of [-radius * 0.42, radius * 0.42]) {
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.012, 12),
      mats.gold,
    );
    pad.position.set(lx, 0.006, 0);
    const pin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 0.24, 8),
      mats.leadMetal,
    );
    pin.position.set(lx, -PCB_DIM.thickness / 2 - 0.05, 0);
    g.add(pad, pin);
  }

  return tagGroup(g, id);
}

/** Y1: 25.000MHz Crystal Oscillator */
function buildCrystalOscillator(mats: PcbMaterialSet): THREE.Group {
  const g = new THREE.Group();
  g.position.set(2.25, PCB_DIM.maskTopY, -0.4);

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.045, 0.38),
    mats.ceramicRes,
  );
  base.position.y = 0.026;
  const can = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.14, 0.30),
    mats.aluminumTop,
  );
  can.position.y = 0.11;
  g.add(base, can);

  for (const px of [-0.22, 0.22]) {
    for (const pz of [-0.14, 0.14]) {
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.01, 0.09),
        mats.gold,
      );
      pad.position.set(px, 0.005, pz);
      const sol = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 8, 6),
        mats.solder,
      );
      sol.position.set(px, 0.02, pz);
      g.add(pad, sol);
    }
  }

  return tagGroup(g, 'Y1');
}

/** R1: Hero 1206 Precision Shunt Resistor */
function buildHeroResistor(mats: PcbMaterialSet): THREE.Group {
  const g = new THREE.Group();
  g.position.set(-1.85, PCB_DIM.maskTopY, 2.1);

  const ceramic = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.08, 0.18),
    mats.ceramicRes,
  );
  ceramic.position.y = 0.045;
  const film = new THREE.Mesh(
    new THREE.BoxGeometry(0.20, 0.015, 0.16),
    mats.resFilm,
  );
  film.position.y = 0.088;
  g.add(ceramic, film);

  for (const sx of [-0.15, 0.15]) {
    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.088, 0.186),
      mats.leadMetal,
    );
    cap.position.set(sx, 0.046, 0);
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.01, 0.21),
      mats.gold,
    );
    pad.position.set(sx * 1.06, 0.005, 0);
    const sol = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.036, 0.19),
      mats.solder,
    );
    sol.position.set(sx * 1.15, 0.022, 0);
    g.add(cap, pad, sol);
  }

  return tagGroup(g, 'R1');
}

/** D1: Hero SMA Schottky Diode + Cathode Band */
function buildHeroDiode(mats: PcbMaterialSet): THREE.Group {
  const g = new THREE.Group();
  g.position.set(-5.1, PCB_DIM.maskTopY, 1.75);

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.14, 0.24),
    mats.diodeBody,
  );
  body.position.y = 0.08;
  const band = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, 0.144, 0.244),
    mats.diodeBand,
  );
  band.position.set(-0.12, 0.08, 0);
  g.add(body, band);

  for (const sx of [-0.22, 0.22]) {
    const lead = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.028, 0.14),
      mats.leadMetal,
    );
    lead.position.set(sx, 0.02, 0);
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.01, 0.18),
      mats.gold,
    );
    pad.position.set(sx * 1.05, 0.005, 0);
    const sol = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 8, 6),
      mats.solder,
    );
    sol.position.set(sx * 1.08, 0.024, 0);
    g.add(lead, pad, sol);
  }

  return tagGroup(g, 'D1');
}

function buildInstancedPassives(mats: PcbMaterialSet): {
  group: THREE.Group;
  logicLedMat: THREE.MeshStandardMaterial;
  rfLedMat: THREE.MeshStandardMaterial;
} {
  const g = new THREE.Group();
  g.name = 'INSTANCED_PASSIVES';

  const resistorPlacements: ReadonlyArray<[number, number, number]> = [
    [-2.15, 2.45, 0],
    [-1.6, 2.55, Math.PI / 2],
    [-1.35, 1.85, 0],
    [1.65, -0.85, 0],
    [1.65, 0.05, 0],
    [2.85, -1.75, Math.PI / 2],
    [3.85, -2.05, 0],
    [4.15, -3.15, Math.PI / 2],
    [3.2, 2.25, 0],
    [5.8, 1.55, Math.PI / 2],
  ];

  const capPlacements: ReadonlyArray<[number, number, number]> = [
    [-0.75, -1.55, 0],
    [1.45, -1.55, 0],
    [-0.75, 0.75, 0],
    [1.45, 0.75, 0],
    [-2.05, -0.35, Math.PI / 2],
    [-4.15, -0.55, Math.PI / 2],
    [2.7, -0.4, Math.PI / 2],
    [5.25, -1.85, 0],
    [-1.4, 2.95, 0],
    [-4.6, 0.75, 0],
  ];

  const dummy = new THREE.Object3D();

  const rBodyGeo = new THREE.BoxGeometry(0.22, 0.065, 0.13);
  const rFilmGeo = new THREE.BoxGeometry(0.15, 0.01, 0.115);
  const rTermGeo = new THREE.BoxGeometry(0.055, 0.072, 0.134);
  const rPadGeo = new THREE.BoxGeometry(0.085, 0.008, 0.16);

  const rBodyInst = new THREE.InstancedMesh(rBodyGeo, mats.ceramicRes, resistorPlacements.length);
  const rFilmInst = new THREE.InstancedMesh(rFilmGeo, mats.resFilm, resistorPlacements.length);
  const rTermInst = new THREE.InstancedMesh(rTermGeo, mats.leadMetal, resistorPlacements.length * 2);
  const rPadInst = new THREE.InstancedMesh(rPadGeo, mats.gold, resistorPlacements.length * 2);

  let rtIdx = 0;
  resistorPlacements.forEach(([x, z, rot], i) => {
    dummy.position.set(x, PCB_DIM.maskTopY + 0.036, z);
    dummy.rotation.set(0, rot, 0);
    dummy.updateMatrix();
    rBodyInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(x, PCB_DIM.maskTopY + 0.072, z);
    dummy.updateMatrix();
    rFilmInst.setMatrixAt(i, dummy.matrix);

    const cos = Math.cos(rot);
    const sin = Math.sin(rot);
    for (const sx of [-0.115, 0.115]) {
      dummy.position.set(x + sx * cos, PCB_DIM.maskTopY + 0.038, z - sx * sin);
      dummy.rotation.set(0, rot, 0);
      dummy.updateMatrix();
      rTermInst.setMatrixAt(rtIdx, dummy.matrix);

      dummy.position.set(x + sx * 1.06 * cos, PCB_DIM.maskTopY + 0.004, z - sx * 1.06 * sin);
      dummy.updateMatrix();
      rPadInst.setMatrixAt(rtIdx, dummy.matrix);
      rtIdx++;
    }
  });
  [rBodyInst, rFilmInst, rTermInst, rPadInst].forEach((inst) => {
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.instanceMatrix.needsUpdate = true;
    g.add(inst);
  });

  const cBodyGeo = new THREE.BoxGeometry(0.21, 0.085, 0.13);
  const cCapGeo = new THREE.BoxGeometry(0.055, 0.09, 0.134);
  const cBodyInst = new THREE.InstancedMesh(cBodyGeo, mats.ceramicCap, capPlacements.length);
  const cTermInst = new THREE.InstancedMesh(cCapGeo, mats.solder, capPlacements.length * 2);

  let ctIdx = 0;
  capPlacements.forEach(([x, z, rot], i) => {
    dummy.position.set(x, PCB_DIM.maskTopY + 0.046, z);
    dummy.rotation.set(0, rot, 0);
    dummy.updateMatrix();
    cBodyInst.setMatrixAt(i, dummy.matrix);

    const cos = Math.cos(rot);
    const sin = Math.sin(rot);
    for (const sx of [-0.105, 0.105]) {
      dummy.position.set(x + sx * cos, PCB_DIM.maskTopY + 0.048, z - sx * sin);
      dummy.updateMatrix();
      cTermInst.setMatrixAt(ctIdx++, dummy.matrix);
    }
  });
  cBodyInst.castShadow = true;
  cBodyInst.receiveShadow = true;
  cTermInst.castShadow = true;
  cBodyInst.instanceMatrix.needsUpdate = true;
  cTermInst.instanceMatrix.needsUpdate = true;
  g.add(cBodyInst, cTermInst);

  // Subtle status LEDs: Power Good, Logic Gate Output Q, and RF Activity
  const pwrLed = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.07, 0.09),
    mats.ledGreen,
  );
  pwrLed.position.set(-4.65, PCB_DIM.maskTopY + 0.035, 2.25);

  const logicLedMat = mats.ledGreen.clone();
  const logicLed = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.07, 0.09),
    logicLedMat,
  );
  logicLed.position.set(0.35, PCB_DIM.maskTopY + 0.035, 2.3);

  const rfLedMat = mats.ledAmber.clone();
  const rfLed = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.07, 0.09),
    rfLedMat,
  );
  rfLed.position.set(5.1, PCB_DIM.maskTopY + 0.035, -1.95);

  g.add(pwrLed, logicLed, rfLed);

  return { group: g, logicLedMat, rfLedMat };
}

export function buildAllPcbComponents(mats: PcbMaterialSet): ComponentsBuildResult {
  const componentsGroup = new THREE.Group();
  componentsGroup.name = 'PCB_COMPONENTS';

  const openableParts = new Map<string, OpenablePart>();

  const interactiveList: THREE.Group[] = [
    buildTqfp64Mcu(mats, openableParts),
    buildBgaChip(mats, openableParts),
    buildSoic14(mats, openableParts),
    buildQfn24(mats, openableParts),
    buildSoic8Flash(mats, openableParts),
    buildUsbTypeC(mats, openableParts),
    buildPinHeader2x5(mats),
    buildScrewTerminal(mats),
    buildShieldedInductor(mats, openableParts),
    buildToroidalInductor(mats, openableParts),
    buildMosfetDpak('Q1', [-3.3, PCB_DIM.boardTopY, 1.45], mats),
    buildMosfetDpak('Q2', [-3.3, PCB_DIM.boardTopY, 2.85], mats),
    buildElectrolyticCap('C9', [-6.8, PCB_DIM.boardTopY, -0.9], 0.42, 1.05, mats),
    buildElectrolyticCap('C10', [-4.1, PCB_DIM.boardTopY, -3.3], 0.33, 0.85, mats),
    buildCrystalOscillator(mats),
    buildHeroResistor(mats),
    buildHeroDiode(mats),
  ];

  const interactiveGroups = new Map<string, THREE.Group>();
  interactiveList.forEach((grp) => {
    const id = grp.userData.componentId as string;
    interactiveGroups.set(id, grp);
    componentsGroup.add(grp);
  });

  const passives = buildInstancedPassives(mats);
  componentsGroup.add(passives.group);

  return {
    componentsGroup,
    interactiveGroups,
    openableParts,
    logicLedMat: passives.logicLedMat,
    rfLedMat: passives.rfLedMat,
  };
}
