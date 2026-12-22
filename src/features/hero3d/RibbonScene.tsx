import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ThemeMode } from '@/types/locale';
import { isPointerFineDevice } from './capabilities';
import type { Hero3dTier } from './capabilities';

export interface RibbonSceneProps {
  readonly theme: ThemeMode;
  readonly tier: Exclude<Hero3dTier, 'fallback'>;
  readonly onFallback: () => void;
}

interface ThemePalette3D {
  readonly ribbonColor: number;
  readonly ribbonEmissive: number;
  readonly emissiveIntensity: number;
  readonly edgeColor: number;
  readonly keyLightColor: number;
  readonly rimLightColor: number;
  readonly ambientIntensity: number;
}

const DARK_PALETTE: ThemePalette3D = {
  ribbonColor: 0x17202a,
  ribbonEmissive: 0x064e3b,
  emissiveIntensity: 0.42,
  edgeColor: 0x34d399,
  keyLightColor: 0xf3f5f7,
  rimLightColor: 0x10b981,
  ambientIntensity: 0.65,
};

const LIGHT_PALETTE: ThemePalette3D = {
  ribbonColor: 0xe6ece7,
  ribbonEmissive: 0x047857,
  emissiveIntensity: 0.16,
  edgeColor: 0x047857,
  keyLightColor: 0xffffff,
  rimLightColor: 0x047857,
  ambientIntensity: 0.95,
};

