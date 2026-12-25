import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { ThemeMode } from '@/types/locale';
import { isPointerFineDevice } from '@/features/hero3d/capabilities';

export type UniverseTier = 'desktop' | 'tablet' | 'mobile';

export interface EmeraldUniverseSceneProps {
  readonly theme: ThemeMode;
  readonly tier: UniverseTier;
  readonly onFallback: () => void;
}

interface UniversePalette {
  readonly fogColor: number;
  readonly fogDensity: number;
  readonly glassColor: number;
  readonly glassAttenuation: number;
  readonly metalColor: number;
  readonly metalEmissive: number;
  readonly mintLine: number;
  readonly emeraldLine: number;
  readonly beamColor: number;
  readonly beamOpacity: number;
  readonly moteNear: number;
  readonly moteFar: number;
  readonly keyColor: number;
  readonly rimColor: number;
  readonly ambientIntensity: number;
  readonly envIntensity: number;
}

const DARK_UNIVERSE: UniversePalette = {
  fogColor: 0x07130f,
  fogDensity: 0.046,
  glassColor: 0xd5f4e6,
  glassAttenuation: 0x00c98d,
  metalColor: 0x0b1d17,
  metalEmissive: 0x005c40,
  mintLine: 0x8af0c5,
  emeraldLine: 0x00c98d,
  beamColor: 0x00c98d,
  beamOpacity: 0.14,
  moteNear: 0x8af0c5,
  moteFar: 0x00c98d,
  keyColor: 0xf2f8f4,
  rimColor: 0x00c98d,
  ambientIntensity: 0.48,
  envIntensity: 1.0,
};

const LIGHT_UNIVERSE: UniversePalette = {
  fogColor: 0xf7f8f2,
  fogDensity: 0.04,
  glassColor: 0xedf3ec,
  glassAttenuation: 0x11a878,
  metalColor: 0x075b43,
  metalEmissive: 0x054734,
  mintLine: 0x075b43,
  emeraldLine: 0x11a878,
  beamColor: 0x11a878,
  beamOpacity: 0.09,
  moteNear: 0x075b43,
  moteFar: 0x11a878,
  keyColor: 0xffffff,
  rimColor: 0x11a878,
  ambientIntensity: 0.8,
  envIntensity: 0.92,
};

/**
 * Custom GLSL volumetric light beam shader — soft Fresnel & radial falloff
 * with zero hard polygon edges.
 */
