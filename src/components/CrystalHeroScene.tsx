import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { INDUSTRY_NICHES } from '../data/agencyData';
import { NicheId } from '../types';
import { CrystalHeroFallback } from './CrystalHeroFallback';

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
  { id: 'travel', label: 'Travel', position: [0, 0.2, 0.96] },
  { id: 'beauty', label: 'Beauty', position: [0.96, 0.1, 0] },
  { id: 'fashion', label: 'Fashion', position: [0, 0.2, -0.96] },
  { id: 'lifestyle', label: 'Lifestyle', position: [-0.96, 0.1, 0] },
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
  geo.computeBoundingSphere();
  return geo;
}

function createSideShardGeometry(
  width: number,
  depth: number,
  topHeight: number,
  bottomY: number
): THREE.BufferGeometry {
  return createDiamondPeakGeometry(width, depth, topHeight, topHeight * 0.35, bottomY, 6);
}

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

function createGlowTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const c = size / 2;
  const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
  grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.2)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

interface InnerSceneProps {
  selectedNiche: NicheId;
  onSelectNiche: (niche: NicheId) => void;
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
  invalidateRef: React.MutableRefObject<() => void>;
}

const ResponsiveCamera: React.FC<{
  invalidateRef: React.MutableRefObject<() => void>;
}> = ({ invalidateRef }) => {
  const { camera, size, invalidate } = useThree();

  useEffect(() => {
    invalidateRef.current = invalidate;
  }, [invalidate, invalidateRef]);

  useEffect(() => {
    const persp = camera as THREE.PerspectiveCamera;
    const aspect = size.width > 0 && size.height > 0 ? size.width / size.height : 1.15;
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad((persp.fov || 38) / 2));

    // Ensure full central peak, flanking peaks, bobbing headroom, and horizon arc always fit cleanly
    const distForHeight = 2.08 / tanHalfFov;
    const distForWidth = 2.42 / (tanHalfFov * Math.max(aspect, 0.6));
    const targetZ = Math.max(distForHeight, distForWidth);

    persp.position.set(0, 0.22, targetZ);
    persp.lookAt(0, 0.16, 0);
    persp.near = 0.1;
    persp.far = 50;
    persp.updateProjectionMatrix();
    invalidate();
  }, [camera, size.width, size.height, invalidate]);

  return null;
};