function buildRibbonGeometry(lengthSegments: number, widthSegments: number): THREE.BufferGeometry {
  const vertexCount = (lengthSegments + 1) * (widthSegments + 1);
  const positions = new Float32Array(vertexCount * 3);
  const indices: number[] = [];

  let ptr = 0;
  for (let i = 0; i <= lengthSegments; i++) {
    const u = i / lengthSegments;
    const t = (u - 0.5) * Math.PI * 2.1;

    // Flowing sculptural S-curve spine
    const cx = Math.sin(t * 0.85) * 1.15;
    const cy = (u - 0.5) * 3.1;
    const cz = Math.cos(t * 0.85) * 0.55;

    // Smooth twist along ribbon length
    const twist = u * Math.PI * 1.15;
    const halfWidth = 0.42 + Math.sin(u * Math.PI) * 0.14;

    for (let j = 0; j <= widthSegments; j++) {
      const v = j / widthSegments - 0.5;
      const offset = v * 2 * halfWidth;

      const x = cx + Math.cos(twist) * offset;
      const y = cy + Math.sin(twist * 0.6) * offset * 0.28;
      const z = cz + Math.sin(twist) * offset;

      positions[ptr++] = x;
      positions[ptr++] = y;
      positions[ptr++] = z;
    }
  }

  for (let i = 0; i < lengthSegments; i++) {
    for (let j = 0; j < widthSegments; j++) {
      const a = i * (widthSegments + 1) + j;
      const b = a + widthSegments + 1;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function buildEdgeLineGeometry(lengthSegments: number): THREE.BufferGeometry {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= lengthSegments; i++) {
    const u = i / lengthSegments;
    const t = (u - 0.5) * Math.PI * 2.1;
    const cx = Math.sin(t * 0.85) * 1.15;
    const cy = (u - 0.5) * 3.1;
    const cz = Math.cos(t * 0.85) * 0.55;
    const twist = u * Math.PI * 1.15;
    const halfWidth = 0.44 + Math.sin(u * Math.PI) * 0.14;

    points.push(
      new THREE.Vector3(
        cx + Math.cos(twist) * halfWidth,
        cy + Math.sin(twist * 0.6) * halfWidth * 0.28,
        cz + Math.sin(twist) * halfWidth,
      ),
    );
  }
  return new THREE.BufferGeometry().setFromPoints(points);
}

/**
 * Isolated procedural Three.js flowing 3D ribbon scene (PORT-007).
 * Dynamically imported so Three.js never blocks initial hero paint or loads
 * for reduced-motion, saveData, mobile, or WebGL-unavailable visitors.
 */
export function RibbonScene({ theme, tier, onFallback }: RibbonSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const edgeMaterialRef = useRef<THREE.LineBasicMaterial | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);

  // Sync theme palette without recreating the WebGL context
  useEffect(() => {
    const palette = initialThemeRef.current === 'dark' ? DARK_PALETTE : LIGHT_PALETTE;
    if (materialRef.current) {
      materialRef.current.color.setHex(palette.ribbonColor);
      materialRef.current.emissive.setHex(palette.ribbonEmissive);
      materialRef.current.emissiveIntensity = palette.emissiveIntensity;
    }
    if (edgeMaterialRef.current) {
      edgeMaterialRef.current.color.setHex(palette.edgeColor);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.setHex(palette.rimLightColor);
    }
    if (keyLightRef.current) {
      keyLightRef.current.color.setHex(palette.keyLightColor);
    }
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = palette.ambientIntensity;
    }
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
        powerPreference: 'low-power',
      });
    } catch {
      onFallback();
      return;
    }

    const maxDpr = tier === 'tablet' ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 460;
    renderer.setSize(width, height, false);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.setAttribute('tabindex', '-1');
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, 0, 5.2);

    const palette = initialThemeRef.current === 'dark' ? DARK_PALETTE : LIGHT_PALETTE;

    const ambientLight = new THREE.AmbientLight(0xffffff, palette.ambientIntensity);
    const keyLight = new THREE.DirectionalLight(palette.keyLightColor, 1.35);
    keyLight.position.set(3.5, 4, 4);
    const rimLight = new THREE.DirectionalLight(palette.rimLightColor, 1.8);
    rimLight.position.set(-4, -2.5, 3);

    ambientLightRef.current = ambientLight;
    keyLightRef.current = keyLight;
    rimLightRef.current = rimLight;
    scene.add(ambientLight, keyLight, rimLight);

    const lengthSegments = tier === 'tablet' ? 64 : 96;
    const widthSegments = tier === 'tablet' ? 10 : 14;

    const ribbonGeometry = buildRibbonGeometry(lengthSegments, widthSegments);
    const ribbonMaterial = new THREE.MeshStandardMaterial({
      color: palette.ribbonColor,
      emissive: palette.ribbonEmissive,
      emissiveIntensity: palette.emissiveIntensity,
      metalness: 0.42,
      roughness: 0.28,
      side: THREE.DoubleSide,
    });
    materialRef.current = ribbonMaterial;

    const edgeGeometry = buildEdgeLineGeometry(lengthSegments);
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: palette.edgeColor,
      transparent: true,
      opacity: 0.82,
    });
    edgeMaterialRef.current = edgeMaterial;

    const group = new THREE.Group();
    const ribbonMesh = new THREE.Mesh(ribbonGeometry, ribbonMaterial);
    const edgeLine = new THREE.Line(edgeGeometry, edgeMaterial);
    group.add(ribbonMesh, edgeLine);
    scene.add(group);

    let rafId = 0;
    let isInViewport = true;
    let isTabVisible = document.visibilityState !== 'hidden';
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const pointerFine = isPointerFineDevice();

    const onPointerMove = (event: PointerEvent) => {
      if (!pointerFine) {
        return;
      }
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return;
      }
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = Math.max(-0.22, Math.min(0.22, nx * 0.22));
      targetRotX = Math.max(-0.16, Math.min(0.16, ny * 0.16));
    };

    const onPointerLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(rafId);
      onFallback();
    };

    const onResize = () => {
      const nextW = container.clientWidth || 400;
      const nextH = container.clientHeight || 460;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH, false);
    };

    const animate = (now: number) => {
      if (!isInViewport || !isTabVisible) {
        rafId = 0;
        return;
      }
      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += delta;

      // Smooth damped pointer interpolation + restrained ambient float
      currentRotX += (targetRotX - currentRotX) * 0.06;
      currentRotY += (targetRotY - currentRotY) * 0.06;

      group.rotation.x = currentRotX + Math.sin(elapsed * 0.45) * 0.08;
      group.rotation.y = currentRotY + Math.cos(elapsed * 0.35) * 0.24;
      group.rotation.z = Math.sin(elapsed * 0.25) * 0.06;
      group.position.y = Math.sin(elapsed * 0.6) * 0.08;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (rafId === 0 && isInViewport && isTabVisible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState !== 'hidden';
      if (isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const first = entries[0];
          isInViewport = first ? first.isIntersecting : true;
          if (isInViewport) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(container);
    }

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    startLoop();

    return () => {
      stopLoop();
      observer?.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      ribbonGeometry.dispose();
      ribbonMaterial.dispose();
      edgeGeometry.dispose();
      edgeMaterial.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onFallback, tier]);

  return (
    <div
      ref={containerRef}
      data-testid="hero-3d-canvas-host"
      aria-hidden="true"
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-subtle)] lg:aspect-[5/6]"
    />
  );
}

export default RibbonScene;
