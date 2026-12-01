import React, { useCallback, useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { createPcbMaterials } from '../pcb3d/materials';
import { buildPcbSubstrateAndLayers } from '../pcb3d/boardGeometry';
import { buildAllPcbComponents } from '../pcb3d/componentBuilders';
import {
  PCB_COMPONENTS,
  createFocusVectors,
  type SectionKey,
  type PcbComponentMeta,
} from '../pcb3d/pcbSpecs';

interface PcbWorldSceneProps {
  active: boolean;
  onSelectSection: (sectionKey: SectionKey, meta: PcbComponentMeta) => void;
  onCloseSection: () => void;
  activeSectionKey: SectionKey | null;
  /** Fired when a (new) component is clicked, before the camera arrives. */
  onBeginSelect?: () => void;
  /** Gate output from the Logic section; drives the U3 indicator LED. */
  logicOutput?: boolean;
}

// Smooth easing
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}
function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

// Overview camera position
const OVERVIEW_CAM = new THREE.Vector3(0, 10.5, 12.5);
const OVERVIEW_TARGET = new THREE.Vector3(0, 0, 0);

export const PcbWorldScene: React.FC<PcbWorldSceneProps> = ({
  active,
  onSelectSection,
  onCloseSection,
  activeSectionKey,
  onBeginSelect,
  logicOutput,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const hudLabelRef = useRef<HTMLDivElement>(null);

  // Refs for scene state (avoid re-renders for animation state)
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rafRef = useRef<number>(0);

  // Interaction refs
  const interactiveGroupsRef = useRef<Map<string, THREE.Group>>(new Map());
  const openablePartsRef = useRef<ReturnType<typeof buildAllPcbComponents>['openableParts']>(new Map());
  const sectionTraceMatsRef = useRef<ReturnType<typeof buildPcbSubstrateAndLayers>['sectionTraceMats']>(new Map());
  const logicLedMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const rfLedMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const pulseCurvesRef = useRef<ReturnType<typeof buildPcbSubstrateAndLayers>['pulseCurves']>([]);

  // State refs
  const hoveredIdRef = useRef<string | null>(null);
  const selectedIdRef = useRef<string | null>(null);
  const activeSectionRef = useRef<SectionKey | null>(null);
  const isDraggingRef = useRef(false);
  const pointerDownPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Camera animation
  const camAnimRef = useRef<{
    active: boolean;
    startPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startTarget: THREE.Vector3;
    endTarget: THREE.Vector3;
    elapsed: number;
    duration: number;
    onComplete?: () => void;
  } | null>(null);

  // Current orbit target (for OrbitControls-like behavior)
  const orbitTargetRef = useRef(new THREE.Vector3(0, 0, 0));
  const isOrbitingRef = useRef(false);
  const prevPointerRef = useRef({ x: 0, y: 0 });
  const orbitAnglesRef = useRef({ theta: 0, phi: Math.PI / 3 });
  const orbitRadiusRef = useRef(13.5);

  // Lid animation
  const lidAnimRef = useRef<{
    id: string;
    startY: number;
    endY: number;
    elapsed: number;
    duration: number;
  } | null>(null);

  // Pulse dot geometry/meshes
  const pulseMeshesRef = useRef<
    Array<{
      mesh: THREE.Mesh;
      curve: THREE.CatmullRomCurve3;
      color: 'copper' | 'emerald';
      speed: number;
      t: number;
      phase: number;
    }>
  >([]);

  const raycaster = useRef(new THREE.Raycaster());
  const pointer = useRef(new THREE.Vector2());

  // Collect all meshes for raycasting
  const raycastMeshesRef = useRef<THREE.Mesh[]>([]);

  const setHoverStyle = useCallback((id: string | null) => {
    // Clear previous hover highlights
    interactiveGroupsRef.current.forEach((grp) => {
      grp.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          const mat = obj.material as THREE.MeshStandardMaterial;
          if (mat.userData?.baseEmissiveIntensity !== undefined) {
            mat.emissiveIntensity = mat.userData.baseEmissiveIntensity;
          }
        }
      });
    });
    // Clear trace highlights
    sectionTraceMatsRef.current.forEach((mats) => {
      mats.forEach((m) => {
        m.emissiveIntensity = m.userData.baseEmissiveIntensity ?? 0;
      });
    });

    // Apply selection highlight first
    const selId = selectedIdRef.current;
    if (selId) {
      const selGrp = interactiveGroupsRef.current.get(selId);
      selGrp?.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          const mat = obj.material as THREE.MeshStandardMaterial;
          mat.emissiveIntensity = 0.4;
        }
      });
      const selMeta = PCB_COMPONENTS.find((c) => c.id === selId);
      if (selMeta) {
        const traceMats = sectionTraceMatsRef.current.get(selMeta.sectionKey);
        traceMats?.forEach((m) => { m.emissiveIntensity = 0.22; });
      }
    }

    // Hover highlight
    if (id && id !== selId) {
      const grp = interactiveGroupsRef.current.get(id);
      grp?.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          const mat = obj.material as THREE.MeshStandardMaterial;
          mat.emissive.setHex(0x1f8a4c);
          mat.emissiveIntensity = 0.55;
        }
      });
      const meta = PCB_COMPONENTS.find((c) => c.id === id);
      if (meta) {
        const traceMats = sectionTraceMatsRef.current.get(meta.sectionKey);
        traceMats?.forEach((m) => {
          m.emissive.setHex(0x1a6a3a);
          m.emissiveIntensity = 0.18;
        });
      }
    }
  }, []);

  const animateCamera = useCallback(
    (
      endPos: THREE.Vector3,
      endTarget: THREE.Vector3,
      duration = 850,
      onComplete?: () => void,
    ) => {
      const cam = cameraRef.current;
      if (!cam) return;
      camAnimRef.current = {
        active: true,
        startPos: cam.position.clone(),
        endPos: endPos.clone(),
        startTarget: orbitTargetRef.current.clone(),
        endTarget: endTarget.clone(),
        elapsed: 0,
        duration,
        onComplete,
      };
    },
    [],
  );

  const triggerOpen = useCallback(
    (meta: PcbComponentMeta) => {
      // Ignore clicks while a camera move is running, and re-clicks on the
      // component that is already open, so transitions never stack.
      if (camAnimRef.current?.active) return;
      if (selectedIdRef.current === meta.id) return;

      // Switching components: settle the previously opened lid first.
      const prevId = selectedIdRef.current;
      if (prevId) {
        const prev = openablePartsRef.current.get(prevId);
        if (prev) {
          gsap.killTweensOf(prev.lid.position);
          gsap.to(prev.lid.position, { y: prev.closedY, duration: 0.5, ease: 'power2.out' });
        }
      }
      onBeginSelect?.();

      selectedIdRef.current = meta.id;
      activeSectionRef.current = meta.sectionKey;
      setHoverStyle(null);

      const { cameraPos, targetPos } = createFocusVectors(meta, true);

      // Lid open animation
      const openable = openablePartsRef.current.get(meta.id);
      if (openable) {
        lidAnimRef.current = {
          id: meta.id,
          startY: openable.closedY,
          endY: openable.openY,
          elapsed: 0,
          duration: 600,
        };
      }

      animateCamera(cameraPos, targetPos, 850, () => {
        onSelectSection(meta.sectionKey, meta);
      });
    },
    [animateCamera, setHoverStyle, onSelectSection, onBeginSelect],
  );

  const triggerClose = useCallback(() => {
    const selId = selectedIdRef.current;
    if (selId) {
      const openable = openablePartsRef.current.get(selId);
      if (openable) {
        lidAnimRef.current = {
          id: selId,
          startY: openable.openY,
          endY: openable.closedY,
          elapsed: 0,
          duration: 500,
        };
      }
    }
    selectedIdRef.current = null;
    activeSectionRef.current = null;
    setHoverStyle(null);
    animateCamera(OVERVIEW_CAM.clone(), OVERVIEW_TARGET.clone(), 750);
    onCloseSection();
  }, [animateCamera, setHoverStyle, onCloseSection]);

  // Keep activeSectionRef in sync with prop
  useEffect(() => {
    activeSectionRef.current = activeSectionKey;
    if (!activeSectionKey && selectedIdRef.current) {
      // Panel was closed externally — close the lid
      const openable = openablePartsRef.current.get(selectedIdRef.current);
      if (openable) {
        lidAnimRef.current = {
          id: selectedIdRef.current,
          startY: openable.openY,
          endY: openable.closedY,
          elapsed: 0,
          duration: 500,
        };
      }
      selectedIdRef.current = null;
      setHoverStyle(null);
      animateCamera(OVERVIEW_CAM.clone(), OVERVIEW_TARGET.clone(), 750);
    }
  }, [activeSectionKey, animateCamera, setHoverStyle]);

  // Logic LED sync: the Logic panel's NAND output drives the U3 indicator LED
  useEffect(() => {
    const mat = logicLedMatRef.current;
    if (!mat) return;
    mat.emissiveIntensity = logicOutput === false ? 0.05 : 0.45;
  }, [logicOutput, active]);

  // Build scene
  useEffect(() => {
    if (!active || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const isMobile = window.innerWidth < 768;

    // ── Renderer ────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    rendererRef.current = renderer;

    // ── Scene ────────────────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0e0a);
    scene.fog = new THREE.Fog(0x0a0e0a, 28, 52);
    sceneRef.current = scene;

    // ── Camera ───────────────────────────────────────────────────────────────
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.05,
      80,
    );
    camera.position.copy(OVERVIEW_CAM);
    camera.lookAt(OVERVIEW_TARGET);
    cameraRef.current = camera;

    // Set initial orbit angles from camera position
    const dx = OVERVIEW_CAM.x - OVERVIEW_TARGET.x;
    const dy = OVERVIEW_CAM.y - OVERVIEW_TARGET.y;
    const dz = OVERVIEW_CAM.z - OVERVIEW_TARGET.z;
    orbitRadiusRef.current = Math.sqrt(dx * dx + dy * dy + dz * dz);
    orbitAnglesRef.current.theta = Math.atan2(dx, dz);
    orbitAnglesRef.current.phi = Math.acos(Math.max(-1, Math.min(1, dy / orbitRadiusRef.current)));

    // ── Lighting ─────────────────────────────────────────────────────────────
    const ambientLight = new THREE.AmbientLight(0x1a2e1a, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff8f0, 1.6);
    keyLight.position.set(6, 14, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 40;
    keyLight.shadow.camera.left = -12;
    keyLight.shadow.camera.right = 12;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -10;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd0e8ff, 0.45);
    fillLight.position.set(-8, 6, -4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x80c0a0, 0.3);
    rimLight.position.set(0, -4, -10);
    scene.add(rimLight);

    const pointLight = new THREE.PointLight(0x40ff80, 0.8, 18, 2);
    pointLight.position.set(2, 4, 2);
    scene.add(pointLight);

    // ── Build PCB ────────────────────────────────────────────────────────────
    const mats = createPcbMaterials();

    // Store base emissive intensities before modifying them in hover/select
    Object.values(mats).forEach((mat) => {
      if (mat instanceof THREE.MeshStandardMaterial) {
        mat.userData.baseEmissiveIntensity = mat.emissiveIntensity;
      }
    });

    const boardResult = buildPcbSubstrateAndLayers(mats, renderer.capabilities.getMaxAnisotropy());
    scene.add(boardResult.boardGroup);
    sectionTraceMatsRef.current = boardResult.sectionTraceMats;
    pulseCurvesRef.current = boardResult.pulseCurves;

    // Store baseEmissive on trace mats
    boardResult.sectionTraceMats.forEach((traceMats) => {
      traceMats.forEach((m) => {
        m.userData.baseEmissiveIntensity = m.emissiveIntensity ?? 0;
      });
    });

    const compResult = buildAllPcbComponents(mats);
    scene.add(compResult.componentsGroup);
    interactiveGroupsRef.current = compResult.interactiveGroups;
    openablePartsRef.current = compResult.openableParts;
    logicLedMatRef.current = compResult.logicLedMat;
    rfLedMatRef.current = compResult.rfLedMat;

    // Store base emissive for interactive groups
    compResult.interactiveGroups.forEach((grp) => {
      grp.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          const mat = obj.material as THREE.MeshStandardMaterial;
          mat.userData.baseEmissiveIntensity = mat.emissiveIntensity ?? 0;
        }
      });
    });

    // Build raycaster mesh list
    const rcMeshes: THREE.Mesh[] = [];
    compResult.interactiveGroups.forEach((grp) => {
      grp.traverse((obj) => {
        if (obj instanceof THREE.Mesh) rcMeshes.push(obj);
      });
    });
    raycastMeshesRef.current = rcMeshes;

    // ── Pulse dots ───────────────────────────────────────────────────────────
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      boardResult.pulseCurves.forEach((pc, idx) => {
        const geo = new THREE.SphereGeometry(0.025, 6, 6);
        const isEmerald = pc.color === 'emerald';
        const mat = new THREE.MeshStandardMaterial({
          color: isEmerald ? 0x00c860 : 0xd07e47,
          emissive: isEmerald ? 0x006b30 : 0x8a3a1a,
          emissiveIntensity: 0.9,
          roughness: 0.2,
          metalness: 0.3,
          transparent: true,
          opacity: 0.9,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        scene.add(mesh);
        pulseMeshesRef.current.push({
          mesh,
          curve: pc.curve,
          color: pc.color,
          speed: pc.speed,
          t: pc.phase,
          phase: pc.phase,
        });
        // Second dot per curve, offset
        if (idx % 2 === 0) {
          const mesh2 = new THREE.Mesh(geo, mat.clone());
          mesh2.castShadow = false;
          scene.add(mesh2);
          pulseMeshesRef.current.push({
            mesh: mesh2,
            curve: pc.curve,
            color: pc.color,
            speed: pc.speed,
            t: (pc.phase + 0.5) % 1,
            phase: (pc.phase + 0.5) % 1,
          });
        }
      });
    }

    // ── Animation loop ───────────────────────────────────────────────────────
    let lastTime = 0;
    const rfLedClock = { t: 0 };

    const tick = (now: number) => {
      rafRef.current = requestAnimationFrame(tick);
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Camera animation
      const camAnim = camAnimRef.current;
      if (camAnim?.active) {
        camAnim.elapsed += delta * 1000;
        const rawT = Math.min(camAnim.elapsed / camAnim.duration, 1);
        const t = easeOutCubic(rawT);
        camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, t);
        orbitTargetRef.current.lerpVectors(camAnim.startTarget, camAnim.endTarget, t);
        camera.lookAt(orbitTargetRef.current);
        if (rawT >= 1) {
          camAnim.active = false;
          camAnim.onComplete?.();
        }
      }

      // Lid animation
      const lidAnim = lidAnimRef.current;
      if (lidAnim) {
        lidAnim.elapsed += delta * 1000;
        const rawT = Math.min(lidAnim.elapsed / lidAnim.duration, 1);
        const t = easeOutBack(rawT);
        const openable = openablePartsRef.current.get(lidAnim.id);
        if (openable) {
          openable.lid.position.y = lidAnim.startY + (lidAnim.endY - lidAnim.startY) * t;
        }
        if (rawT >= 1) lidAnimRef.current = null;
      }

      // Pulse dots
      pulseMeshesRef.current.forEach((pd) => {
        pd.t = (pd.t + pd.speed * delta) % 1;
        const pos = pd.curve.getPointAt(pd.t);
        pd.mesh.position.copy(pos);
        // Fade in/out near ends
        const fade = pd.t < 0.08
          ? pd.t / 0.08
          : pd.t > 0.92
            ? (1 - pd.t) / 0.08
            : 1;
        (pd.mesh.material as THREE.MeshStandardMaterial).opacity = fade * 0.9;
      });

      // RF LED pulse
      rfLedClock.t += delta;
      if (rfLedMatRef.current) {
        rfLedMatRef.current.emissiveIntensity =
          0.35 + 0.45 * (0.5 + 0.5 * Math.sin(rfLedClock.t * (Math.PI * 2 / 2.4)));
      }

      renderer.render(scene, camera);
    };

    rafRef.current = requestAnimationFrame(tick);

    // ── Resize ───────────────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      scene.clear();
      pulseMeshesRef.current.forEach((pd) => pd.mesh.geometry.dispose());
      pulseMeshesRef.current = [];
    };
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Pointer / orbit event handlers ──────────────────────────────────────
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const camera = cameraRef.current;
    if (!camera) return;

    // Update raycaster
    pointer.current.set(
      (e.clientX / window.innerWidth) * 2 - 1,
      -(e.clientY / window.innerHeight) * 2 + 1,
    );

    // Tooltip position
    if (tooltipRef.current) {
      tooltipRef.current.style.left = `${e.clientX + 16}px`;
      tooltipRef.current.style.top = `${e.clientY - 10}px`;
    }

    // Orbit drag
    if (isOrbitingRef.current && !camAnimRef.current?.active) {
      const dx = e.clientX - prevPointerRef.current.x;
      const dy = e.clientY - prevPointerRef.current.y;
      prevPointerRef.current = { x: e.clientX, y: e.clientY };
      orbitAnglesRef.current.theta -= dx * 0.008;
      orbitAnglesRef.current.phi = Math.max(
        0.15,
        Math.min(Math.PI / 2.1, orbitAnglesRef.current.phi + dy * 0.006),
      );
      const r = orbitRadiusRef.current;
      const { theta, phi } = orbitAnglesRef.current;
      const tgt = orbitTargetRef.current;
      camera.position.set(
        tgt.x + r * Math.sin(phi) * Math.sin(theta),
        tgt.y + r * Math.cos(phi),
        tgt.z + r * Math.sin(phi) * Math.cos(theta),
      );
      camera.lookAt(tgt);
      isDraggingRef.current = true;
      return;
    }

    // Raycast hover
    raycaster.current.setFromCamera(pointer.current, camera);
    const hits = raycaster.current.intersectObjects(raycastMeshesRef.current, false);
    if (hits.length > 0) {
      const hit = hits[0].object;
      const compId = hit.userData.componentId as string | undefined;
      if (compId && compId !== hoveredIdRef.current) {
        hoveredIdRef.current = compId;
        const meta = PCB_COMPONENTS.find((c) => c.id === compId);
        setHoverStyle(compId);
        if (tooltipRef.current && meta) {
          tooltipRef.current.innerHTML = `<span class="tt-desig">${meta.designator}</span> <span class="tt-title">${meta.sectionTitle}</span><br/><span class="tt-hint">CLICK TO OPEN</span>`;
          tooltipRef.current.style.display = 'block';
        }
        canvasRef.current!.style.cursor = 'pointer';
      }
    } else {
      if (hoveredIdRef.current) {
        hoveredIdRef.current = null;
        setHoverStyle(null);
        if (tooltipRef.current) tooltipRef.current.style.display = 'none';
        canvasRef.current!.style.cursor = isOrbitingRef.current ? 'grabbing' : 'grab';
      }
    }
  }, [setHoverStyle]);

  // Pointer left the canvas (e.g. onto the datasheet panel): clear hover + tooltip
  const handlePointerLeave = useCallback(() => {
    if (!hoveredIdRef.current) return;
    hoveredIdRef.current = null;
    setHoverStyle(null);
    if (tooltipRef.current) tooltipRef.current.style.display = 'none';
  }, [setHoverStyle]);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    isOrbitingRef.current = true;
    isDraggingRef.current = false;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
    pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
    canvasRef.current!.style.cursor = 'grabbing';
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    isOrbitingRef.current = false;
    canvasRef.current!.style.cursor = 'grab';

    const totalMove = Math.abs(e.clientX - pointerDownPosRef.current.x)
      + Math.abs(e.clientY - pointerDownPosRef.current.y);

    // Click (not drag)
    if (totalMove < 6 && !camAnimRef.current?.active) {
      const camera = cameraRef.current;
      if (!camera) return;
      pointer.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      );
      raycaster.current.setFromCamera(pointer.current, camera);
      const hits = raycaster.current.intersectObjects(raycastMeshesRef.current, false);
      if (hits.length > 0) {
        const compId = hits[0].object.userData.componentId as string | undefined;
        if (compId) {
          const meta = PCB_COMPONENTS.find((c) => c.id === compId);
          if (meta) triggerOpen(meta);
        }
      }
    }
  }, [triggerOpen]);

  const handleWheel = useCallback((e: React.WheelEvent<HTMLCanvasElement>) => {
    if (camAnimRef.current?.active) return;
    orbitRadiusRef.current = Math.max(1.5, Math.min(28, orbitRadiusRef.current + e.deltaY * 0.01));
    const r = orbitRadiusRef.current;
    const { theta, phi } = orbitAnglesRef.current;
    const tgt = orbitTargetRef.current;
    const cam = cameraRef.current;
    if (!cam) return;
    cam.position.set(
      tgt.x + r * Math.sin(phi) * Math.sin(theta),
      tgt.y + r * Math.cos(phi),
      tgt.z + r * Math.sin(phi) * Math.cos(theta),
    );
    cam.lookAt(tgt);
  }, []);

  // Touch support
  const lastTouchDist = useRef<number | null>(null);
  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1) {
      isOrbitingRef.current = true;
      isDraggingRef.current = false;
      prevPointerRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      pointerDownPosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      lastTouchDist.current = Math.sqrt(dx * dx + dy * dy);
    }
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (e.touches.length === 1 && isOrbitingRef.current && !camAnimRef.current?.active) {
      const dx = e.touches[0].clientX - prevPointerRef.current.x;
      const dy = e.touches[0].clientY - prevPointerRef.current.y;
      prevPointerRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      orbitAnglesRef.current.theta -= dx * 0.008;
      orbitAnglesRef.current.phi = Math.max(0.15, Math.min(Math.PI / 2.1, orbitAnglesRef.current.phi + dy * 0.006));
      const r = orbitRadiusRef.current;
      const { theta, phi } = orbitAnglesRef.current;
      const tgt = orbitTargetRef.current;
      const cam = cameraRef.current;
      if (cam) {
        cam.position.set(tgt.x + r * Math.sin(phi) * Math.sin(theta), tgt.y + r * Math.cos(phi), tgt.z + r * Math.sin(phi) * Math.cos(theta));
        cam.lookAt(tgt);
      }
      isDraggingRef.current = true;
    }
    if (e.touches.length === 2 && lastTouchDist.current !== null) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      orbitRadiusRef.current = Math.max(1.5, Math.min(28, orbitRadiusRef.current - (dist - lastTouchDist.current) * 0.04));
      lastTouchDist.current = dist;
      const r = orbitRadiusRef.current;
      const { theta, phi } = orbitAnglesRef.current;
      const tgt = orbitTargetRef.current;
      const cam = cameraRef.current;
      if (cam) {
        cam.position.set(tgt.x + r * Math.sin(phi) * Math.sin(theta), tgt.y + r * Math.cos(phi), tgt.z + r * Math.sin(phi) * Math.cos(theta));
        cam.lookAt(tgt);
      }
    }
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 0) {
      isOrbitingRef.current = false;
      lastTouchDist.current = null;
      const totalMove = Math.abs(e.changedTouches[0].clientX - pointerDownPosRef.current.x) + Math.abs(e.changedTouches[0].clientY - pointerDownPosRef.current.y);
      if (totalMove < 10 && !camAnimRef.current?.active) {
        const camera = cameraRef.current;
        if (!camera) return;
        pointer.current.set(
          (e.changedTouches[0].clientX / window.innerWidth) * 2 - 1,
          -(e.changedTouches[0].clientY / window.innerHeight) * 2 + 1,
        );
        raycaster.current.setFromCamera(pointer.current, camera);
        const hits = raycaster.current.intersectObjects(raycastMeshesRef.current, false);
        if (hits.length > 0) {
          const compId = hits[0].object.userData.componentId as string | undefined;
          if (compId) {
            const meta = PCB_COMPONENTS.find((c) => c.id === compId);
            if (meta) triggerOpen(meta);
          }
        }
      }
    }
  }, [triggerOpen]);

  if (!active) return null;

  return (
    <div className={`pcb-world-container${activeSectionKey ? ' panel-open' : ''}`}>
      {/* Full-screen WebGL canvas */}
      <canvas
        ref={canvasRef}
        className="pcb-world-canvas"
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ cursor: 'grab' }}
      />

      {/* Hover tooltip */}
      <div ref={tooltipRef} className="pcb-tooltip" style={{ display: 'none' }} />

      {/* HUD: bottom-left label */}
      <div ref={hudLabelRef} className="pcb-hud-label">
        {activeSectionKey
          ? PCB_COMPONENTS.find((c) => c.sectionKey === activeSectionKey && c.isPrimaryNav)?.sectionTitle ?? 'PCB VIEW'
          : 'EXPLORE THE BOARD'}
      </div>

      {/* HUD: top-left identifier */}
      <div className="pcb-hud-ident">AG-ECE // REV 2.1</div>

      {/* HUD: bottom-right overview button */}
      {activeSectionKey && (
        <button className="pcb-hud-overview-btn" onClick={triggerClose}>
          ◉ OVERVIEW
        </button>
      )}

      {/* HUD: navigation pills (primary components) */}
      <nav className="pcb-hud-nav" aria-label="PCB sections">
        {PCB_COMPONENTS
          .filter((c) => c.isPrimaryNav)
          .map((meta) => (
            <button
              key={meta.id}
              className={`pcb-nav-pill${activeSectionKey === meta.sectionKey ? ' active' : ''}`}
              onClick={() => triggerOpen(meta)}
              title={meta.sectionTitle}
            >
              <span className="pcb-nav-pill-desig">{meta.designator}</span>
              <span className="pcb-nav-pill-label">{meta.shortNavLabel}</span>
            </button>
          ))}
      </nav>
    </div>
  );
};

export default PcbWorldScene;