const StudioEnvironment: React.FC = () => {
  const { gl, scene, invalidate } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();
    roomEnv.dispose();
    invalidate();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene, invalidate]);

  return null;
};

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
      geo.computeBoundingSphere();
      return geo;
    };

    const isCompact = typeof window !== 'undefined' && window.innerWidth <= 640;
    return {
      far: buildLayer(isCompact ? 42 : 72, 16, 11, -10, -5.5, 1.3),
      mid: buildLayer(isCompact ? 28 : 48, 11.5, 8, -5.5, -2.5, 7.9),
      near: buildLayer(isCompact ? 14 : 24, 7.5, 5.5, -2.5, 0.8, 19.4),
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
          size={0.22}
          transparent
          opacity={0.78}
          alphaTest={0.05}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <points ref={midRef} geometry={layers.mid}>
        <pointsMaterial
          color="#FFFFFF"
          map={starTexture ?? undefined}
          size={0.3}
          transparent
          opacity={0.88}
          alphaTest={0.05}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <points ref={nearRef} geometry={layers.near}>
        <pointsMaterial
          color="#FFFFFF"
          map={starTexture ?? undefined}
          size={0.38}
          transparent
          opacity={0.96}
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
  reducedMotion,
  dragStateRef,
  labelRefs,
  invalidateRef,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const floatRef = useRef<THREE.Group>(null);
  const tintLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const outerFrontMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const outerBackMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const auraMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const [hoveredFacet, setHoveredFacet] = useState<NicheId | null>(null);
  const { camera, size, invalidate } = useThree();

  const currentNiche = useMemo(
    () => INDUSTRY_NICHES.find((n) => n.id === selectedNiche) || INDUSTRY_NICHES[0],
    [selectedNiche]
  );

  const glowTexture = useMemo(() => createGlowTexture(), []);

  // Build composite crystal logo geometries procedurally (sized to fit inside camera with full margin)
  const geometries = useMemo(() => {
    const centralOuter = createDiamondPeakGeometry(0.98, 0.9, 1.62, 0.52, -0.94, 8);
    const centralCore = createDiamondPeakGeometry(0.5, 0.46, 0.96, 0.3, -0.52, 8);
    const centralEdges = new THREE.EdgesGeometry(centralOuter, 12);
    const coreEdges = new THREE.EdgesGeometry(centralCore, 15);

    const leftPeak = createSideShardGeometry(0.42, 0.38, 0.86, -0.52);
    const leftEdges = new THREE.EdgesGeometry(leftPeak, 12);

    const rightPeak = createSideShardGeometry(0.44, 0.4, 0.92, -0.56);
    const rightEdges = new THREE.EdgesGeometry(rightPeak, 12);

    const arcCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.02, -1.04, 0.04),
      new THREE.Vector3(-1.05, -0.7, 0.12),
      new THREE.Vector3(0, -0.58, 0.16),
      new THREE.Vector3(1.05, -0.7, 0.12),
      new THREE.Vector3(2.02, -1.04, 0.04),
    ]);
    const horizonArc = new THREE.TubeGeometry(arcCurve, 32, 0.046, 8, false);

    // Subtle facet gem nodes for each of the 4 niches
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);

    return {
      centralOuter,
      centralCore,
      centralEdges,
      coreEdges,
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
      glowTexture?.dispose();
    };
  }, [geometries, glowTexture]);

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
    const tiltX = reducedMotion ? 0 : drag.pointerY * 0.16;
    const tiltZ = reducedMotion ? 0 : -drag.pointerX * 0.08;

    if (groupRef.current) {
      const targetRotX = THREE.MathUtils.clamp(drag.rotX + tiltX, -0.4, 0.4);
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        drag.rotY + (reducedMotion ? 0 : drag.pointerX * 0.2),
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
      const targetFloatY = reducedMotion ? 0.06 : Math.sin(state.clock.elapsedTime * 0.9) * 0.08 + 0.06;
      floatRef.current.position.y = THREE.MathUtils.damp(floatRef.current.position.y, targetFloatY, 3, dt);
    }

    // Smoothly tint light & crystal layers to the active niche palette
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
    if (outerBackMatRef.current) {
      outerBackMatRef.current.color.lerp(_tempColor, Math.min(1, dt * 3.5));
    }
    if (outerFrontMatRef.current) {
      outerFrontMatRef.current.color.lerp(_accentColor, Math.min(1, dt * 2.5));
    }
    if (auraMatRef.current) {
      auraMatRef.current.color.lerp(_accentColor, Math.min(1, dt * 3));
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
      <ResponsiveCamera invalidateRef={invalidateRef} />
      <StudioEnvironment />
      <DepthStars reducedMotion={reducedMotion} />

      {/* Warm/cool balanced studio lighting rig */}
      <hemisphereLight args={['#FFFFFF', '#1B2D4F', 1.3]} />
      <directionalLight position={[4.5, 5.5, 5.5]} intensity={2.2} color="#FFFFFF" />
      <directionalLight ref={rimLightRef} position={[-5, 3, -3.5]} intensity={1.6} color="#A8C4D8" />
      <pointLight ref={tintLightRef} position={[1.2, 0.8, 3]} intensity={4.2} distance={10} color={currentNiche.tintColor} />
      <pointLight position={[-2.2, -1, 2.5]} intensity={1.6} distance={8} color="#D4A5B0" />

      {/* Soft translucent aura behind crystal */}
      {glowTexture && (
        <mesh position={[0, 0.28, -1.6]} renderOrder={0}>
          <planeGeometry args={[4.4, 4.4]} />
          <meshBasicMaterial
            ref={auraMatRef}
            map={glowTexture}
            color={currentNiche.accentColor}
            transparent
            opacity={0.75}
            depthWrite={false}
          />
        </mesh>
      )}

      <group ref={floatRef}>
        <group ref={groupRef} position={[0, 0.14, 0]}>
          {/* Inner glowing faceted core (solid, always visible across all GPUs) */}
          <mesh geometry={geometries.centralCore} renderOrder={1}>
            <meshStandardMaterial
              ref={coreMatRef}
              color={currentNiche.tintColor}
              emissive={currentNiche.tintColor}
              emissiveIntensity={0.48}
              metalness={0.38}
              roughness={0.22}
              flatShading
            />
          </mesh>
          <lineSegments geometry={geometries.coreEdges} renderOrder={2}>
            <lineBasicMaterial color="#FFFFFF" transparent opacity={0.45} />
          </lineSegments>

          {/* Back-face glass shell: creates rich internal refraction depth without fragile transmission FBO */}
          <mesh geometry={geometries.centralOuter} renderOrder={2}>
            <meshPhysicalMaterial
              ref={outerBackMatRef}
              color={currentNiche.tintColor}
              side={THREE.BackSide}
              metalness={0.12}
              roughness={0.12}
              transparent
              opacity={0.34}
              clearcoat={1}
              clearcoatRoughness={0.08}
              iridescence={0.75}
              iridescenceIOR={1.38}
              envMapIntensity={1.6}
              depthWrite={false}
              flatShading
            />
          </mesh>

          {/* Front-face optical glass shell: crisp facets, bright specular highlights, universal GPU compatibility */}
          <mesh geometry={geometries.centralOuter} renderOrder={3}>
            <meshPhysicalMaterial
              ref={outerFrontMatRef}
              color={currentNiche.accentColor}
              side={THREE.FrontSide}
              metalness={0.1}
              roughness={0.06}
              transparent
              opacity={0.5}
              clearcoat={1}
              clearcoatRoughness={0.04}
              iridescence={0.85}
              iridescenceIOR={1.4}
              specularIntensity={1}
              envMapIntensity={2.0}
              depthWrite={false}
              flatShading
            />
          </mesh>

          {/* Crisp facet edges on central peak */}
          <lineSegments geometry={geometries.centralEdges} renderOrder={4}>
            <lineBasicMaterial color="#FFFFFF" transparent opacity={0.92} />
          </lineSegments>

          {/* Left flanking crystal mountain peak */}
          <group position={[-1.14, -0.32, -0.16]} rotation={[0.04, 0.25, 0.34]}>
            <mesh geometry={geometries.leftPeak} renderOrder={1}>
              <meshPhysicalMaterial
                color="#4A6B8A"
                metalness={0.28}
                roughness={0.14}
                clearcoat={1}
                clearcoatRoughness={0.08}
                envMapIntensity={1.45}
                flatShading
              />
            </mesh>
            <lineSegments geometry={geometries.leftEdges} renderOrder={2}>
              <lineBasicMaterial color="#E8F0F7" transparent opacity={0.68} />
            </lineSegments>
          </group>

          {/* Right flanking crystal mountain peak */}
          <group position={[1.14, -0.32, -0.16]} rotation={[0.04, -0.25, -0.34]}>
            <mesh geometry={geometries.rightPeak} renderOrder={1}>
              <meshPhysicalMaterial
                color="#A8C4D8"
                metalness={0.22}
                roughness={0.12}
                clearcoat={1}
                clearcoatRoughness={0.08}
                envMapIntensity={1.55}
                flatShading
              />
            </mesh>
            <lineSegments geometry={geometries.rightEdges} renderOrder={2}>
              <lineBasicMaterial color="#FFFFFF" transparent opacity={0.75} />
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
                scale={isSelected ? 1.4 : isHovered ? 1.25 : 0.88}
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
                renderOrder={5}
              >
                <meshStandardMaterial
                  color={isSelected ? '#FFFFFF' : niche.accentColor}
                  emissive={niche.tintColor}
                  emissiveIntensity={isSelected ? 1.2 : isHovered ? 0.85 : 0.4}
                  metalness={0.2}
                  roughness={0.15}
                  flatShading
                />
              </mesh>
            );
          })}
        </group>

        {/* Curved horizon arc echoing the logo */}
        <mesh geometry={geometries.horizonArc} position={[0, -0.08, 0]} renderOrder={1}>
          <meshPhysicalMaterial
            color="#1B2D4F"
            metalness={0.82}
            roughness={0.22}
            clearcoat={0.75}
            envMapIntensity={1.3}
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

