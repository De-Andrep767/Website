import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { INDUSTRY_NICHES } from '../data/agencyData';
import { NicheId } from '../types';

export interface CrystalHeroSceneProps {
  selectedNiche: NicheId;
  onSelectNiche: (niche: NicheId) => void;
  reducedMotion?: boolean;
}

// Module-scope reusable math helpers (zero GC inside useFrame)
const _tempVec3 = new THREE.Vector3();
const _tempColor = new THREE.Color();
const _accentColor = new THREE.Color();

// Map each niche to a rotational Y target so the chosen facet turns gracefully toward the viewer
const NICHE_ANGLES: Record<NicheId, number> = {
  travel: 0,
  beauty: -Math.PI / 2,
  fashion: Math.PI,
  lifestyle: Math.PI / 2,
};

// Local anchor coordinates for the 4 selectable facet nodes around the central crystal
const FACET_ANCHORS: { id: NicheId; label: string; position: [number, number, number] }[] = [
  { id: 'travel', label: 'Travel', position: [0, 0.25, 1.02] },
  { id: 'beauty', label: 'Beauty', position: [1.02, 0.12, 0] },
  { id: 'fashion', label: 'Fashion', position: [0, 0.25, -1.02] },
  { id: 'lifestyle', label: 'Lifestyle', position: [-1.02, 0.12, 0] },
];

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function isWebGLAvailable(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function createDiamondPeakGeometry(
  radiusX: number,
  radiusZ: number,
  topHeight: number,
  crownY: number,
  bottomY: number,
  sides = 8
): THREE.BufferGeometry {
  const vertices: number[] = [];
  const top = [0, topHeight, 0];
  const bottom = [0, bottomY, 0];

  const upperRing: number[][] = [];
  const girdleRing: number[][] = [];

  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2 + Math.PI / sides;
    const nextOffset = (i / sides) * Math.PI * 2;
    upperRing.push([
      Math.sin(nextOffset) * radiusX * 0.62,
      crownY,
      Math.cos(nextOffset) * radiusZ * 0.62,
    ]);
    girdleRing.push([
      Math.sin(angle) * radiusX,
      crownY * 0.1,
      Math.cos(angle) * radiusZ,
    ]);
  }

  const pushTri = (a: number[], b: number[], c: number[]) => {
    vertices.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
  };

  for (let i = 0; i < sides; i++) {
    const next = (i + 1) % sides;
    // Crown star facets
    pushTri(top, upperRing[i], upperRing[next]);
    // Crown kite facets
    pushTri(upperRing[i], girdleRing[i], upperRing[next]);
    pushTri(upperRing[next], girdleRing[i], girdleRing[next]);
    // Pavilion facets tapering to base tip
    pushTri(girdleRing[i], bottom, girdleRing[next]);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  return geo;
}

function createSideShardGeometry(
  width: number,
  depth: number,
  topHeight: number,
  bottomY: number
): THREE.BufferGeometry {
  const geo = createDiamondPeakGeometry(width, depth, topHeight, topHeight * 0.35, bottomY, 6);
  return geo;
}

interface InnerSceneProps {
  selectedNiche: NicheId;
  onSelectNiche: (niche: NicheId) => void;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  dragStateRef: React.MutableRefObject<{
    isDragging: boolean;
    rotY: number;
    rotX: number;
    velY: number;
    pointerX: number;
    pointerY: number;
    lastUserDragAt: number;
  }>;
  labelRefs: React.MutableRefObject<Record<NicheId, HTMLButtonElement | null>>;
}

const StudioEnvironment: React.FC = () => {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();
    roomEnv.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  return null;
};

function createFourPointStarTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const c = size / 2;

  // Soft outer glow
  const glow = ctx.createRadialGradient(c, c, 0, c, c, c * 0.78);
  glow.addColorStop(0, 'rgba(255, 255, 255, 1)');
  glow.addColorStop(0.28, 'rgba(255, 255, 255, 0.65)');
  glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  // Crisp 4-point star silhouette
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(c, 2);
  ctx.lineTo(c + 5.5, c - 5.5);
  ctx.lineTo(size - 2, c);
  ctx.lineTo(c + 5.5, c + 5.5);
  ctx.lineTo(c, size - 2);
  ctx.lineTo(c - 5.5, c + 5.5);
  ctx.lineTo(2, c);
  ctx.lineTo(c - 5.5, c - 5.5);
  ctx.closePath();
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const DepthStars: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const farRef = useRef<THREE.Points>(null);
  const midRef = useRef<THREE.Points>(null);
  const nearRef = useRef<THREE.Points>(null);

  const starTexture = useMemo(() => createFourPointStarTexture(), []);

  const layers = useMemo(() => {
    const buildLayer = (count: number, spreadX: number, spreadY: number, zMin: number, zMax: number, seed: number) => {
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const s1 = Math.sin(seed + i * 12.9898) * 43758.5453;
        const s2 = Math.sin(seed + i * 78.233) * 43758.5453;
        const s3 = Math.sin(seed + i * 39.425) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const r2 = s2 - Math.floor(s2);
        const r3 = s3 - Math.floor(s3);
        positions[i * 3] = (r1 - 0.5) * spreadX;
        positions[i * 3 + 1] = (r2 - 0.5) * spreadY;
        positions[i * 3 + 2] = zMin + r3 * (zMax - zMin);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      return geo;
    };

    return {
      far: buildLayer(80, 15, 10, -10, -5.5, 1.3),
      mid: buildLayer(54, 10.5, 7.5, -5.5, -2.5, 7.9),
      near: buildLayer(28, 7, 5, -2.5, 1.2, 19.4),
    };
  }, []);

  useEffect(() => {
    return () => {
      layers.far.dispose();
      layers.mid.dispose();
      layers.near.dispose();
      starTexture?.dispose();
    };
  }, [layers, starTexture]);

  useFrame((state, rawDelta) => {
    if (reducedMotion) return;
    const dt = Math.min(rawDelta, 0.05);
    const px = state.pointer.x;
    const py = state.pointer.y;

    if (farRef.current) {
      farRef.current.position.x = THREE.MathUtils.damp(farRef.current.position.x, px * 0.14, 3, dt);
      farRef.current.position.y = THREE.MathUtils.damp(farRef.current.position.y, py * 0.1, 3, dt);
    }
    if (midRef.current) {
      midRef.current.position.x = THREE.MathUtils.damp(midRef.current.position.x, px * 0.28, 3, dt);
      midRef.current.position.y = THREE.MathUtils.damp(midRef.current.position.y, py * 0.22, 3, dt);
    }
    if (nearRef.current) {
      nearRef.current.position.x = THREE.MathUtils.damp(nearRef.current.position.x, px * 0.45, 3, dt);
      nearRef.current.position.y = THREE.MathUtils.damp(nearRef.current.position.y, py * 0.34, 3, dt);
    }
  });

  return (
    <group>
      <points ref={farRef} geometry={layers.far}>
        <pointsMaterial
          color="#FFFFFF"
          map={starTexture ?? undefined}
          size={0.18}
          transparent
          opacity={0.82}
          alphaTest={0.05}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <points ref={midRef} geometry={layers.mid}>
        <pointsMaterial
          color="#FFFFFF"
          map={starTexture ?? undefined}
          size={0.26}
          transparent
          opacity={0.92}
          alphaTest={0.05}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <points ref={nearRef} geometry={layers.near}>
        <pointsMaterial
          color="#FFFFFF"
          map={starTexture ?? undefined}
          size={0.34}
          transparent
          opacity={1}
          alphaTest={0.05}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
};

const CrystalFormation: React.FC<InnerSceneProps> = ({
  selectedNiche,
  onSelectNiche,
  isSoftwareGl,
  reducedMotion,
  dragStateRef,
  labelRefs,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const floatRef = useRef<THREE.Group>(null);
  const tintLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const outerMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const [hoveredFacet, setHoveredFacet] = useState<NicheId | null>(null);
  const { camera, size, invalidate } = useThree();

  const currentNiche = useMemo(
    () => INDUSTRY_NICHES.find((n) => n.id === selectedNiche) || INDUSTRY_NICHES[0],
    [selectedNiche]
  );

  // Build composite crystal logo geometries procedurally
  const geometries = useMemo(() => {
    const centralOuter = createDiamondPeakGeometry(1.06, 0.96, 1.85, 0.58, -1.05, 8);
    const centralCore = createDiamondPeakGeometry(0.56, 0.52, 1.12, 0.34, -0.58, 8);
    const centralEdges = new THREE.EdgesGeometry(centralOuter, 12);

    const leftPeak = createSideShardGeometry(0.46, 0.42, 0.95, -0.58);
    const leftEdges = new THREE.EdgesGeometry(leftPeak, 12);

    const rightPeak = createSideShardGeometry(0.48, 0.44, 1.02, -0.62);
    const rightEdges = new THREE.EdgesGeometry(rightPeak, 12);

    const arcCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.35, -1.18, 0.05),
      new THREE.Vector3(-1.2, -0.78, 0.14),
      new THREE.Vector3(0, -0.64, 0.18),
      new THREE.Vector3(1.2, -0.78, 0.14),
      new THREE.Vector3(2.35, -1.18, 0.05),
    ]);
    const horizonArc = new THREE.TubeGeometry(arcCurve, 44, 0.045, 10, false);

    // Subtle facet gem nodes for each of the 4 niches
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);

    return {
      centralOuter,
      centralCore,
      centralEdges,
      leftPeak,
      leftEdges,
      rightPeak,
      rightEdges,
      horizonArc,
      nodeGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  // Turn selected facet gently toward the viewer when button or facet is chosen
  useEffect(() => {
    const target = NICHE_ANGLES[selectedNiche];
    const current = dragStateRef.current.rotY;
    const diff = ((target - current + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    dragStateRef.current.rotY = current + diff;
    dragStateRef.current.velY = 0;
    dragStateRef.current.lastUserDragAt = 0;
    invalidate();
  }, [selectedNiche, dragStateRef, invalidate]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const drag = dragStateRef.current;

    // Gentle inertia after drag release
    if (!drag.isDragging) {
      drag.rotY += drag.velY * dt;
      drag.velY *= Math.exp(-5 * dt);
    }

    // Cursor tilt offsets
    const tiltX = reducedMotion ? 0 : drag.pointerY * 0.18;
    const tiltZ = reducedMotion ? 0 : -drag.pointerX * 0.09;

    if (groupRef.current) {
      const targetRotX = THREE.MathUtils.clamp(drag.rotX + tiltX, -0.45, 0.45);
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        drag.rotY + (reducedMotion ? 0 : drag.pointerX * 0.22),
        reducedMotion ? 20 : 5,
        dt
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        targetRotX,
        reducedMotion ? 20 : 5,
        dt
      );
      groupRef.current.rotation.z = THREE.MathUtils.damp(groupRef.current.rotation.z, tiltZ, 4, dt);
    }

    // Subtle float bobbing when motion is allowed
    if (floatRef.current) {
      const targetFloatY = reducedMotion ? 0.08 : Math.sin(state.clock.elapsedTime * 0.9) * 0.09 + 0.08;
      floatRef.current.position.y = THREE.MathUtils.damp(floatRef.current.position.y, targetFloatY, 3, dt);
    }

    // Smoothly tint light & crystal core to the active niche palette
    _tempColor.set(currentNiche.tintColor);
    _accentColor.set(currentNiche.accentColor);

    if (tintLightRef.current) {
      tintLightRef.current.color.lerp(_tempColor, Math.min(1, dt * 4));
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(_accentColor, Math.min(1, dt * 4));
    }
    if (coreMatRef.current) {
      coreMatRef.current.color.lerp(_tempColor, Math.min(1, dt * 3.5));
      coreMatRef.current.emissive.lerp(_tempColor, Math.min(1, dt * 3.5));
    }
    if (outerMatRef.current) {
      outerMatRef.current.attenuationColor.lerp(_tempColor, Math.min(1, dt * 3.5));
      outerMatRef.current.color.lerp(_accentColor, Math.min(1, dt * 2.5));
    }

    // Project the 4 facet anchors onto HTML overlay buttons so they track the 3D crystal smoothly
    if (groupRef.current) {
      groupRef.current.updateWorldMatrix(true, false);
      FACET_ANCHORS.forEach((facet) => {
        const el = labelRefs.current[facet.id];
        if (!el) return;
        _tempVec3.set(facet.position[0], facet.position[1], facet.position[2]);
        _tempVec3.applyMatrix4(groupRef.current!.matrixWorld);
        const isFrontFacing = _tempVec3.z > -0.35;
        _tempVec3.project(camera);
        const x = (_tempVec3.x * 0.5 + 0.5) * size.width;
        const y = (-_tempVec3.y * 0.5 + 0.5) * size.height;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        el.style.opacity = isFrontFacing || facet.id === selectedNiche ? '1' : '0.32';
        el.style.zIndex = facet.id === selectedNiche ? '12' : isFrontFacing ? '10' : '4';
      });
    }
  });

  return (
    <>
      <StudioEnvironment />
      <DepthStars reducedMotion={reducedMotion} />

      {/* Warm/cool balanced studio lighting rig */}
      <hemisphereLight args={['#E8F0F7', '#1B2D4F', 1.15]} />
      <directionalLight position={[4.5, 5.5, 5]} intensity={2.1} color="#ffffff" />
      <directionalLight ref={rimLightRef} position={[-5, 3, -3.5]} intensity={1.4} color="#A8C4D8" />
      <pointLight ref={tintLightRef} position={[1.2, 0.8, 2.8]} intensity={3.6} distance={9} color={currentNiche.tintColor} />
      <pointLight position={[-2.2, -1.2, 2.2]} intensity={1.4} distance={7} color="#D4A5B0" />

      <group ref={floatRef}>
        <group ref={groupRef} scale={0.96} position={[0, 0.12, 0]}>
          {/* Inner glowing faceted core */}
          <mesh geometry={geometries.centralCore}>
            <meshStandardMaterial
              ref={coreMatRef}
              color={currentNiche.tintColor}
              emissive={currentNiche.tintColor}
              emissiveIntensity={0.42}
              metalness={0.35}
              roughness={0.28}
              flatShading
            />
          </mesh>

          {/* Outer optical faceted glass central crystal */}
          <mesh geometry={geometries.centralOuter} renderOrder={2}>
            <meshPhysicalMaterial
              ref={outerMatRef}
              color={currentNiche.accentColor}
              metalness={0.05}
              roughness={0.06}
              transmission={isSoftwareGl ? 0 : 0.86}
              transparent
              opacity={isSoftwareGl ? 0.56 : 0.96}
              ior={1.62}
              thickness={1.45}
              attenuationColor={currentNiche.tintColor}
              attenuationDistance={2.2}
              clearcoat={1}
              clearcoatRoughness={0.06}
              iridescence={0.65}
              iridescenceIOR={1.35}
              envMapIntensity={1.55}
              depthWrite={!isSoftwareGl}
              flatShading
            />
          </mesh>

          {/* Crisp facet edges on central peak */}
          <lineSegments geometry={geometries.centralEdges} renderOrder={3}>
            <lineBasicMaterial color="#ffffff" transparent opacity={0.78} />
          </lineSegments>

          {/* Left flanking crystal mountain peak */}
          <group position={[-1.22, -0.34, -0.18]} rotation={[0.04, 0.25, 0.34]}>
            <mesh geometry={geometries.leftPeak}>
              <meshPhysicalMaterial
                color="#4A6B8A"
                metalness={0.22}
                roughness={0.14}
                transparent
                opacity={isSoftwareGl ? 0.78 : 0.9}
                clearcoat={1}
                clearcoatRoughness={0.08}
                envMapIntensity={1.3}
                flatShading
              />
            </mesh>
            <lineSegments geometry={geometries.leftEdges}>
              <lineBasicMaterial color="#E8F0F7" transparent opacity={0.5} />
            </lineSegments>
          </group>

          {/* Right flanking crystal mountain peak */}
          <group position={[1.22, -0.34, -0.18]} rotation={[0.04, -0.25, -0.34]}>
            <mesh geometry={geometries.rightPeak}>
              <meshPhysicalMaterial
                color="#A8C4D8"
                metalness={0.18}
                roughness={0.12}
                transparent
                opacity={isSoftwareGl ? 0.78 : 0.9}
                clearcoat={1}
                clearcoatRoughness={0.08}
                envMapIntensity={1.4}
                flatShading
              />
            </mesh>
            <lineSegments geometry={geometries.rightEdges}>
              <lineBasicMaterial color="#ffffff" transparent opacity={0.55} />
            </lineSegments>
          </group>

          {/* 4 interactive facet gem markers */}
          {FACET_ANCHORS.map((facet) => {
            const niche = INDUSTRY_NICHES.find((n) => n.id === facet.id)!;
            const isSelected = selectedNiche === facet.id;
            const isHovered = hoveredFacet === facet.id;
            return (
              <mesh
                key={facet.id}
                geometry={geometries.nodeGeo}
                position={facet.position}
                scale={isSelected ? 1.4 : isHovered ? 1.25 : 0.85}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectNiche(facet.id);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredFacet(facet.id);
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  setHoveredFacet(null);
                  document.body.style.cursor = 'auto';
                }}
                renderOrder={4}
              >
                <meshStandardMaterial
                  color={isSelected ? '#ffffff' : niche.accentColor}
                  emissive={niche.tintColor}
                  emissiveIntensity={isSelected ? 1.15 : isHovered ? 0.8 : 0.35}
                  metalness={0.2}
                  roughness={0.15}
                  flatShading
                />
              </mesh>
            );
          })}
        </group>

        {/* Curved horizon arc echoing the logo */}
        <mesh geometry={geometries.horizonArc} position={[0, -0.1, 0]}>
          <meshPhysicalMaterial
            color="#1B2D4F"
            metalness={0.85}
            roughness={0.22}
            clearcoat={0.7}
            envMapIntensity={1.2}
          />
        </mesh>
      </group>
    </>
  );
};

