import * as THREE from "three";

export type PartKind = "gear" | "shaft" | "flange";
export type MaterialPreset = "steel" | "bronze" | "titanium" | "cad";

export interface BuiltPart {
  group: THREE.Group;
  update: (dt: number) => void;
  setMaterial: (preset: MaterialPreset) => void;
  dispose: () => void;
}

interface MaterialBundle {
  primary: THREE.MeshPhysicalMaterial;
  secondary: THREE.MeshPhysicalMaterial;
  accent: THREE.MeshPhysicalMaterial;
  bolt: THREE.MeshPhysicalMaterial;
  cadLine: THREE.LineBasicMaterial;
}

function createTurnedMetalTexture(): { roughnessMap: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512;
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");

  if (rCtx && bCtx) {
    const cx = size / 2;
    const cy = size / 2;
    rCtx.fillStyle = "#555555";
    rCtx.fillRect(0, 0, size, size);
    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, size, size);

    // Concentric CNC lathe-turned micro-grooves
    for (let r = 4; r < size * 0.72; r += 1.6) {
      const n = Math.sin(r * 1.9) * 18 + Math.cos(r * 0.43) * 12;
      const rv = Math.max(25, Math.min(180, Math.round(88 + n)));
      const bv = Math.max(40, Math.min(215, Math.round(128 + n * 1.4)));
      rCtx.strokeStyle = `rgb(${rv},${rv},${rv})`;
      rCtx.lineWidth = 1.1;
      rCtx.beginPath();
      rCtx.arc(cx, cy, r, 0, Math.PI * 2);
      rCtx.stroke();

      bCtx.strokeStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.lineWidth = 1;
      bCtx.beginPath();
      bCtx.arc(cx, cy, r, 0, Math.PI * 2);
      bCtx.stroke();
    }

    // Subtle anisotropic radial sheen bands
    for (let i = 0; i < 64; i++) {
      const angle = (i / 64) * Math.PI * 2;
      const alpha = 0.04 + (i % 3) * 0.015;
      rCtx.strokeStyle = `rgba(255,255,255,${alpha})`;
      rCtx.lineWidth = 4;
      rCtx.beginPath();
      rCtx.moveTo(cx, cy);
      rCtx.lineTo(cx + Math.cos(angle) * size, cy + Math.sin(angle) * size);
      rCtx.stroke();
    }
  }

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { roughnessMap, bumpMap };
}

function createMaterials(textures: {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}): MaterialBundle {
  const primary = new THREE.MeshPhysicalMaterial({
    color: 0xdbe4ee,
    metalness: 0.96,
    roughness: 0.24,
    roughnessMap: textures.roughnessMap,
    bumpMap: textures.bumpMap,
    bumpScale: 0.004,
    clearcoat: 0.35,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.55,
  });

  const secondary = new THREE.MeshPhysicalMaterial({
    color: 0x94a3b8,
    metalness: 0.94,
    roughness: 0.3,
    roughnessMap: textures.roughnessMap,
    bumpMap: textures.bumpMap,
    bumpScale: 0.003,
    clearcoat: 0.25,
    clearcoatRoughness: 0.22,
    envMapIntensity: 1.35,
  });

  const accent = new THREE.MeshPhysicalMaterial({
    color: 0xe0823d,
    metalness: 0.92,
    roughness: 0.22,
    roughnessMap: textures.roughnessMap,
    clearcoat: 0.4,
    clearcoatRoughness: 0.15,
    envMapIntensity: 1.6,
  });

  const bolt = new THREE.MeshPhysicalMaterial({
    color: 0x26303f,
    metalness: 0.92,
    roughness: 0.34,
    clearcoat: 0.2,
    envMapIntensity: 1.2,
  });

  const cadLine = new THREE.LineBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.85,
  });

  return { primary, secondary, accent, bolt, cadLine };
}