const BEAM_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BEAM_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float edgeFade = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.8);
    float verticalFade = smoothstep(0.0, 0.35, vUv.y) * (1.0 - smoothstep(0.65, 1.0, vUv.y));
    float shimmer = 0.85 + 0.15 * sin(vUv.y * 8.0 - uTime * 0.7);
    float alpha = edgeFade * verticalFade * shimmer * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function buildSculpturalRibbon(
  uSegs: number,
  vSegs: number,
): {
  surface: THREE.BufferGeometry;
  edgeTop: THREE.BufferGeometry;
  edgeBottom: THREE.BufferGeometry;
} {
  const vertexCount = (uSegs + 1) * (vSegs + 1);
  const positions = new Float32Array(vertexCount * 3);
  const indices: number[] = [];
  const topPoints: THREE.Vector3[] = [];
  const bottomPoints: THREE.Vector3[] = [];

  const R = 1.6;
  const hwBase = 0.36;
  let ptr = 0;

  for (let i = 0; i <= uSegs; i++) {
    const u = (i / uSegs) * Math.PI * 2;
    const twist = u * 1.5;
    const cx = Math.cos(u) * (R + Math.cos(u * 2) * 0.22);
    const cy = Math.sin(u * 2) * 0.48;
    const cz = Math.sin(u) * (R - Math.cos(u * 2) * 0.18);

    const radialX = Math.cos(u);
    const radialZ = Math.sin(u);
    const hw = hwBase * (0.86 + 0.2 * Math.sin(u * 3));

    for (let j = 0; j <= vSegs; j++) {
      const v = (j / vSegs - 0.5) * 2;
      const offset = v * hw;
      const px = cx + radialX * Math.cos(twist) * offset;
      const py = cy + Math.sin(twist) * offset;
      const pz = cz + radialZ * Math.cos(twist) * offset;

      positions[ptr++] = px;
      positions[ptr++] = py;
      positions[ptr++] = pz;

      if (j === 0) {
        bottomPoints.push(new THREE.Vector3(px, py, pz));
      } else if (j === vSegs) {
        topPoints.push(new THREE.Vector3(px, py, pz));
      }
    }
  }

  for (let i = 0; i < uSegs; i++) {
    for (let j = 0; j < vSegs; j++) {
      const a = i * (vSegs + 1) + j;
      const b = a + vSegs + 1;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const surface = new THREE.BufferGeometry();
  surface.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  surface.setIndex(indices);
  surface.computeVertexNormals();

  return {
    surface,
    edgeTop: new THREE.BufferGeometry().setFromPoints(topPoints),
    edgeBottom: new THREE.BufferGeometry().setFromPoints(bottomPoints),
  };
}

function buildDepthParticles(
  count: number,
  spreadX: number,
  spreadY: number,
  minZ: number,
  maxZ: number,
): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // Deterministic Halton-like distribution (zero flicker, balanced spatial spread)
    const fx = (((i * 73 + 17) % 1000) / 1000 - 0.5) * 2;
    const fy = (((i * 137 + 41) % 1000) / 1000 - 0.5) * 2;
    const fz = ((i * 211 + 83) % 1000) / 1000;
    positions[i * 3] = fx * spreadX;
    positions[i * 3 + 1] = fy * spreadY;
    positions[i * 3 + 2] = minZ + fz * (maxZ - minZ);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return geo;
}

/**
 * Generates a soft circular glow sprite texture procedurally on an offscreen
 * canvas so particles render as delicate luminous orbs instead of hard squares.
 */
function createGlowSpriteTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') {
    return null;
  }
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return null;
  }
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

interface UniverseHandles {
  fog: THREE.FogExp2;
  glassMat: THREE.MeshPhysicalMaterial;
  ambientGlassMat: THREE.MeshPhysicalMaterial;
  metalMat: THREE.MeshPhysicalMaterial;
  mintLineMat: THREE.LineBasicMaterial;
  emeraldLineMat: THREE.LineBasicMaterial;
  beamUniforms: {
    uColor: { value: THREE.Color };
    uOpacity: { value: number };
    uTime: { value: number };
  };
  moteNearMat: THREE.PointsMaterial;
  moteFarMat: THREE.PointsMaterial;
  ambientLight: THREE.AmbientLight;
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.PointLight;
  scene: THREE.Scene;
}

/**
 * Persistent Full-Page "Emerald Spatial Universe" WebGL Environment (PORT-030 Addendum).
 *
 * One unified Three.js scene arranged along a continuous vertical spatial rail (y = 0..-36):
 *   - HERO (y ≈ 0):        Prominent sculptural emerald-glass Möbius ribbon + crystal monolith + volumetric beam
 *   - ABOUT (y ≈ -7):      Calm architectural floating glass planes + concentric hairline rings
 *   - SKILLS (y ≈ -14):    Interconnected 12-node 3D constellation network with spatial filaments
 *   - PROJECTS (y ≈ -21):  Peripheral framing emerald-glass architectural pillars & sweeping ribbon
 *   - JOURNEY/EDU (y ≈ -28): Concentric illuminated rings & ascending glass shards
 *   - CERTS/CONTACT (y ≈ -35): Minimal refractive glass sanctuary & calm horizon halo
 *
 * Smoothly interpolates camera position, lighting, and hover energy continuously on scroll.
 */
