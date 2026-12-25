import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import {
  createCncPartFactory,
  type BuiltPart,
  type MaterialPreset,
  type PartKind,
} from "../three/cncParts";
import { UI, type Locale } from "../data/content";

interface CncViewport3DProps {
  locale: Locale;
  isLight: boolean;
}

const PART_KEYS: PartKind[] = ["gear", "shaft", "flange"];
const MATERIAL_KEYS: { id: MaterialPreset; swatch: string }[] = [
  { id: "steel", swatch: "linear-gradient(135deg, #f8fafc 0%, #94a3b8 55%, #475569 100%)" },
  { id: "bronze", swatch: "linear-gradient(135deg, #fcd34d 0%, #d97736 55%, #78350f 100%)" },
  { id: "titanium", swatch: "linear-gradient(135deg, #93c5fd 0%, #4f759b 55%, #1e293b 100%)" },
  { id: "cad", swatch: "linear-gradient(135deg, #38bdf8 0%, #0369a1 55%, #082f49 100%)" },
];

export function CncViewport3D({ locale, isLight }: CncViewport3DProps) {
  const copy = UI[locale].studio;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [part, setPart] = useState<PartKind>("gear");
  const [material, setMaterial] = useState<MaterialPreset>("steel");
  const [playing, setPlaying] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const playingRef = useRef(playing);
  playingRef.current = playing;

  const sceneApiRef = useRef<{
    setPart: (k: PartKind, m: MaterialPreset) => void;
    setMaterial: (m: MaterialPreset) => void;
    resetView: () => void;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0.35, 0.45, 5.1);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = false; // Never hijack page scroll
    controls.minPolarAngle = Math.PI * 0.15;
    controls.maxPolarAngle = Math.PI * 0.85;

    // 3-point precision studio lighting (warm copper rim + cool cyan fill + crisp white key)
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4.5, 5.5, 6.0);
    scene.add(keyLight);

    const copperRim = new THREE.DirectionalLight(0xe0823d, 2.2);
    copperRim.position.set(-5.0, -2.5, 3.0);
    scene.add(copperRim);

    const cyanFill = new THREE.DirectionalLight(0x38bdf8, 1.5);
    cyanFill.position.set(2.5, -4.0, -4.5);
    scene.add(cyanFill);

    const ambient = new THREE.AmbientLight(0xdbeafe, 0.35);
    scene.add(ambient);

    const factory = createCncPartFactory();
    let currentPart: BuiltPart | null = null;

    const mountPart = (kind: PartKind, preset: MaterialPreset) => {
      if (currentPart) {
        scene.remove(currentPart.group);
        currentPart.dispose();
      }
      currentPart = factory.build(kind, preset);
      scene.add(currentPart.group);
    };

    mountPart("gear", "steel");

    sceneApiRef.current = {
      setPart: (k, m) => mountPart(k, m),
      setMaterial: (m) => currentPart?.setMaterial(m),
      resetView: () => {
        camera.position.set(0.35, 0.45, 5.1);
        controls.target.set(0, 0, 0);
        controls.update();
      },
    };

    const resize = () => {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let last = performance.now();
    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (playingRef.current && currentPart) {
        currentPart.update(dt);
      }
      controls.update();
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      if (currentPart) {
        scene.remove(currentPart.group);
        currentPart.dispose();
      }
      factory.disposeAll();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      sceneApiRef.current = null;
    };
  }, []);

  const handlePartChange = (nextPart: PartKind) => {
    setPart(nextPart);
    sceneApiRef.current?.setPart(nextPart, material);
  };

  const handleMaterialChange = (nextMat: MaterialPreset) => {
    setMaterial(nextMat);
    sceneApiRef.current?.setMaterial(nextMat);
  };

  const activePartCopy = copy.parts[part];

  return (
    <div
      id="studio-3d"
      className="relative flex flex-col overflow-hidden rounded-3xl border border-hairline bg-surface shadow-2xl"
    >
      {/* Top technical header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#E0823D] shadow-[0_0_8px_#E0823D]" />
          <span className="font-mono-tech text-[11px] font-medium uppercase tracking-widest text-secondary">
            {copy.label}
          </span>
        </div>

        {/* Part switcher tabs */}
        <div className="flex items-center gap-1 rounded-full border border-hairline bg-elevated p-1">
          {PART_KEYS.map((key) => {
            const active = part === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handlePartChange(key)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#E0823D] text-slate-950 shadow-sm"
                    : "text-secondary hover:text-primary"
                }`}
              >
                {copy.parts[key].short}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D WebGL Canvas Stage */}
      <div
        className={`relative h-[340px] w-full sm:h-[410px] lg:h-[440px] ${
          isLight
            ? "bg-[radial-gradient(circle_at_50%_45%,rgba(226,232,240,0.85)_0%,rgba(248,250,252,1)_78%)]"
            : "bg-[radial-gradient(circle_at_50%_45%,rgba(30,41,59,0.72)_0%,rgba(7,10,15,0.98)_78%)]"
        }`}
      >
        {/* Subtle blueprint corner ticks */}
        <div className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-hairline/60" />

        {/* Technical HUD top-left */}
        <div className="pointer-events-none absolute left-5 top-5 z-10 flex flex-col gap-1">
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-cyan-tech">
            {activePartCopy.hud}
          </span>
        </div>

        {/* Orbit / Play / Reset controls top-right */}
        <div className="absolute right-5 top-5 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? copy.pause : copy.play}
            title={playing ? copy.pause : copy.play}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-glass text-primary transition hover:border-[#E0823D] cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => sceneApiRef.current?.resetView()}
            aria-label={copy.reset}
            title={copy.reset}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-glass text-primary transition hover:border-[#E0823D] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {webglError ? (
          <div className="flex h-full items-center justify-center p-6 text-center text-sm text-secondary">
            WebGL 3D preview unavailable in this browser.
          </div>
        ) : (
          <div
            ref={containerRef}
            className="h-full w-full cursor-grab active:cursor-grabbing"
            aria-label={activePartCopy.name}
          />
        )}

        {/* Drag hint bottom-right */}
        <div className="pointer-events-none absolute bottom-4 right-5 z-10 hidden items-center gap-1.5 rounded-full border border-hairline bg-glass px-3 py-1 text-[11px] text-secondary sm:flex">
          <Sparkles className="h-3 w-3 text-[#E0823D]" />
          <span>{copy.dragHint}</span>
        </div>
      </div>

      {/* Bottom control deck: part description + material finish switcher */}
      <div className="flex flex-col gap-3 border-t border-hairline bg-elevated/60 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-display text-sm font-semibold text-primary">{activePartCopy.name}</p>
            <p className="text-xs text-secondary">{activePartCopy.desc}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {MATERIAL_KEYS.map(({ id, swatch }) => {
            const active = material === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleMaterialChange(id)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "border-[#E0823D] bg-[#E0823D]/15 text-primary shadow-sm"
                    : "border-hairline bg-surface text-secondary hover:border-strong hover:text-primary"
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-white/25"
                  style={{ background: swatch }}
                />
                <span>{copy.materials[id]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
