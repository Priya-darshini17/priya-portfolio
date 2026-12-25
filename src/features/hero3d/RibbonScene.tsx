import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { ThemeMode } from '@/types/locale';
import { isPointerFineDevice } from './capabilities';
import type { Hero3dTier } from './capabilities';

export interface RibbonSceneProps {
  readonly theme: ThemeMode;
  readonly tier: Exclude<Hero3dTier, 'fallback'>;
  readonly onFallback: () => void;
}

interface GlassStudioPalette {
  readonly ribbonColor: number;
  readonly ribbonAttenuation: number;
  readonly coreColor: number;
  readonly coreEmissive: number;
  readonly cageColor: number;
  readonly edgeColor: number;
  readonly haloColor: number;
  readonly moteColor: number;
  readonly keyColor: number;
  readonly rimColor: number;
  readonly backColor: number;
  readonly ambientIntensity: number;
  readonly envIntensity: number;
}

const DARK_STUDIO: GlassStudioPalette = {
  ribbonColor: 0xd8fff2,
  ribbonAttenuation: 0x00d6a0,
  coreColor: 0x09251c,
  coreEmissive: 0x00523c,
  cageColor: 0x8cffd9,
  edgeColor: 0x8cffd9,
  haloColor: 0x00d6a0,
  moteColor: 0x8cffd9,
  keyColor: 0xf3f7f4,
  rimColor: 0x00d6a0,
  backColor: 0x8cffd9,
  ambientIntensity: 0.42,
  envIntensity: 1.05,
};

const LIGHT_STUDIO: GlassStudioPalette = {
  ribbonColor: 0xecfff8,
  ribbonAttenuation: 0x007a5b,
  coreColor: 0x10382b,
  coreEmissive: 0x004d39,
  cageColor: 0x007a5b,
  edgeColor: 0x007a5b,
  haloColor: 0x009e75,
  moteColor: 0x007a5b,
  keyColor: 0xffffff,
  rimColor: 0x00a87e,
  backColor: 0x8cffd9,
  ambientIntensity: 0.72,
  envIntensity: 0.92,
};

/**
 * Builds a custom sculptural closed twisted emerald-glass ribbon (parametric
 * Möbius-inspired loop with organic figure-eight depth undulation).
 */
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

  const R = 1.52;
  const halfWidthBase = 0.36;

  let ptr = 0;
  for (let i = 0; i <= uSegs; i++) {
    const u = (i / uSegs) * Math.PI * 2;
    const twist = u * 1.5; // Elegant 270-degree sculptural twist

    // Sculptural closed curve with subtle harmonic vertical wave
    const cx = Math.cos(u) * (R + Math.cos(u * 2) * 0.22);
    const cy = Math.sin(u * 2) * 0.48;
    const cz = Math.sin(u) * (R - Math.cos(u * 2) * 0.18);

    const radialX = Math.cos(u);
    const radialZ = Math.sin(u);
    const hw = halfWidthBase * (0.85 + 0.22 * Math.sin(u * 3));

    for (let j = 0; j <= vSegs; j++) {
      const v = (j / vSegs - 0.5) * 2; // -1..1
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

function buildAmbientMotes(count: number): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const radius = 2.1 + ((i * 7) % 11) * 0.12;
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi) * 0.85;
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return geometry;
}

interface StudioHandles {
  ribbonMat: THREE.MeshPhysicalMaterial;
  coreMat: THREE.MeshPhysicalMaterial;
  cageMat: THREE.LineBasicMaterial;
  edgeMat: THREE.LineBasicMaterial;
  haloMat: THREE.MeshStandardMaterial;
  moteMat: THREE.PointsMaterial;
  ambientLight: THREE.AmbientLight;
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.PointLight;
  backLight: THREE.PointLight;
  scene: THREE.Scene;
}

/**
 * Signature Sculptural Emerald-Glass 3D Hero Centerpiece (PORT-030).
 * Combines a custom parametric twisted refractive glass ribbon with twin mint
 * edge filaments, an interlocking faceted crystal prism core, precision orbital
 * halo, studio PMREM reflections, damped cursor parallax & scroll camera orbit.
 */
