'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import type { MotionValue } from 'framer-motion';
import * as THREE from 'three';
import { AboutModel } from './AboutModel';

// One coherent scene, three narrative states driven by scroll progress (0→1):
//  curiosity   (0.00–0.33) creature alone, single key light, slow push-in
//  understanding (0.33–0.66) signal rings appear, light widens, camera orbits slightly
//  engineering (0.66–1.00) geometric frame + ground structure resolve, full light
// Rendering is on-demand (frameloop="demand"): frames are requested only while
// scroll progress is changing and the rig is still converging.

// Scene accent follows the active theme's --accent token (silver blue on
// dark, slate blue on light) so rings/frame stay legible on either canvas.
// The GLB and its embedded colours are untouched.
function readAccent(): string {
  try {
    return getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#A6B9C9';
  } catch {
    return '#A6B9C9';
  }
}

function segment(p: number, start: number, end: number) {
  return THREE.MathUtils.clamp((p - start) / (end - start), 0, 1);
}
function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

function Rig({ progress, accent }: { progress: MotionValue<number>; accent: string }) {
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const rimLight = useRef<THREE.PointLight>(null);
  const fillLight = useRef<THREE.PointLight>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const frameRef = useRef<THREE.Group>(null);
  const groundRef = useRef<THREE.Group>(null);
  const sceneGroupRef = useRef<THREE.Group>(null);
  const { camera, invalidate, size } = useThree();
  const settled = useRef(false);

  const ringMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: accent,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    [accent],
  );
  const frameMaterial = useMemo(
    () => new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0 }),
    [accent],
  );
  const groundMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: accent,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    [accent],
  );

  const edges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(3.9, 3.9, 3.9)),
    [],
  );

  useEffect(() => {
    const unsubscribe = progress.on('change', () => {
      settled.current = false;
      invalidate();
    });
    return unsubscribe;
  }, [progress, invalidate]);

  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const frameMatRef = useRef<THREE.LineBasicMaterial>(null);
  const groundMatRef = useRef<THREE.MeshBasicMaterial>(null);

  useEffect(() => {
    ringMatRef.current = ringMaterial;
    frameMatRef.current = frameMaterial;
    groundMatRef.current = groundMaterial;
  }, [ringMaterial, frameMaterial, groundMaterial]);

  useEffect(
    () => () => {
      edges.dispose();
      ringMaterial.dispose();
      frameMaterial.dispose();
      groundMaterial.dispose();
    },
    [edges, ringMaterial, frameMaterial, groundMaterial],
  );

  useFrame(() => {
    const p = progress.get();
    const understanding = smooth(segment(p, 0.3, 0.48)) * (1 - smooth(segment(p, 0.82, 0.98)) * 0.35);
    const engineering = smooth(segment(p, 0.62, 0.82));

    // Portrait aspects (mobile/tablet): lift the scene into the upper frame so
    // the narrative card at the bottom never covers the creature, and dolly out.
    const portrait = size.width / Math.max(size.height, 1) < 0.9;
    if (sceneGroupRef.current) {
      sceneGroupRef.current.position.y = THREE.MathUtils.lerp(
        sceneGroupRef.current.position.y,
        portrait ? 1.05 : 0,
        0.2,
      );
    }

    // Camera choreography: close and still → slight orbit → resolved wider frame.
    const orbit = smooth(segment(p, 0.33, 0.66));
    const resolve = smooth(segment(p, 0.66, 0.9));
    const targetPos = new THREE.Vector3(
      THREE.MathUtils.lerp(0.6, 2.4, orbit) + THREE.MathUtils.lerp(0, -1.2, resolve),
      THREE.MathUtils.lerp(0.5, 1.15, resolve),
      (THREE.MathUtils.lerp(7.4, 8.6, resolve) + orbit * 0.4) * (portrait ? 1.32 : 1),
    );
    const before = camera.position.clone();
    camera.position.lerp(targetPos, 0.12);
    camera.lookAt(0, 0.05, 0);
    const cameraMoved = before.distanceTo(camera.position) > 0.0005;

    // Environment resolves around the creature as understanding grows.
    if (ringMatRef.current) ringMatRef.current.opacity = understanding * 0.55;
    if (frameMatRef.current) frameMatRef.current.opacity = engineering * 0.8;
    if (groundMatRef.current) groundMatRef.current.opacity = engineering * 0.3;
    if (ringsRef.current) {
      ringsRef.current.rotation.z = p * 1.4;
      ringsRef.current.rotation.x = 0.35 + p * 0.5;
    }
    if (frameRef.current) frameRef.current.rotation.y = p * 0.6;
    if (groundRef.current) groundRef.current.rotation.y = -p * 0.4;

    // Lighting tells the same story: single key → rim → full, even rig.
    if (keyLight.current) keyLight.current.intensity = THREE.MathUtils.lerp(2.4, 3.0, engineering);
    if (rimLight.current) rimLight.current.intensity = 14 * understanding + 10 * engineering;
    if (fillLight.current) fillLight.current.intensity = 18 * engineering;

    if (cameraMoved || !settled.current) {
      settled.current = cameraMoved === false;
      invalidate();
    }
  });

  return (
    <group ref={sceneGroupRef}>
      <ambientLight intensity={0.35} />
      <directionalLight ref={keyLight} position={[4, 6, 6]} intensity={2.4} />
      <pointLight ref={rimLight} position={[-5, 2, -3]} color={accent} intensity={0} distance={18} />
      <pointLight ref={fillLight} position={[0, -2, 6]} color="#f3f4f1" intensity={0} distance={20} />

      <Suspense fallback={null}>
        <AboutModel />
      </Suspense>

      {/* Understanding: signal rings gather around the creature */}
      <group ref={ringsRef}>
        {[2.15, 2.55, 2.95].map((radius, i) => (
          <mesh key={radius} material={ringMaterial} rotation={[0.4 * i, 0.3 * i, 0]}>
            <torusGeometry args={[radius, 0.008, 8, 96]} />
          </mesh>
        ))}
      </group>

      {/* Engineering: a coherent geometric frame + ground structure */}
      <group ref={frameRef}>
        <lineSegments geometry={edges} material={frameMaterial} />
      </group>
      <group ref={groundRef} position={[0, -1.95, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        {[1.6, 2.3, 3.0].map((radius) => (
          <mesh key={radius} material={groundMaterial}>
            <ringGeometry args={[radius, radius + 0.02, 96]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function CreatureScene({ progress }: { progress: MotionValue<number> }) {
  const [dprCap, setDprCap] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 1.25 : 1.5,
  );
  const [accent, setAccent] = useState(readAccent);

  // Follow runtime theme switches: the inline init script and ThemeToggle
  // change classes on <html>, which restyles --accent.
  useEffect(() => {
    const update = () => setAccent(readAccent());
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <Canvas
      frameloop='demand'
      dpr={dprCap}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      camera={{ position: [0.6, 0.4, 7.4], fov: 35, near: 0.1, far: 60 }}
      aria-hidden='true'
    >
      <PerformanceMonitor onDecline={() => setDprCap(1)} />
      <Rig progress={progress} accent={accent} />
    </Canvas>
  );
}
