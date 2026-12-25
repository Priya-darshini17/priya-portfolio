import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { ThemeMode } from '@/types/locale';
import { isPointerFineDevice } from '@/features/hero3d/capabilities';

export interface HeroRobotSceneProps {
  readonly theme: ThemeMode;
  readonly isMobile: boolean;
  readonly waveSignal: number;
  readonly onFallback: () => void;
}

interface RobotThemePalette {
  readonly shellColor: number;
  readonly shellRoughness: number;
  readonly trimColor: number;
  readonly visorColor: number;
  readonly eyeColor: number;
  readonly eyeEmissive: number;
  readonly coreColor: number;
  readonly haloColor: number;
  readonly keyColor: number;
  readonly rimColor: number;
  readonly ambientIntensity: number;
  readonly envIntensity: number;
}

const DARK_ROBOT: RobotThemePalette = {
  shellColor: 0x132e25,
  shellRoughness: 0.22,
  trimColor: 0x0b1d17,
  visorColor: 0x040b08,
  eyeColor: 0x8af0c5,
  eyeEmissive: 0x00c98d,
  coreColor: 0x00c98d,
  haloColor: 0x00c98d,
  keyColor: 0xf2f8f4,
  rimColor: 0x00c98d,
  ambientIntensity: 0.55,
  envIntensity: 1.15,
};

const LIGHT_ROBOT: RobotThemePalette = {
  shellColor: 0xf7f8f2,
  shellRoughness: 0.16,
  trimColor: 0xd5f4e6,
  visorColor: 0x0b1f18,
  eyeColor: 0x8af0c5,
  eyeEmissive: 0x11a878,
  coreColor: 0x075b43,
  haloColor: 0x11a878,
  keyColor: 0xffffff,
  rimColor: 0x11a878,
  ambientIntensity: 0.85,
  envIntensity: 1.0,
};

/**
 * Builds a sleek, organic industrial-design rounded torso silhouette using
 * LatheGeometry (inspired by premium product design — zero boxy primitives).
 */
function buildSculptedTorsoGeometry(): THREE.LatheGeometry {
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -0.78),
    new THREE.Vector2(0.24, -0.74),
    new THREE.Vector2(0.42, -0.58),
    new THREE.Vector2(0.56, -0.25),
    new THREE.Vector2(0.62, 0.14),
    new THREE.Vector2(0.58, 0.45),
    new THREE.Vector2(0.46, 0.62),
    new THREE.Vector2(0.28, 0.68),
    new THREE.Vector2(0.0, 0.7),
  ];
  const geo = new THREE.LatheGeometry(profile, 40);
  geo.computeVertexNormals();
  return geo;
}

interface RobotHandles {
  shellMat: THREE.MeshPhysicalMaterial;
  trimMat: THREE.MeshStandardMaterial;
  visorMat: THREE.MeshPhysicalMaterial;
  eyeMat: THREE.MeshStandardMaterial;
  coreMat: THREE.MeshStandardMaterial;
  haloMat: THREE.MeshBasicMaterial;
  ambientLight: THREE.AmbientLight;
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.PointLight;
  scene: THREE.Scene;
}

/**
 * Interactive 3D Friendly Futuristic Robot Character (PORT-030).
 * - Sculpted organic-rounded ceramic torso, glossy visor head, animated blinking eyes,
 *   articulated arms & hands, glowing emerald core & hover halo.
 * - Idle: gentle floating hover, subtle body sway, natural eye blinks, pointer tracking.
 * - On click/tap (`waveSignal` increment): turns head to visitor, smiles with expressive
 *   eyes, raises right arm and performs a smooth 3-cycle friendly wave, then returns to idle.
 * - Full Dark & Light theme parity without recreating the WebGL context.
 */