function applyPreset(
  mats: MaterialBundle,
  cadLines: THREE.LineSegments[],
  preset: MaterialPreset
): void {
  const isCad = preset === "cad";
  for (const line of cadLines) {
    line.visible = isCad;
  }

  if (preset === "steel") {
    mats.primary.color.setHex(0xdce5f0);
    mats.primary.metalness = 0.96;
    mats.primary.roughness = 0.22;
    mats.primary.opacity = 1;
    mats.primary.transparent = false;

    mats.secondary.color.setHex(0x8e9fb3);
    mats.secondary.metalness = 0.94;
    mats.secondary.roughness = 0.3;
    mats.secondary.opacity = 1;
    mats.secondary.transparent = false;

    mats.accent.color.setHex(0xe0823d);
    mats.accent.metalness = 0.93;
    mats.accent.roughness = 0.2;
    mats.accent.opacity = 1;
    mats.accent.transparent = false;

    mats.bolt.color.setHex(0x283344);
    mats.bolt.opacity = 1;
    mats.bolt.transparent = false;
  } else if (preset === "bronze") {
    mats.primary.color.setHex(0xd99b4e);
    mats.primary.metalness = 0.95;
    mats.primary.roughness = 0.23;
    mats.primary.opacity = 1;
    mats.primary.transparent = false;

    mats.secondary.color.setHex(0xb87634);
    mats.secondary.metalness = 0.93;
    mats.secondary.roughness = 0.28;
    mats.secondary.opacity = 1;
    mats.secondary.transparent = false;

    mats.accent.color.setHex(0xe2e8f0);
    mats.accent.metalness = 0.96;
    mats.accent.roughness = 0.18;
    mats.accent.opacity = 1;
    mats.accent.transparent = false;

    mats.bolt.color.setHex(0x2a241d);
    mats.bolt.opacity = 1;
    mats.bolt.transparent = false;
  } else if (preset === "titanium") {
    mats.primary.color.setHex(0x5b7ea6);
    mats.primary.metalness = 0.92;
    mats.primary.roughness = 0.25;
    mats.primary.opacity = 1;
    mats.primary.transparent = false;

    mats.secondary.color.setHex(0x364d68);
    mats.secondary.metalness = 0.9;
    mats.secondary.roughness = 0.32;
    mats.secondary.opacity = 1;
    mats.secondary.transparent = false;

    mats.accent.color.setHex(0x38bdf8);
    mats.accent.metalness = 0.88;
    mats.accent.roughness = 0.18;
    mats.accent.opacity = 1;
    mats.accent.transparent = false;

    mats.bolt.color.setHex(0xdbe4ee);
    mats.bolt.opacity = 1;
    mats.bolt.transparent = false;
  } else {
    // CAD blueprint inspection mode
    mats.primary.color.setHex(0x0c243d);
    mats.primary.metalness = 0.25;
    mats.primary.roughness = 0.6;
    mats.primary.opacity = 0.32;
    mats.primary.transparent = true;

    mats.secondary.color.setHex(0x0f2f52);
    mats.secondary.metalness = 0.2;
    mats.secondary.roughness = 0.65;
    mats.secondary.opacity = 0.26;
    mats.secondary.transparent = true;

    mats.accent.color.setHex(0xe0823d);
    mats.accent.metalness = 0.3;
    mats.accent.roughness = 0.45;
    mats.accent.opacity = 0.55;
    mats.accent.transparent = true;

    mats.bolt.color.setHex(0x38bdf8);
    mats.bolt.opacity = 0.45;
    mats.bolt.transparent = true;
  }

  mats.primary.needsUpdate = true;
  mats.secondary.needsUpdate = true;
  mats.accent.needsUpdate = true;
  mats.bolt.needsUpdate = true;
}

function attachCadEdges(
  mesh: THREE.Mesh,
  cadMaterial: THREE.LineBasicMaterial,
  cadLines: THREE.LineSegments[],
  thresholdAngle = 22
): void {
  const edges = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
  const segs = new THREE.LineSegments(edges, cadMaterial);
  segs.visible = false;
  mesh.add(segs);
  cadLines.push(segs);
}

/**
 * Generates a mathematically accurate 20° pressure-angle involute gear 2D profile
 * with optional DIN 6885 keyway bore and weight-relief pockets.
 */