export function EmeraldUniverseScene({ theme, tier, onFallback }: EmeraldUniverseSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);
  const handlesRef = useRef<UniverseHandles | null>(null);

  // Instant Dark <-> Light theme synchronization without recreating WebGL context
  useEffect(() => {
    const h = handlesRef.current;
    if (!h) {
      return;
    }
    const p = theme === 'dark' ? DARK_UNIVERSE : LIGHT_UNIVERSE;
    h.fog.color.setHex(p.fogColor);
    h.fog.density = p.fogDensity;
    h.glassMat.color.setHex(p.glassColor);
    h.glassMat.attenuationColor.setHex(p.glassAttenuation);
    h.ambientGlassMat.color.setHex(theme === 'dark' ? 0x0d3228 : 0xd5ede3);
    h.ambientGlassMat.attenuationColor.setHex(p.glassAttenuation);
    h.metalMat.color.setHex(p.metalColor);
    h.metalMat.emissive.setHex(p.metalEmissive);
    h.mintLineMat.color.setHex(p.mintLine);
    h.emeraldLineMat.color.setHex(p.emeraldLine);
    h.beamUniforms.uColor.value.setHex(p.beamColor);
    h.beamUniforms.uOpacity.value = p.beamOpacity;
    h.moteNearMat.color.setHex(p.moteNear);
    h.moteFarMat.color.setHex(p.moteFar);
    h.ambientLight.intensity = p.ambientIntensity;
    h.keyLight.color.setHex(p.keyColor);
    h.rimLight.color.setHex(p.rimColor);
    h.scene.environmentIntensity = p.envIntensity;
  }, [theme]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: tier !== 'mobile',
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onFallback();
      return;
    }

    const maxDpr = tier === 'desktop' ? 1.75 : tier === 'tablet' ? 1.35 : 1.2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const width = window.innerWidth || 1280;
    const height = window.innerHeight || 800;
    renderer.setSize(width, height, false);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.setAttribute('tabindex', '-1');
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const p = initialThemeRef.current === 'dark' ? DARK_UNIVERSE : LIGHT_UNIVERSE;

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2(p.fogColor, p.fogDensity);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 0, 8.6);

    // Procedural studio reflections via PMREM + RoomEnvironment (zero external HDRIs)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = p.envIntensity;
    roomEnv.dispose();

    // Shared Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, p.ambientIntensity);
    const keyLight = new THREE.DirectionalLight(p.keyColor, 1.35);
    keyLight.position.set(5, 6, 7);
    const rimLight = new THREE.PointLight(p.rimColor, 12, 26, 1.5);
    rimLight.position.set(-3.5, 1.5, 4.2);
    scene.add(ambientLight, keyLight, rimLight);

    // Shared Premium Liquid-Glass & Architectural Materials
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: p.glassColor,
      metalness: 0.05,
      roughness: 0.09,
      transmission: tier === 'mobile' ? 0.65 : 0.84,
      ior: 1.5,
      thickness: 1.6,
      attenuationColor: new THREE.Color(p.glassAttenuation),
      attenuationDistance: 2.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.28,
      side: THREE.DoubleSide,
    });

    // Recessed darker emerald-glass material for peripheral architectural depth
    // (preserves high text contrast behind unboxed section headings)
    const ambientGlassMat = new THREE.MeshPhysicalMaterial({
      color: initialThemeRef.current === 'dark' ? 0x0d3228 : 0xd5ede3,
      metalness: 0.25,
      roughness: 0.22,
      transmission: 0.42,
      ior: 1.4,
      thickness: 0.9,
      attenuationColor: new THREE.Color(p.glassAttenuation),
      attenuationDistance: 2.4,
      transparent: true,
      opacity: 0.62,
      side: THREE.DoubleSide,
    });

    const metalMat = new THREE.MeshPhysicalMaterial({
      color: p.metalColor,
      emissive: p.metalEmissive,
      emissiveIntensity: 0.42,
      metalness: 0.82,
      roughness: 0.16,
      clearcoat: 0.9,
      flatShading: true,
    });

    const mintLineMat = new THREE.LineBasicMaterial({
      color: p.mintLine,
      transparent: true,
      opacity: 0.58,
    });

    const emeraldLineMat = new THREE.LineBasicMaterial({
      color: p.emeraldLine,
      transparent: true,
      opacity: 0.4,
    });

    const beamUniforms = {
      uColor: { value: new THREE.Color(p.beamColor) },
      uOpacity: { value: p.beamOpacity },
      uTime: { value: 0 },
    };

    const beamMat = new THREE.ShaderMaterial({
      vertexShader: BEAM_VERTEX_SHADER,
      fragmentShader: BEAM_FRAGMENT_SHADER,
      uniforms: beamUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const isNarrow = width < 960;
    const isMobile = width < 640;
    const xOffsetScale = isNarrow ? 0.62 : 1.0;

    // =========================================================================
    // CHAPTER 0 — HERO (y = 0): Flowing Emerald-Glass Ribbons & Volumetric Beam
    // Positioned in deeper background space so the Interactive 3D Robot remains
    // the unmistakable Hero focal point.
    // =========================================================================
    const heroGroup = new THREE.Group();
    if (isMobile) {
      heroGroup.position.set(0, -2.4, -5.6);
      heroGroup.scale.setScalar(0.56);
    } else {
      heroGroup.position.set(2.55 * xOffsetScale, 0.15, -2.6);
      heroGroup.scale.setScalar(1.12);
    }

    const uSegs = tier === 'desktop' ? 140 : tier === 'tablet' ? 88 : 64;
    const vSegs = tier === 'desktop' ? 14 : 8;
    const { surface: ribbonGeo, edgeTop, edgeBottom } = buildSculpturalRibbon(uSegs, vSegs);
    const heroRibbon = new THREE.Mesh(ribbonGeo, ambientGlassMat);
    const heroEdgeTop = new THREE.Line(edgeTop, emeraldLineMat);
    const heroEdgeBottom = new THREE.Line(edgeBottom, emeraldLineMat);
    const heroRibbonRig = new THREE.Group();
    heroRibbonRig.add(heroRibbon, heroEdgeTop, heroEdgeBottom);
    heroRibbonRig.rotation.set(0.4, -0.28, 0.18);

    const coreGeo = new THREE.OctahedronGeometry(0.74, 0);
    coreGeo.scale(0.84, 1.32, 0.84);
    const heroCore = new THREE.Mesh(coreGeo, metalMat);
    const heroCage = new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo), mintLineMat);
    const heroCoreGroup = new THREE.Group();
    heroCoreGroup.add(heroCore, heroCage);

    const heroHaloGeo = new THREE.TorusGeometry(2.15, 0.011, 10, tier === 'mobile' ? 48 : 88);
    const heroHalo = new THREE.Mesh(heroHaloGeo, metalMat);
    heroHalo.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);

    // Volumetric emerald light beam
    const beamGeo = new THREE.CylinderGeometry(0.45, 2.2, 9.5, 24, 1, true);
    const heroBeam = new THREE.Mesh(beamGeo, beamMat);
    heroBeam.position.set(0.4, 0.8, -2.6);
    heroBeam.rotation.set(0.18, 0, -0.32);

    heroGroup.add(heroRibbonRig, heroCoreGroup, heroHalo, heroBeam);
    scene.add(heroGroup);

    // =========================================================================
    // CHAPTER 1 — ABOUT (y = -7.5): Calm Floating Architectural Glass Slabs & Rings
    // =========================================================================
    const aboutGroup = new THREE.Group();
    aboutGroup.position.set(0, -7.5, -2.6);

    const slabGeo = new THREE.BoxGeometry(1.7, 2.5, 0.08);
    const slabLeft = new THREE.Mesh(slabGeo, ambientGlassMat);
    slabLeft.position.set(-5.4 * xOffsetScale, 0.3, -0.8);
    slabLeft.rotation.set(0.12, 0.42, -0.08);
    slabLeft.add(new THREE.LineSegments(new THREE.EdgesGeometry(slabGeo), emeraldLineMat));

    const slabRight = new THREE.Mesh(slabGeo, ambientGlassMat);
    slabRight.scale.set(0.84, 0.76, 1);
    slabRight.position.set(5.2 * xOffsetScale, -0.4, -0.4);
    slabRight.rotation.set(-0.15, -0.38, 0.1);
    slabRight.add(new THREE.LineSegments(new THREE.EdgesGeometry(slabGeo), emeraldLineMat));

    const aboutRingGeo = new THREE.TorusGeometry(2.6, 0.008, 8, 72);
    const aboutRing = new THREE.Mesh(aboutRingGeo, metalMat);
    aboutRing.position.set(4.1 * xOffsetScale, 0.8, -1.8);
    aboutRing.rotation.set(Math.PI * 0.42, -0.3, 0);

    aboutGroup.add(slabLeft, slabRight, aboutRing);
    scene.add(aboutGroup);

    // =========================================================================
    // CHAPTER 2 — SKILLS (y = -15): Interconnected 3D Node Constellation
    // =========================================================================
    const skillsGroup = new THREE.Group();
    skillsGroup.position.set(0, -15.0, -1.5);

    const nodeCoords: readonly [number, number, number][] = [
      [-4.2, 1.4, -0.6],
      [-3.1, 0.2, 0.4],
      [-4.5, -1.1, -0.2],
      [-2.8, -1.5, -1.2],
      [3.6, 1.8, -0.5],
      [4.4, 0.5, 0.3],
      [3.2, -0.8, -0.3],
      [4.6, -1.6, -1.1],
      [-1.8, 2.2, -2.4],
      [1.9, -2.1, -2.2],
      [-3.8, 2.1, -1.8],
      [3.9, 2.3, -1.7],
    ];

    const nodeGeo = new THREE.IcosahedronGeometry(0.18, 0);
    const nodeVectors = nodeCoords.map(
      ([nx, ny, nz]) => new THREE.Vector3(nx * xOffsetScale, ny, nz),
    );
    nodeVectors.forEach((vec, idx) => {
      const nodeMesh = new THREE.Mesh(nodeGeo, idx % 2 === 0 ? glassMat : metalMat);
      nodeMesh.position.copy(vec);
      nodeMesh.scale.setScalar(idx % 3 === 0 ? 1.25 : 0.85);
      skillsGroup.add(nodeMesh);
    });

    // Connect nearby peripheral nodes with delicate spatial lines
    const linePts: THREE.Vector3[] = [];
    for (let i = 0; i < nodeVectors.length; i++) {
      for (let j = i + 1; j < nodeVectors.length; j++) {
        const a = nodeVectors[i];
        const b = nodeVectors[j];
        if (a && b && a.distanceTo(b) < 2.9) {
          linePts.push(a, b);
        }
      }
    }
    const constellationGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const constellationLines = new THREE.LineSegments(constellationGeo, emeraldLineMat);
    skillsGroup.add(constellationLines);
    scene.add(skillsGroup);

    // =========================================================================
    // CHAPTER 3 — PROJECTS (y = -22.5): Framing Emerald Monoliths & Curved Ribbon
    // =========================================================================
    const projectsGroup = new THREE.Group();
    projectsGroup.position.set(0, -22.5, -2.8);

    const pillarGeo = new THREE.CylinderGeometry(0.22, 0.22, 4.4, 6);
    const pillarLeft = new THREE.Mesh(pillarGeo, ambientGlassMat);
    pillarLeft.position.set(-5.6 * xOffsetScale, 0.3, -0.6);
    pillarLeft.rotation.set(0.08, 0.3, 0.12);
    pillarLeft.add(new THREE.LineSegments(new THREE.EdgesGeometry(pillarGeo), emeraldLineMat));

    const pillarRight = new THREE.Mesh(pillarGeo, ambientGlassMat);
    pillarRight.position.set(5.6 * xOffsetScale, -0.4, -0.4);
    pillarRight.rotation.set(-0.08, -0.25, -0.14);
    pillarRight.add(new THREE.LineSegments(new THREE.EdgesGeometry(pillarGeo), emeraldLineMat));

    const projectBeam = new THREE.Mesh(beamGeo, beamMat);
    projectBeam.position.set(-3.6 * xOffsetScale, 0.5, -3.4);
    projectBeam.rotation.set(0.1, 0, 0.38);

    projectsGroup.add(pillarLeft, pillarRight, projectBeam);
    scene.add(projectsGroup);

    // =========================================================================
    // CHAPTER 4 — EXPERIENCE & EDUCATION (y = -30): Architectural Rings & Shards
    // =========================================================================
    const eduGroup = new THREE.Group();
    eduGroup.position.set(0, -30.0, -1.6);

    const ringOuterGeo = new THREE.TorusGeometry(3.2, 0.012, 10, 88);
    const ringOuter = new THREE.Mesh(ringOuterGeo, metalMat);
    ringOuter.position.set(-3.4 * xOffsetScale, 0.4, -1.4);
    ringOuter.rotation.set(Math.PI * 0.38, 0.45, 0);

    const ringInnerGeo = new THREE.TorusGeometry(2.1, 0.009, 8, 72);
    const ringInner = new THREE.Mesh(ringInnerGeo, metalMat);
    ringInner.position.set(3.8 * xOffsetScale, -0.6, -1.0);
    ringInner.rotation.set(-Math.PI * 0.32, -0.4, 0.2);

    const shardGeo = new THREE.OctahedronGeometry(0.46, 0);
    shardGeo.scale(0.65, 1.8, 0.65);
    const shardA = new THREE.Mesh(shardGeo, glassMat);
    shardA.position.set(3.8 * xOffsetScale, -0.6, -1.0);
    const shardB = new THREE.Mesh(shardGeo, glassMat);
    shardB.position.set(-3.4 * xOffsetScale, 0.4, -1.4);
    shardB.scale.setScalar(0.75);

    eduGroup.add(ringOuter, ringInner, shardA, shardB);
    scene.add(eduGroup);

    // =========================================================================
    // CHAPTER 5 — CERTIFICATIONS & CONTACT (y = -37.5): Glowing Spatial Sanctuary
    // =========================================================================
    const contactGroup = new THREE.Group();
    contactGroup.position.set(0, -37.5, -1.2);

    const sanctuaryHaloGeo = new THREE.TorusGeometry(3.6, 0.014, 12, 96);
    const sanctuaryHalo = new THREE.Mesh(sanctuaryHaloGeo, metalMat);
    sanctuaryHalo.rotation.set(Math.PI * 0.46, 0, 0);
    sanctuaryHalo.position.set(0, -1.1, -2.0);

    const prismL = new THREE.Mesh(coreGeo, glassMat);
    prismL.scale.setScalar(0.82);
    prismL.position.set(-4.2 * xOffsetScale, 0.6, -0.6);
    prismL.add(new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo), mintLineMat));

    const prismR = new THREE.Mesh(coreGeo, glassMat);
    prismR.scale.setScalar(0.72);
    prismR.position.set(4.2 * xOffsetScale, -0.2, -0.8);
    prismR.add(new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo), mintLineMat));

    const sanctuaryBeam = new THREE.Mesh(beamGeo, beamMat);
    sanctuaryBeam.position.set(0, 1.4, -4.0);
    sanctuaryBeam.rotation.set(0, 0, 0.14);

    contactGroup.add(sanctuaryHalo, prismL, prismR, sanctuaryBeam);
    scene.add(contactGroup);

    // =========================================================================
    // GLOBAL LAYERED DEPTH PARTICLE FIELDS (Near & Far Parallax)
    // =========================================================================
    const glowTex = createGlowSpriteTexture();
    const nearCount = tier === 'desktop' ? 110 : tier === 'tablet' ? 64 : 36;
    const farCount = tier === 'desktop' ? 140 : tier === 'tablet' ? 80 : 44;

    const moteNearGeo = buildDepthParticles(nearCount, 8.5, 24, -1.0, 3.2);
    const moteFarGeo = buildDepthParticles(farCount, 13.0, 26, -8.5, -2.0);

    const moteNearMat = new THREE.PointsMaterial({
      color: p.moteNear,
      size: 0.11,
      map: glowTex,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const moteFarMat = new THREE.PointsMaterial({
      color: p.moteFar,
      size: 0.14,
      map: glowTex,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const motesNear = new THREE.Points(moteNearGeo, moteNearMat);
    motesNear.position.y = -18;
    const motesFar = new THREE.Points(moteFarGeo, moteFarMat);
    motesFar.position.y = -18;
    scene.add(motesNear, motesFar);

    handlesRef.current = {
      fog,
      glassMat,
      ambientGlassMat,
      metalMat,
      mintLineMat,
      emeraldLineMat,
      beamUniforms,
      moteNearMat,
      moteFarMat,
      ambientLight,
      keyLight,
      rimLight,
      scene,
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onFallback();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    // Continuous Scroll, Pointer Parallax & Interactive Hover Energy
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let targetScroll = 0;
    let smoothScroll = 0;
    let hoverEnergy = 0;
    let smoothHover = 0;

    const enablePointer = isPointerFineDevice();
    const onPointerMove = (event: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerX = (event.clientX / w - 0.5) * 2;
      pointerY = (event.clientY / h - 0.5) * 2;

      const el = event.target instanceof Element ? event.target : null;
      hoverEnergy = el?.closest('a, button, article') ? 1 : 0;
    };

    const CHAPTER_ANCHORS: readonly { readonly id: string; readonly y: number }[] = [
      { id: 'home', y: 0 },
      { id: 'about', y: -7.5 },
      { id: 'skills', y: -15.0 },
      { id: 'projects', y: -22.5 },
      { id: 'experience', y: -28.5 },
      { id: 'education', y: -32.5 },
      { id: 'certifications', y: -37.5 },
    ];

    let targetCamY = 0;
    let smoothCamY = 0;

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      targetScroll = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

      // Measure actual DOM section offsets so each 3D chapter aligns cleanly
      // with its corresponding section even when sections vary in height
      const probeY = scrollTop + window.innerHeight * 0.35;
      const measured = CHAPTER_ANCHORS.map((anchor) => {
        const el = document.getElementById(anchor.id);
        return { top: el ? el.offsetTop : 0, y: anchor.y };
      });

      let computedY = 0;
      for (let i = 0; i < measured.length; i++) {
        const curr = measured[i];
        const next = measured[i + 1];
        if (!curr) {
          continue;
        }
        if (!next || probeY < next.top) {
          if (next && next.top > curr.top) {
            const t = Math.min(Math.max((probeY - curr.top) / (next.top - curr.top), 0), 1);
            computedY = curr.y + (next.y - curr.y) * t;
          } else {
            computedY = curr.y;
          }
          break;
        }
      }
      targetCamY = computedY;
    };

    const onResize = () => {
      const nextW = window.innerWidth || 1280;
      const nextH = window.innerHeight || 800;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH, false);
    };

    if (enablePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    onScroll();

    let isTabVisible = typeof document === 'undefined' ? true : !document.hidden;
    let rafId = 0;
    let disposed = false;

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && !rafId && !disposed) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const startTime = performance.now();

    function renderFrame() {
      if (disposed || !isTabVisible) {
        rafId = 0;
        return;
      }

      const elapsed = (performance.now() - startTime) * 0.001;
      smoothX += (pointerX - smoothX) * 0.055;
      smoothY += (pointerY - smoothY) * 0.055;
      smoothScroll += (targetScroll - smoothScroll) * 0.07;
      smoothHover += (hoverEnergy - smoothHover) * 0.06;

      beamUniforms.uTime.value = elapsed;

      // Smooth DOM-calibrated vertical camera flight through all 6 chapters
      smoothCamY += (targetCamY - smoothCamY) * 0.08;
      const camY = smoothCamY;
      camera.position.y = camY - smoothY * 0.35;
      camera.position.x = smoothX * 0.55 + Math.sin(smoothScroll * Math.PI * 2) * 0.35;
      camera.position.z = 8.6 + Math.sin(smoothScroll * Math.PI * 3) * 0.45 - smoothHover * 0.12;
      camera.lookAt(smoothX * 0.2, camY - 0.15, -1.2);

      // Dynamic emerald rim light follows camera vertical chapter + pointer
      rimLight.position.set(
        -3.2 + smoothX * 3.0 + Math.sin(elapsed * 0.35) * 0.8,
        camY + 1.4 - smoothY * 2.0,
        4.2,
      );
      rimLight.intensity = 11.5 + smoothHover * 3.5 + Math.sin(elapsed * 0.7) * 1.2;

      // Chapter 0: Hero sculpture choreography
      heroRibbonRig.rotation.y = -0.28 + elapsed * 0.2 + smoothX * 0.38;
      heroRibbonRig.rotation.x = 0.4 + Math.sin(elapsed * 0.42) * 0.08 + smoothY * 0.24;
      heroCoreGroup.rotation.y = -elapsed * 0.32 - smoothX * 0.25;
      heroCoreGroup.rotation.x = elapsed * 0.16;
      heroCoreGroup.position.y = Math.sin(elapsed * 0.85) * 0.08;
      heroHalo.rotation.z = elapsed * 0.16;

      // Chapter 1: About architectural slabs
      slabLeft.position.y = 0.4 + Math.sin(elapsed * 0.5) * 0.14;
      slabLeft.rotation.y = 0.42 + smoothX * 0.18;
      slabRight.position.y = -0.5 + Math.cos(elapsed * 0.45) * 0.14;
      slabRight.rotation.y = -0.38 + smoothX * 0.16;
      aboutRing.rotation.z = elapsed * 0.1;

      // Chapter 2: Skills 3D node constellation
      skillsGroup.rotation.y = Math.sin(elapsed * 0.18) * 0.08 + smoothX * 0.12;
      skillsGroup.rotation.x = smoothY * 0.06;

      // Chapter 3: Projects framing monoliths
      pillarLeft.rotation.y = 0.3 + elapsed * 0.12 + smoothX * 0.15;
      pillarRight.rotation.y = -0.25 - elapsed * 0.12 + smoothX * 0.15;

      // Chapter 4: Experience & Education rings & shards
      ringOuter.rotation.z = elapsed * 0.14;
      ringInner.rotation.z = -elapsed * 0.18;
      shardA.rotation.y = elapsed * 0.26;
      shardB.rotation.y = -elapsed * 0.22;

      // Chapter 5: Certifications & Contact glowing sanctuary
      sanctuaryHalo.rotation.z = elapsed * 0.09;
      prismL.rotation.y = elapsed * 0.22 + smoothX * 0.2;
      prismR.rotation.y = -elapsed * 0.2 - smoothX * 0.2;

      // Parallax depth particle drift
      motesNear.rotation.y = elapsed * 0.015 + smoothX * 0.05;
      motesNear.position.y = -18 + smoothScroll * 3.5;
      motesFar.rotation.y = -elapsed * 0.008 + smoothX * 0.025;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    }

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      handlesRef.current = null;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (enablePointer) {
        window.removeEventListener('pointermove', onPointerMove);
      }
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      scene.traverse((obj) => {
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.Line ||
          obj instanceof THREE.LineSegments ||
          obj instanceof THREE.Points
        ) {
          (obj.geometry as THREE.BufferGeometry).dispose();
        }
      });

      glassMat.dispose();
      ambientGlassMat.dispose();
      metalMat.dispose();
      mintLineMat.dispose();
      emeraldLineMat.dispose();
      beamMat.dispose();
      moteNearMat.dispose();
      moteFarMat.dispose();
      glowTex?.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [tier, onFallback]);

  return (
    <div
      ref={hostRef}
      data-testid="emerald-universe-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}

export default EmeraldUniverseScene;