class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export const CrystalHeroFallback: React.FC<{ alt?: string }> = ({
  alt = 'Faceted crystal glass formation in dawn light',
}) => (
  <div className="relative w-full h-full flex items-center justify-center rounded-2xl overflow-hidden bg-gradient-to-br from-[#E8F0F7] via-[#D9DFEE] to-[#C8B9D6]">
    <img
      src="./images/hero-fallback.jpg"
      alt={alt}
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover"
    />
  </div>
);

export const CrystalHeroScene: React.FC<CrystalHeroSceneProps> = ({
  selectedNiche,
  onSelectNiche,
  reducedMotion = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [webglOk, setWebglOk] = useState(() => isWebGLAvailable());
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);

  const dragStateRef = useRef({
    isDragging: false,
    rotY: NICHE_ANGLES[selectedNiche],
    rotX: 0.08,
    velY: 0,
    pointerX: 0,
    pointerY: 0,
    lastUserDragAt: 0,
  });
  const lastDragXRef = useRef(0);
  const lastDragYRef = useRef(0);
  const labelRefs = useRef<Record<NicheId, HTMLButtonElement | null>>({
    travel: null,
    beauty: null,
    fashion: null,
    lifestyle: null,
  });

  // Pause rendering when scrolled off screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStateRef.current.isDragging = true;
    dragStateRef.current.velY = 0;
    lastDragXRef.current = e.clientX;
    lastDragYRef.current = e.clientY;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect && rect.width > 0 && rect.height > 0) {
      dragStateRef.current.pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      dragStateRef.current.pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }

    if (!dragStateRef.current.isDragging) return;
    const dx = e.clientX - lastDragXRef.current;
    const dy = e.clientY - lastDragYRef.current;
    lastDragXRef.current = e.clientX;
    lastDragYRef.current = e.clientY;

    dragStateRef.current.rotY += dx * 0.0085;
    dragStateRef.current.rotX = THREE.MathUtils.clamp(dragStateRef.current.rotX + dy * 0.004, -0.38, 0.38);
    dragStateRef.current.velY = dx * 0.04;
    dragStateRef.current.lastUserDragAt = Date.now();
  };

  const handlePointerUp = () => {
    dragStateRef.current.isDragging = false;
  };

  const handlePointerLeave = () => {
    dragStateRef.current.isDragging = false;
    dragStateRef.current.pointerX = 0;
    dragStateRef.current.pointerY = 0;
  };

  if (!webglOk) {
    return (
      <div className="w-full aspect-square max-w-[440px] mx-auto">
        <CrystalHeroFallback />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      style={{ touchAction: 'pan-y' }}
      className="relative w-full h-[320px] sm:h-[390px] lg:h-[440px] select-none cursor-grab active:cursor-grabbing rounded-2xl overflow-hidden"
      role="region"
      aria-label="Interactive faceted crystal model representing Travel, Beauty, Fashion and Lifestyle"
    >
      <CanvasErrorBoundary
        fallback={
          <div className="w-full h-full">
            <CrystalHeroFallback />
          </div>
        }
      >
        <Canvas
          camera={{ position: [0, 0.2, 5.15], fov: 36 }}
          dpr={isSoftwareGl ? 1 : [1, 2]}
          frameloop={inView && !reducedMotion ? 'always' : 'demand'}
          gl={{
            antialias: !isSoftwareGl,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const onLost = (ev: Event) => {
              ev.preventDefault();
              setWebglOk(false);
            };
            canvas.addEventListener('webglcontextlost', onLost, false);
          }}
        >
          <CrystalFormation
            selectedNiche={selectedNiche}
            onSelectNiche={onSelectNiche}
            isSoftwareGl={isSoftwareGl}
            reducedMotion={reducedMotion}
            dragStateRef={dragStateRef}
            labelRefs={labelRefs}
          />
        </Canvas>
      </CanvasErrorBoundary>

      {/* Positioned 3D facet labels (solid surface without backdrop-blur over WebGL) */}
      <div className="absolute inset-0 pointer-events-none">
        {FACET_ANCHORS.map((facet) => {
          const isSelected = selectedNiche === facet.id;
          return (
            <button
              key={facet.id}
              ref={(el) => {
                labelRefs.current[facet.id] = el;
              }}
              type="button"
              onClick={() => onSelectNiche(facet.id)}
              aria-pressed={isSelected}
              style={{ left: 0, top: 0 }}
              className={`pointer-events-auto absolute px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'bg-[#1B2D4F] text-white border-[#1B2D4F] shadow-sm'
                  : 'bg-[#FFFFFF]/92 text-[#1B2D4F] border-[#4A6B8A]/35 hover:border-[#1B2D4F]'
              }`}
            >
              {facet.label}
            </button>
          );
        })}
      </div>

      {/* Quiet hint at bottom */}
      <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] text-[#314A6B]/80 whitespace-nowrap">
        Drag to spin · Select a facet
      </p>
    </div>
  );
};

export default CrystalHeroScene;