function createInvoluteGearShape(
  teeth: number,
  moduleSize: number,
  boreRadius: number,
  withKeyway: boolean,
  reliefPockets: number
): THREE.Shape {
  const pressureAngle = (20 * Math.PI) / 180;
  const pitchR = (moduleSize * teeth) / 2;
  const baseR = pitchR * Math.cos(pressureAngle);
  const outerR = pitchR + moduleSize * 0.96;
  const rootR = Math.max(boreRadius + moduleSize * 0.9, pitchR - moduleSize * 1.2);

  // Involute function inv(alpha) = tan(alpha) - alpha
  const invAlpha = Math.tan(pressureAngle) - pressureAngle;
  // Half angular tooth thickness at pitch circle (slight backlash for crisp meshing)
  const halfPitchAngle = Math.PI / (2 * teeth) - 0.008;
  const halfBaseAngle = halfPitchAngle + invAlpha;

  const tMax = Math.sqrt(Math.max(0.001, (outerR / baseR) ** 2 - 1));
  const tMin = rootR > baseR ? Math.sqrt((rootR / baseR) ** 2 - 1) : 0;

  const shape = new THREE.Shape();
  const steps = 6;
  let started = false;

  const pushPt = (x: number, y: number) => {
    if (!started) {
      shape.moveTo(x, y);
      started = true;
    } else {
      shape.lineTo(x, y);
    }
  };

  for (let i = 0; i < teeth; i++) {
    const toothCenter = (i / teeth) * Math.PI * 2;
    const flankStart = toothCenter - halfBaseAngle;
    const flankEnd = toothCenter + halfBaseAngle;

    // Root fillet before rising involute flank
    const rootPreAngle = flankStart - Math.PI / (teeth * 5.2);
    pushPt(Math.cos(rootPreAngle) * rootR, Math.sin(rootPreAngle) * rootR);

    if (rootR < baseR) {
      pushPt(Math.cos(flankStart) * rootR, Math.sin(flankStart) * rootR);
    }

    // Rising involute flank
    for (let s = 0; s <= steps; s++) {
      const t = tMin + (tMax - tMin) * (s / steps);
      const r = baseR * Math.sqrt(1 + t * t);
      const phi = t - Math.atan(t);
      const a = flankStart + phi;
      pushPt(Math.cos(a) * r, Math.sin(a) * r);
    }

    // Falling involute flank (mirror)
    for (let s = steps; s >= 0; s--) {
      const t = tMin + (tMax - tMin) * (s / steps);
      const r = baseR * Math.sqrt(1 + t * t);
      const phi = t - Math.atan(t);
      const a = flankEnd - phi;
      pushPt(Math.cos(a) * r, Math.sin(a) * r);
    }

    if (rootR < baseR) {
      pushPt(Math.cos(flankEnd) * rootR, Math.sin(flankEnd) * rootR);
    }

    const rootPostAngle = flankEnd + Math.PI / (teeth * 5.2);
    pushPt(Math.cos(rootPostAngle) * rootR, Math.sin(rootPostAngle) * rootR);
  }
  shape.closePath();

  // Central bore with DIN 6885 keyway slot
  const bore = new THREE.Path();
  if (withKeyway) {
    const kwHalfW = boreRadius * 0.24;
    const kwDepth = boreRadius * 0.26;
    const kwAngle = Math.asin(kwHalfW / boreRadius);
    const startA = Math.PI / 2 + kwAngle;
    const endA = Math.PI * 2 + Math.PI / 2 - kwAngle;
    bore.absarc(0, 0, boreRadius, startA, endA, false);
    bore.lineTo(kwHalfW, boreRadius + kwDepth);
    bore.lineTo(-kwHalfW, boreRadius + kwDepth);
    bore.closePath();
  } else {
    bore.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
  }
  shape.holes.push(bore);

  // Weight-relief milled web holes
  if (reliefPockets > 0) {
    const pocketOrbit = pitchR * 0.57;
    const pocketR = pitchR * 0.145;
    for (let k = 0; k < reliefPockets; k++) {
      const a = (k / reliefPockets) * Math.PI * 2;
      const hole = new THREE.Path();
      hole.absarc(Math.cos(a) * pocketOrbit, Math.sin(a) * pocketOrbit, pocketR, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    }
  }

  return shape;
}

function buildGearAssembly(mats: MaterialBundle): BuiltPart {
  const root = new THREE.Group();
  const cadLines: THREE.LineSegments[] = [];

  const moduleSize = 0.095;
  const mainTeeth = 24;
  const pinionTeeth = 12;
  const pitchR1 = (moduleSize * mainTeeth) / 2; // 1.14
  const pitchR2 = (moduleSize * pinionTeeth) / 2; // 0.57
  const centerDist = pitchR1 + pitchR2 + 0.012;

  // Main 24-tooth precision involute gear
  const mainGroup = new THREE.Group();
  mainGroup.position.set(-0.46, 0, 0);

  const mainShape = createInvoluteGearShape(mainTeeth, moduleSize, 0.28, true, 6);
  const mainGeo = new THREE.ExtrudeGeometry(mainShape, {
    depth: 0.3,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.022,
    bevelSegments: 4,
    curveSegments: 16,
  });
  mainGeo.center();
  const mainMesh = new THREE.Mesh(mainGeo, mats.primary);
  attachCadEdges(mainMesh, mats.cadLine, cadLines, 24);
  mainGroup.add(mainMesh);

  // Raised hollow machined hub boss preserving the DIN 6885 keyway bore
  const hubShape = new THREE.Shape();
  hubShape.absarc(0, 0, 0.47, 0, Math.PI * 2, false);
  const hubBore = new THREE.Path();
  const kwHalfW = 0.28 * 0.24;
  const kwDepth = 0.28 * 0.26;
  const kwAngle = Math.asin(kwHalfW / 0.28);
  hubBore.absarc(0, 0, 0.28, Math.PI / 2 + kwAngle, Math.PI * 2 + Math.PI / 2 - kwAngle, false);
  hubBore.lineTo(kwHalfW, 0.28 + kwDepth);
  hubBore.lineTo(-kwHalfW, 0.28 + kwDepth);
  hubBore.closePath();
  hubShape.holes.push(hubBore);
  const hubGeo = new THREE.ExtrudeGeometry(hubShape, {
    depth: 0.44,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.018,
    bevelSegments: 3,
    curveSegments: 48,
  });
  hubGeo.center();
  const hubMesh = new THREE.Mesh(hubGeo, mats.secondary);
  attachCadEdges(hubMesh, mats.cadLine, cadLines, 28);
  mainGroup.add(hubMesh);

  // Precision bore sleeve inner ring
  const sleeveGeo = new THREE.TorusGeometry(0.36, 0.026, 16, 48);
  const frontRing = new THREE.Mesh(sleeveGeo, mats.accent);
  frontRing.position.z = 0.24;
  mainGroup.add(frontRing);
  const backRing = new THREE.Mesh(sleeveGeo, mats.accent);
  backRing.position.z = -0.24;
  mainGroup.add(backRing);

  // Outer machined face track ring
  const faceTrackGeo = new THREE.TorusGeometry(0.92, 0.018, 12, 64);
  const faceTrackF = new THREE.Mesh(faceTrackGeo, mats.secondary);
  faceTrackF.position.z = 0.175;
  mainGroup.add(faceTrackF);
  const faceTrackB = new THREE.Mesh(faceTrackGeo, mats.secondary);
  faceTrackB.position.z = -0.175;
  mainGroup.add(faceTrackB);

  // 6 counterbored M6 socket-head cap bolts on the hub bolt circle
  const boltGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.54, 12);
  boltGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = new THREE.Mesh(boltGeo, mats.bolt);
    bolt.position.set(Math.cos(a) * 0.37, Math.sin(a) * 0.37, 0);
    mainGroup.add(bolt);
  }

  root.add(mainGroup);

  // Meshing 12-tooth involute pinion gear
  const pinionGroup = new THREE.Group();
  pinionGroup.position.set(-0.46 + centerDist, 0, 0);
  // Align teeth into the valley of the main gear
  pinionGroup.rotation.z = Math.PI / pinionTeeth;

  const pinionShape = createInvoluteGearShape(pinionTeeth, moduleSize, 0.16, true, 0);
  const pinionGeo = new THREE.ExtrudeGeometry(pinionShape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.018,
    bevelSegments: 4,
    curveSegments: 16,
  });
  pinionGeo.center();
  const pinionMesh = new THREE.Mesh(pinionGeo, mats.primary);
  attachCadEdges(pinionMesh, mats.cadLine, cadLines, 24);
  pinionGroup.add(pinionMesh);

  // Stepped CNC-turned pinion drive shaft
  const pinShaftGeo = new THREE.CylinderGeometry(0.155, 0.155, 1.15, 36);
  pinShaftGeo.rotateX(Math.PI / 2);
  const pinShaft = new THREE.Mesh(pinShaftGeo, mats.secondary);
  attachCadEdges(pinShaft, mats.cadLine, cadLines, 30);
  pinionGroup.add(pinShaft);

  // Pinion accent retaining collar
  const pinCollarGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.1, 32);
  pinCollarGeo.rotateX(Math.PI / 2);
  const pinCollarF = new THREE.Mesh(pinCollarGeo, mats.accent);
  pinCollarF.position.z = 0.24;
  pinionGroup.add(pinCollarF);

  const pinCollarB = new THREE.Mesh(pinCollarGeo, mats.accent);
  pinCollarB.position.z = -0.24;
  pinionGroup.add(pinCollarB);

  root.add(pinionGroup);

  // Slight dramatic 3/4 showcase tilt
  root.rotation.set(-0.22, 0.32, 0.08);

  return {
    group: root,
    update: (dt: number) => {
      const omega = 0.48 * dt;
      mainGroup.rotation.z += omega;
      pinionGroup.rotation.z -= omega * (mainTeeth / pinionTeeth);
    },
    setMaterial: (preset: MaterialPreset) => applyPreset(mats, cadLines, preset),
    dispose: () => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
      });
    },
  };
}