export function RibbonScene({ theme, tier, onFallback }: RibbonSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);
  const handlesRef = useRef<StudioHandles | null>(null);

  useEffect(() => {
    const h = handlesRef.current;
    if (!h) {
      return;
    }
    const p = theme === 'dark' ? DARK_STUDIO : LIGHT_STUDIO;
    h.ribbonMat.color.setHex(p.ribbonColor);
    h.ribbonMat.attenuationColor.setHex(p.ribbonAttenuation);
    h.coreMat.color.setHex(p.coreColor);
    h.coreMat.emissive.setHex(p.coreEmissive);
    h.cageMat.color.setHex(p.cageColor);
    h.edgeMat.color.setHex(p.edgeColor);
    h.haloMat.color.setHex(p.haloColor);
    h.haloMat.emissive.setHex(p.haloColor);
    h.moteMat.color.setHex(p.moteColor);
    h.ambientLight.intensity = p.ambientIntensity;
    h.keyLight.color.setHex(p.keyColor);
    h.rimLight.color.setHex(p.rimColor);
    h.backLight.color.setHex(p.backColor);
    h.scene.environmentIntensity = p.envIntensity;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onFallback();
      return;
    }

    const maxDpr = tier === 'tablet' ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 560;
    renderer.setSize(width, height, false);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.setAttribute('tabindex', '-1');
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 45);
    camera.position.set(0, 0.15, 7.1);

    const p = initialThemeRef.current === 'dark' ? DARK_STUDIO : LIGHT_STUDIO;

    // Procedural studio reflections via PMREM + RoomEnvironment (zero external fetches)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = p.envIntensity;
    roomEnv.dispose();

    // Controlled emerald & mint studio lighting rig
    const ambientLight = new THREE.AmbientLight(0xffffff, p.ambientIntensity);
    const keyLight = new THREE.DirectionalLight(p.keyColor, 1.45);
    keyLight.position.set(4.5, 5.5, 5.2);
    const rimLight = new THREE.PointLight(p.rimColor, 9.5, 18, 1.5);
    rimLight.position.set(-3.2, -1.6, 3.2);
    const backLight = new THREE.PointLight(p.backColor, 6.0, 16, 1.6);
    backLight.position.set(2.8, 2.4, -3.5);
    scene.add(ambientLight, keyLight, rimLight, backLight);

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // 1. Custom Sculptural Liquid-Glass Ribbon + Specular Mint Edge Filaments
    const uSegs = tier === 'tablet' ? 96 : 160;
    const vSegs = tier === 'tablet' ? 10 : 16;
    const { surface: ribbonGeo, edgeTop, edgeBottom } = buildSculpturalRibbon(uSegs, vSegs);

    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: p.ribbonColor,
      metalness: 0.06,
      roughness: 0.08,
      transmission: 0.86,
      ior: 1.52,
      thickness: 1.7,
      attenuationColor: new THREE.Color(p.ribbonAttenuation),
      attenuationDistance: 1.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.3,
      side: THREE.DoubleSide,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);

    const edgeMat = new THREE.LineBasicMaterial({
      color: p.edgeColor,
      transparent: true,
      opacity: 0.72,
    });
    const edgeLineTop = new THREE.Line(edgeTop, edgeMat);
    const edgeLineBottom = new THREE.Line(edgeBottom, edgeMat);

    const ribbonRig = new THREE.Group();
    ribbonRig.add(ribbonMesh, edgeLineTop, edgeLineBottom);
    ribbonRig.rotation.set(0.42, -0.25, 0.18);
    sculptureGroup.add(ribbonRig);

    // 2. Interlocking Architectural Emerald-Crystal Core Prism
    const coreGeo = new THREE.OctahedronGeometry(0.76, 0);
    coreGeo.scale(0.86, 1.32, 0.86);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: p.coreColor,
      emissive: p.coreEmissive,
      emissiveIntensity: 0.45,
      metalness: 0.78,
      roughness: 0.14,
      clearcoat: 1.0,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);

    const cageGeo = new THREE.EdgesGeometry(coreGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: p.cageColor,
      transparent: true,
      opacity: 0.65,
    });
    const cageLines = new THREE.LineSegments(cageGeo, cageMat);
    const coreGroup = new THREE.Group();
    coreGroup.add(coreMesh, cageLines);
    sculptureGroup.add(coreGroup);

    // 3. Precision Floating Emerald Halo Ring
    const haloSegs = tier === 'tablet' ? 64 : 96;
    const haloGeo = new THREE.TorusGeometry(2.08, 0.012, 12, haloSegs);
    const haloMat = new THREE.MeshStandardMaterial({
      color: p.haloColor,
      emissive: p.haloColor,
      emissiveIntensity: 0.55,
      metalness: 0.85,
      roughness: 0.18,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.rotation.set(Math.PI * 0.36, Math.PI * 0.16, 0);
    sculptureGroup.add(haloMesh);

    // 4. Restrained Ambient Mint Light Motes
    const moteCount = tier === 'tablet' ? 28 : 48;
    const motesGeo = buildAmbientMotes(moteCount);
    const moteMat = new THREE.PointsMaterial({
      color: p.moteColor,
      size: 0.03,
      transparent: true,
      opacity: 0.48,
      sizeAttenuation: true,
    });
    const motes = new THREE.Points(motesGeo, moteMat);
    scene.add(motes);

    handlesRef.current = {
      ribbonMat,
      coreMat,
      cageMat,
      edgeMat,
      haloMat,
      moteMat,
      ambientLight,
      keyLight,
      rimLight,
      backLight,
      scene,
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onFallback();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    // Smooth cursor parallax & scroll camera choreography
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollProgress = 0;

    const enablePointer = isPointerFineDevice();
    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };
    const onScroll = () => {
      const vh = window.innerHeight || 800;
      scrollProgress = Math.min(Math.max(window.scrollY / vh, 0), 1.4);
    };

    if (enablePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      container.addEventListener('pointerleave', onPointerLeave);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const handleResize = () => {
      const nextW = container.clientWidth;
      const nextH = container.clientHeight;
      if (nextW > 0 && nextH > 0) {
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH, false);
      }
    };
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);

    let isVisible = true;
    let isTabVisible = typeof document === 'undefined' ? true : !document.hidden;
    let rafId = 0;
    let disposed = false;

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries.some((entry) => entry.isIntersecting);
              if (isVisible && isTabVisible && !rafId && !disposed) {
                rafId = window.requestAnimationFrame(renderFrame);
              }
            },
            { threshold: 0.05 },
          )
        : null;
    intersectionObserver?.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isVisible && isTabVisible && !rafId && !disposed) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const startTime = performance.now();

    function renderFrame() {
      if (disposed || !isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }

      const elapsed = (performance.now() - startTime) * 0.001;
      smoothX += (pointerX - smoothX) * 0.06;
      smoothY += (pointerY - smoothY) * 0.06;

      // Sculptural floating motion + cursor rotation + scroll depth
      ribbonRig.rotation.y = -0.25 + elapsed * 0.22 + smoothX * 0.42 + scrollProgress * 0.55;
      ribbonRig.rotation.x = 0.42 + Math.sin(elapsed * 0.45) * 0.1 + smoothY * 0.28;

      coreGroup.rotation.y = -elapsed * 0.34 - smoothX * 0.28;
      coreGroup.rotation.x = elapsed * 0.16 + smoothY * 0.2;
      coreGroup.position.y = Math.sin(elapsed * 0.9) * 0.07;

      haloMesh.rotation.z = elapsed * 0.18;
      haloMesh.rotation.y = Math.PI * 0.16 - smoothX * 0.2;

      sculptureGroup.position.y = Math.sin(elapsed * 0.65) * 0.09 - scrollProgress * 0.22;

      motes.rotation.y = elapsed * 0.035 + smoothX * 0.08;
      motes.rotation.x = smoothY * 0.06;

      // Dynamic emerald rim light responds to cursor
      rimLight.position.x = -3.0 + smoothX * 2.4;
      rimLight.position.y = -1.4 - smoothY * 1.8;

      // Scroll-responsive studio camera
      camera.position.x = smoothX * 0.32;
      camera.position.y = 0.15 - smoothY * 0.22;
      camera.position.z = 7.1 + scrollProgress * 0.9;
      camera.lookAt(0, 0, 0);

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
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('scroll', onScroll);
      if (enablePointer) {
        window.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerleave', onPointerLeave);
      }
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      ribbonGeo.dispose();
      edgeTop.dispose();
      edgeBottom.dispose();
      ribbonMat.dispose();
      edgeMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      motesGeo.dispose();
      moteMat.dispose();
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
      ref={containerRef}
      data-testid="hero-3d-canvas-host"
      className="relative h-full min-h-[360px] w-full overflow-hidden lg:min-h-[580px]"
    />
  );
}

export default RibbonScene;