const CrystalHeroSceneInner: React.FC<CrystalHeroSceneProps> = ({
  selectedNiche,
  onSelectNiche,
  reducedMotion = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [webglOk, setWebglOk] = useState(() => isWebGLAvailable());
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  const isCompactViewport = useMemo(
    () => typeof window !== 'undefined' && window.innerWidth <= 640,
    []
  );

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
  const invalidateRef = useRef<() => void>(() => {});

  // Pause rendering when scrolled off screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05, rootMargin: '80px' }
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
    invalidateRef.current();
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
          camera={{ position: [0, 0.22, 6.4], fov: 38 }}
          dpr={isSoftwareGl ? 1 : isCompactViewport ? [1, 1.5] : [1, 2]}
          frameloop={inView && !reducedMotion ? 'always' : 'demand'}
          gl={{
            antialias: !isSoftwareGl,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.1,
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
            reducedMotion={reducedMotion}
            dragStateRef={dragStateRef}
            labelRefs={labelRefs}
            invalidateRef={invalidateRef}
          />
        </Canvas>
      </CanvasErrorBoundary>

      {/* Positioned 3D facet labels (hidden until projected on first frame) */}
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
              style={{ left: 0, top: 0, opacity: 0 }}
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

export const CrystalHeroScene = React.memo(CrystalHeroSceneInner);

export default CrystalHeroScene;