function buildShaftAssembly(mats: MaterialBundle): BuiltPart {
  const root = new THREE.Group();
  const shaftSpin = new THREE.Group();
  const cadLines: THREE.LineSegments[] = [];

  // Multi-step CNC lathe profile via LatheGeometry
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -1.55),
    new THREE.Vector2(0.18, -1.55),
    new THREE.Vector2(0.23, -1.48),
    new THREE.Vector2(0.23, -1.05),
    // Undercut relief groove
    new THREE.Vector2(0.19, -1.03),
    new THREE.Vector2(0.19, -0.97),
    new THREE.Vector2(0.32, -0.95),
    new THREE.Vector2(0.34, -0.91),
    new THREE.Vector2(0.34, -0.36),
    // Center thrust flange
    new THREE.Vector2(0.56, -0.33),
    new THREE.Vector2(0.58, -0.29),
    new THREE.Vector2(0.58, -0.06),
    new THREE.Vector2(0.56, -0.02),
    new THREE.Vector2(0.38, 0.0),
    new THREE.Vector2(0.38, 0.68),
    // Circlip groove
    new THREE.Vector2(0.33, 0.7),
    new THREE.Vector2(0.33, 0.76),
    new THREE.Vector2(0.38, 0.78),
    new THREE.Vector2(0.38, 0.96),
    // Threaded section shoulder
    new THREE.Vector2(0.27, 1.0),
    new THREE.Vector2(0.27, 1.48),
    new THREE.Vector2(0.21, 1.55),
    new THREE.Vector2(0.0, 1.55),
  ];

  const latheGeo = new THREE.LatheGeometry(pts, 64);
  latheGeo.rotateZ(-Math.PI / 2);
  const shaftMesh = new THREE.Mesh(latheGeo, mats.primary);
  attachCadEdges(shaftMesh, mats.cadLine, cadLines, 26);
  shaftSpin.add(shaftMesh);

  // Precision machined external thread rings on the right journal
  const threadRingGeo = new THREE.TorusGeometry(0.272, 0.016, 10, 48);
  threadRingGeo.rotateY(Math.PI / 2);
  for (let i = 0; i < 9; i++) {
    const ring = new THREE.Mesh(threadRingGeo, mats.secondary);
    ring.position.x = 1.04 + i * 0.048;
    shaftSpin.add(ring);
  }

  // Machined bronze bearing bushing mounted on central journal
  const bushingGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.44, 48, 1, false);
  bushingGeo.rotateZ(Math.PI / 2);
  const bushing = new THREE.Mesh(bushingGeo, mats.accent);
  bushing.position.x = 0.34;
  attachCadEdges(bushing, mats.cadLine, cadLines, 26);
  shaftSpin.add(bushing);

  // 6 flange mounting holes / bolts on thrust flange
  const flangeBoltGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.34, 12);
  flangeBoltGeo.rotateZ(Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const b = new THREE.Mesh(flangeBoltGeo, mats.bolt);
    b.position.set(-0.175, Math.cos(a) * 0.46, Math.sin(a) * 0.46);
    shaftSpin.add(b);
  }

  // Machined DIN keyway insert on left drive journal
  const keyGeo = new THREE.BoxGeometry(0.48, 0.075, 0.075);
  const keyMesh = new THREE.Mesh(keyGeo, mats.bolt);
  keyMesh.position.set(-0.66, 0.335, 0);
  shaftSpin.add(keyMesh);

  root.add(shaftSpin);
  root.rotation.set(0.28, -0.36, 0.14);

  return {
    group: root,
    update: (dt: number) => {
      shaftSpin.rotation.x += 0.65 * dt;
    },
    setMaterial: (preset: MaterialPreset) => applyPreset(mats, cadLines, preset),
    dispose: () => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
      });
    },
  };
}