export function HeroRobotScene({ theme, isMobile, waveSignal, onFallback }: HeroRobotSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);
  const handlesRef = useRef<RobotHandles | null>(null);
  const waveStartRef = useRef<number>(-10);

  // Trigger wave cleanly when waveSignal increments (no overlapping restarts)
  useEffect(() => {
    if (waveSignal > 0) {
      waveStartRef.current = performance.now();
    }
  }, [waveSignal]);

  // Live Dark <-> Light material & lighting parity
  useEffect(() => {
    const h = handlesRef.current;
    if (!h) {
      return;
    }
    const p = theme === 'dark' ? DARK_ROBOT : LIGHT_ROBOT;
    h.shellMat.color.setHex(p.shellColor);
    h.shellMat.roughness = p.shellRoughness;
    h.trimMat.color.setHex(p.trimColor);
    h.visorMat.color.setHex(p.visorColor);
    h.eyeMat.color.setHex(p.eyeColor);
    h.eyeMat.emissive.setHex(p.eyeEmissive);
    h.coreMat.color.setHex(p.coreColor);
    h.coreMat.emissive.setHex(p.coreColor);
    h.haloMat.color.setHex(p.haloColor);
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
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onFallback();
      return;
    }

    const maxDpr = isMobile ? 1.35 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 460;
    renderer.setSize(width, height, false);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.setAttribute('tabindex', '-1');
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.pointerEvents = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0, 0.35, 5.4);
    camera.lookAt(0, 0.15, 0);

    const p = initialThemeRef.current === 'dark' ? DARK_ROBOT : LIGHT_ROBOT;

    // Studio reflections via PMREM + RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = p.envIntensity;
    roomEnv.dispose();

    // Studio 3-point emerald lighting rig
    const ambientLight = new THREE.AmbientLight(0xffffff, p.ambientIntensity);
    const keyLight = new THREE.DirectionalLight(p.keyColor, 1.45);
    keyLight.position.set(3.5, 5.2, 4.8);
    const rimLight = new THREE.PointLight(p.rimColor, 7.5, 14, 1.5);
    rimLight.position.set(-2.6, 1.4, 2.6);
    const fillLight = new THREE.DirectionalLight(0x8af0c5, 0.45);
    fillLight.position.set(2.5, -1.5, -2.5);
    scene.add(ambientLight, keyLight, rimLight, fillLight);

    // High-craft PBR materials
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: p.shellColor,
      metalness: 0.12,
      roughness: p.shellRoughness,
      clearcoat: 0.95,
      clearcoatRoughness: 0.08,
    });

    const trimMat = new THREE.MeshStandardMaterial({
      color: p.trimColor,
      metalness: 0.45,
      roughness: 0.3,
    });

    const visorMat = new THREE.MeshPhysicalMaterial({
      color: p.visorColor,
      metalness: 0.15,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
    });

    const eyeMat = new THREE.MeshStandardMaterial({
      color: p.eyeColor,
      emissive: p.eyeEmissive,
      emissiveIntensity: 1.35,
      roughness: 0.15,
    });

    const coreMat = new THREE.MeshStandardMaterial({
      color: p.coreColor,
      emissive: p.coreColor,
      emissiveIntensity: 0.9,
      metalness: 0.3,
      roughness: 0.2,
    });

    const haloMat = new THREE.MeshBasicMaterial({
      color: p.haloColor,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    });

    // =========================================================================
    // ROBOT CHARACTER HIERARCHY
    // =========================================================================
    const robotRoot = new THREE.Group();
    scene.add(robotRoot);

    // 1. Sculpted Torso + Collar + Glowing Chest Core
    const torsoGeo = buildSculptedTorsoGeometry();
    const torsoMesh = new THREE.Mesh(torsoGeo, shellMat);
    torsoMesh.position.set(0, -0.35, 0);
    robotRoot.add(torsoMesh);

    const collarGeo = new THREE.TorusGeometry(0.32, 0.055, 16, 36);
    const collarMesh = new THREE.Mesh(collarGeo, trimMat);
    collarMesh.rotation.x = Math.PI / 2;
    collarMesh.position.set(0, 0.34, 0);
    robotRoot.add(collarMesh);

    const coreRingGeo = new THREE.TorusGeometry(0.16, 0.025, 14, 36);
    const coreRing = new THREE.Mesh(coreRingGeo, coreMat);
    coreRing.position.set(0, -0.18, 0.59);
    robotRoot.add(coreRing);

    const coreDotGeo = new THREE.SphereGeometry(0.075, 20, 20);
    const coreDot = new THREE.Mesh(coreDotGeo, eyeMat);
    coreDot.position.set(0, -0.18, 0.59);
    robotRoot.add(coreDot);

    // 2. Expressive Rounded Head + Glossy Curved Visor + Animated Eyes + Antenna
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.88, 0);
    robotRoot.add(headGroup);

    const headGeo = new THREE.SphereGeometry(0.62, 36, 32);
    headGeo.scale(1.14, 0.92, 0.96);
    const headMesh = new THREE.Mesh(headGeo, shellMat);
    headGroup.add(headMesh);

    // Glossy recessed visor face
    const visorGeo = new THREE.SphereGeometry(
      0.56,
      32,
      24,
      -Math.PI * 0.34,
      Math.PI * 0.68,
      0.92,
      1.12,
    );
    visorGeo.scale(1.13, 0.92, 1.0);
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.rotation.y = Math.PI * 0.5;
    visorMesh.position.set(0, -0.02, 0.065);
    headGroup.add(visorMesh);

    // Animated expressive pill eyes
    const eyeGeo = new THREE.CapsuleGeometry(0.068, 0.09, 10, 16);
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.21, 0.02, 0.585);
    leftEye.rotation.z = 0.06;
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.21, 0.02, 0.585);
    rightEye.rotation.z = -0.06;
    headGroup.add(leftEye, rightEye);

    // Subtle ear pods
    const earGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.09, 24);
    earGeo.rotateZ(Math.PI / 2);
    const earLeft = new THREE.Mesh(earGeo, trimMat);
    earLeft.position.set(-0.71, 0.0, 0);
    const earRight = new THREE.Mesh(earGeo, trimMat);
    earRight.position.set(0.71, 0.0, 0);
    headGroup.add(earLeft, earRight);

    // Sleek center antenna with glowing mint orb
    const stemGeo = new THREE.CylinderGeometry(0.022, 0.032, 0.24, 12);
    const stemMesh = new THREE.Mesh(stemGeo, trimMat);
    stemMesh.position.set(0, 0.64, -0.04);
    const tipGeo = new THREE.SphereGeometry(0.065, 18, 18);
    const tipMesh = new THREE.Mesh(tipGeo, eyeMat);
    tipMesh.position.set(0, 0.78, -0.04);
    headGroup.add(stemMesh, tipMesh);

    // 3. Articulated Left Arm (resting balance)
    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.76, 0.16, 0);
    robotRoot.add(leftArmPivot);

    const shoulderGeo = new THREE.SphereGeometry(0.125, 20, 20);
    const upperArmGeo = new THREE.CapsuleGeometry(0.11, 0.34, 10, 18);
    const handGeo = new THREE.SphereGeometry(0.135, 20, 20);
    handGeo.scale(0.95, 1.12, 0.78);

    const leftShoulder = new THREE.Mesh(shoulderGeo, trimMat);
    const leftUpper = new THREE.Mesh(upperArmGeo, shellMat);
    leftUpper.position.set(-0.04, -0.28, 0.04);
    leftUpper.rotation.z = -0.14;
    const leftHand = new THREE.Mesh(handGeo, trimMat);
    leftHand.position.set(-0.08, -0.58, 0.08);
    leftArmPivot.add(leftShoulder, leftUpper, leftHand);

    // 4. Articulated Right Arm + Forearm Pivot (Friendly Wave Arm!)
    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.76, 0.16, 0);
    robotRoot.add(rightArmPivot);

    const rightShoulder = new THREE.Mesh(shoulderGeo, trimMat);
    const rightUpper = new THREE.Mesh(upperArmGeo, shellMat);
    rightUpper.position.set(0.04, -0.24, 0.04);
    rightUpper.rotation.z = 0.14;
    rightArmPivot.add(rightShoulder, rightUpper);

    const rightForearmPivot = new THREE.Group();
    rightForearmPivot.position.set(0.08, -0.44, 0.06);
    rightArmPivot.add(rightForearmPivot);

    const forearmGeo = new THREE.CapsuleGeometry(0.095, 0.22, 10, 16);
    const rightForearm = new THREE.Mesh(forearmGeo, shellMat);
    rightForearm.position.set(0.0, -0.14, 0.02);

    const rightHand = new THREE.Mesh(handGeo, trimMat);
    rightHand.position.set(0.0, -0.32, 0.04);
    // Cute rounded thumb hint
    const thumbGeo = new THREE.CapsuleGeometry(0.036, 0.07, 8, 12);
    const rightThumb = new THREE.Mesh(thumbGeo, eyeMat);
    rightThumb.position.set(-0.11, -0.29, 0.07);
    rightThumb.rotation.z = 0.55;
    rightForearmPivot.add(rightForearm, rightHand, rightThumb);

    // 5. Floating Hover Base Aura Ring
    const hoverHaloGeo = new THREE.RingGeometry(0.36, 0.54, 48);
    const hoverHalo = new THREE.Mesh(hoverHaloGeo, haloMat);
    hoverHalo.rotation.x = -Math.PI / 2;
    hoverHalo.position.set(0, -1.32, 0);
    scene.add(hoverHalo);

    handlesRef.current = {
      shellMat,
      trimMat,
      visorMat,
      eyeMat,
      coreMat,
      haloMat,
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

    // Pointer tracking
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const enablePointer = isPointerFineDevice();
    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      pointerX = Math.min(
        Math.max(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1.2),
        1.2,
      );
      pointerY = Math.min(
        Math.max(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1.2),
        1.2,
      );
    };

    if (enablePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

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
    const WAVE_DURATION = 2.6; // seconds

    function renderFrame() {
      if (disposed || !isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }

      const now = performance.now();
      const elapsed = (now - startTime) * 0.001;
      const waveElapsed = (now - waveStartRef.current) * 0.001;
      const isWaving = waveStartRef.current > 0 && waveElapsed >= 0 && waveElapsed < WAVE_DURATION;

      smoothX += (pointerX - smoothX) * 0.07;
      smoothY += (pointerY - smoothY) * 0.07;

      // Smooth envelope (0 -> 1 -> 0) for wave interaction
      let waveEnv = 0;
      if (isWaving) {
        if (waveElapsed < 0.35) {
          waveEnv = waveElapsed / 0.35;
        } else if (waveElapsed > WAVE_DURATION - 0.45) {
          waveEnv = Math.max((WAVE_DURATION - waveElapsed) / 0.45, 0);
        } else {
          waveEnv = 1;
        }
        // Smoothstep easing
        waveEnv = waveEnv * waveEnv * (3 - 2 * waveEnv);
      }

      // Gentle hover breathing + cheerful lift during wave
      const floatY = Math.sin(elapsed * 2.1) * 0.09 + waveEnv * 0.14;
      robotRoot.position.y = floatY;
      robotRoot.rotation.y = Math.sin(elapsed * 0.85) * 0.08 * (1 - waveEnv) + smoothX * 0.12;
      robotRoot.rotation.z = Math.sin(elapsed * 1.1) * 0.03 * (1 - waveEnv);

      // Head looks toward pointer in idle, turns directly toward visitor & tilts warmly when waving
      const targetHeadY = smoothX * 0.32 * (1 - waveEnv);
      const targetHeadX = smoothY * 0.18 * (1 - waveEnv) - waveEnv * 0.06;
      const targetHeadZ = waveEnv * 0.13;
      headGroup.rotation.y += (targetHeadY - headGroup.rotation.y) * 0.12;
      headGroup.rotation.x += (targetHeadX - headGroup.rotation.x) * 0.12;
      headGroup.rotation.z += (targetHeadZ - headGroup.rotation.z) * 0.12;

      // Periodic natural eye blink (~every 3.4s) + happy expressive squint while waving
      const blinkCycle = elapsed % 3.4;
      const isBlinking = !isWaving && blinkCycle > 3.24 && blinkCycle < 3.38;
      const eyeScaleY = isBlinking ? 0.12 : isWaving ? 0.78 : 1.0;
      const eyeScaleX = isWaving ? 1.18 : 1.0;
      leftEye.scale.y += (eyeScaleY - leftEye.scale.y) * 0.35;
      rightEye.scale.y += (eyeScaleY - rightEye.scale.y) * 0.35;
      leftEye.scale.x += (eyeScaleX - leftEye.scale.x) * 0.2;
      rightEye.scale.x += (eyeScaleX - rightEye.scale.x) * 0.2;
      eyeMat.emissiveIntensity = isWaving ? 1.85 : 1.3;

      // Articulated Right Arm Wave + Left Arm subtle balance
      const waveOsc = isWaving ? Math.sin((waveElapsed - 0.25) * 14.5) * 0.42 * waveEnv : 0;
      rightArmPivot.rotation.z = 0.08 + waveEnv * 2.38;
      rightArmPivot.rotation.x = -waveEnv * 0.28;
      rightForearmPivot.rotation.z = waveOsc;
      rightForearmPivot.rotation.x = -waveEnv * 0.22;

      leftArmPivot.rotation.z = -0.06 - Math.sin(elapsed * 2.1) * 0.04 - waveEnv * 0.18;

      // Subtle breathing pulse on hover halo
      const haloScale = 1.0 - floatY * 0.35;
      hoverHalo.scale.set(haloScale, haloScale, 1);
      haloMat.opacity = 0.36 + waveEnv * 0.22;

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
      if (enablePointer) {
        window.removeEventListener('pointermove', onPointerMove);
      }
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          (obj.geometry as THREE.BufferGeometry).dispose();
        }
      });
      shellMat.dispose();
      trimMat.dispose();
      visorMat.dispose();
      eyeMat.dispose();
      coreMat.dispose();
      haloMat.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isMobile, onFallback]);

  return <div ref={hostRef} data-testid="hero-robot-3d-canvas" className="h-full w-full" />;
}

export default HeroRobotScene;