function buildFlangeAssembly(mats: MaterialBundle): BuiltPart {
  const root = new THREE.Group();
  const housing = new THREE.Group();
  const cadLines: THREE.LineSegments[] = [];

  // Octagonal chamfered CNC-milled outer housing plate
  const outer = new THREE.Shape();
  const sides = 8;
  const radius = 1.24;
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    if (i === 0) outer.moveTo(x, y);
    else outer.lineTo(x, y);
  }
  outer.closePath();

  // Central H7 precision bore
  const bore = new THREE.Path();
  bore.absarc(0, 0, 0.42, 0, Math.PI * 2, true);
  outer.holes.push(bore);

  // 8 bolt-circle mounting holes
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const h = new THREE.Path();
    h.absarc(Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0.085, 0, Math.PI * 2, true);
    outer.holes.push(h);
  }

  const plateGeo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  plateGeo.center();
  const plateMesh = new THREE.Mesh(plateGeo, mats.primary);
  attachCadEdges(plateMesh, mats.cadLine, cadLines, 24);
  housing.add(plateMesh);

  // Raised milled bearing tower collar
  const towerShape = new THREE.Shape();
  towerShape.absarc(0, 0, 0.68, 0, Math.PI * 2, false);
  const towerHole = new THREE.Path();
  towerHole.absarc(0, 0, 0.44, 0, Math.PI * 2, true);
  towerShape.holes.push(towerHole);

  const towerGeo = new THREE.ExtrudeGeometry(towerShape, {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 48,
  });
  towerGeo.center();
  const towerMesh = new THREE.Mesh(towerGeo, mats.secondary);
  towerMesh.position.z = 0.24;
  attachCadEdges(towerMesh, mats.cadLine, cadLines, 26);
  housing.add(towerMesh);

  // Machined copper/bronze precision seal ring inside the bore
  const sealGeo = new THREE.TorusGeometry(0.45, 0.034, 16, 56);
  const sealMesh = new THREE.Mesh(sealGeo, mats.accent);
  sealMesh.position.z = 0.46;
  housing.add(sealMesh);

  // 8 precision socket bolts around the bolt circle
  const capBoltGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.46, 12);
  capBoltGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const bolt = new THREE.Mesh(capBoltGeo, mats.bolt);
    bolt.position.set(Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0.05);
    housing.add(bolt);
  }

  // 4 radial hydraulic port bosses with hex collars
  const portGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.28, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const port = new THREE.Mesh(portGeo, mats.accent);
    port.position.set(Math.cos(a) * 1.24, Math.sin(a) * 1.24, 0);
    port.rotation.z = a - Math.PI / 2;
    attachCadEdges(port, mats.cadLine, cadLines, 24);
    housing.add(port);
  }

  root.add(housing);
  root.rotation.set(-0.34, 0.35, 0.12);

  return {
    group: root,
    update: (dt: number) => {
      housing.rotation.z += 0.32 * dt;
    },
    setMaterial: (preset: MaterialPreset) => applyPreset(mats, cadLines, preset),
    dispose: () => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
      });
    },
  };
}

export function createCncPartFactory() {
  const textures = createTurnedMetalTexture();
  const mats = createMaterials(textures);

  return {
    build(kind: PartKind, preset: MaterialPreset): BuiltPart {
      let built: BuiltPart;
      if (kind === "gear") built = buildGearAssembly(mats);
      else if (kind === "shaft") built = buildShaftAssembly(mats);
      else built = buildFlangeAssembly(mats);
      built.setMaterial(preset);
      return built;
    },
    disposeAll() {
      textures.roughnessMap.dispose();
      textures.bumpMap.dispose();
      mats.primary.dispose();
      mats.secondary.dispose();
      mats.accent.dispose();
      mats.bolt.dispose();
      mats.cadLine.dispose();
    },
  };
}
