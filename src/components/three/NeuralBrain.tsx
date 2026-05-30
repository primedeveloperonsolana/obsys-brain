'use client';

import { useRef, useMemo, useEffect, useState } from 'react';
import { useFrame, Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField, Noise } from '@react-three/postprocessing';
import * as THREE from 'three';

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function BrainParticles({ count = 5000 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const [organized, setOrganized] = useState(false);

  const { positions, targetPositions, colors } = useMemo(() => {
    const rand = seededRandom(42);
    const pos = new Float32Array(count * 3);
    const target = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 25;
      pos[i * 3 + 1] = (rand() - 0.5) * 25;
      pos[i * 3 + 2] = (rand() - 0.5) * 25;

      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const r = 2.0 + Math.sin(theta * 2) * 0.3 + Math.cos(phi * 3) * 0.2;
      const asym = 1 + 0.15 * Math.sin(theta * 1.5) * Math.cos(phi * 2);

      target[i * 3] = r * asym * Math.sin(phi) * Math.cos(theta);
      target[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.9;
      target[i * 3 + 2] = r * Math.cos(phi) * 0.85;

      const hue = 0.55 + Math.sin(theta * 0.5 + phi) * 0.12;
      const color = new THREE.Color().setHSL(hue, 0.8, 0.4 + rand() * 0.4);
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }

    return { positions: pos, targetPositions: target, colors: col };
  }, [count]);

  useEffect(() => {
    const timer = setTimeout(() => setOrganized(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const posArray = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      if (organized) {
        const speed = 0.008 + Math.sin(time * 0.4 + i * 0.001) * 0.004;
        posArray[i3] += (targetPositions[i3] - posArray[i3]) * speed;
        posArray[i3 + 1] += (targetPositions[i3 + 1] - posArray[i3 + 1]) * speed;
        posArray[i3 + 2] += (targetPositions[i3 + 2] - posArray[i3 + 2]) * speed;
      } else {
        posArray[i3] += Math.sin(time * 0.7 + i * 0.01) * 0.015;
        posArray[i3 + 1] += Math.cos(time * 0.5 + i * 0.02) * 0.015;
        posArray[i3 + 2] += Math.sin(time * 0.6 + i * 0.015) * 0.015;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function NeuralConnections({ count = 2000 }: { count?: number }) {
  const linesRef = useRef<THREE.LineSegments>(null);
  const rand = useMemo(() => seededRandom(123), []);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 6);
    const col = new Float32Array(count * 6);
    let idx = 0;

    for (let i = 0; i < count; i++) {
      const theta1 = rand() * Math.PI * 2;
      const phi1 = Math.acos(2 * rand() - 1);
      const r1 = 2.0 + Math.sin(theta1 * 2) * 0.3;
      const asym1 = 1 + 0.15 * Math.sin(theta1 * 1.5) * Math.cos(phi1 * 2);

      const theta2 = theta1 + (rand() - 0.5) * 0.4;
      const phi2 = phi1 + (rand() - 0.5) * 0.4;
      const r2 = r1 + (rand() - 0.5) * 0.4;
      const asym2 = 1 + 0.15 * Math.sin(theta2 * 1.5) * Math.cos(phi2 * 2);

      const x1 = r1 * asym1 * Math.sin(phi1) * Math.cos(theta1);
      const y1 = r1 * Math.sin(phi1) * Math.sin(theta1) * 0.9;
      const z1 = r1 * Math.cos(phi1) * 0.85;
      const x2 = r2 * asym2 * Math.sin(phi2) * Math.cos(theta2);
      const y2 = r2 * Math.sin(phi2) * Math.sin(theta2) * 0.9;
      const z2 = r2 * Math.cos(phi2) * 0.85;

      const dist = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2);
      if (dist > 1.8) continue;

      pos[idx * 6] = x1;
      pos[idx * 6 + 1] = y1;
      pos[idx * 6 + 2] = z1;
      pos[idx * 6 + 3] = x2;
      pos[idx * 6 + 4] = y2;
      pos[idx * 6 + 5] = z2;

      const c = new THREE.Color().setHSL(0.55 + rand() * 0.15, 0.6, 0.3 + rand() * 0.2);
      col[idx * 6] = c.r;
      col[idx * 6 + 1] = c.g;
      col[idx * 6 + 2] = c.b;
      col[idx * 6 + 3] = c.r;
      col[idx * 6 + 4] = c.g;
      col[idx * 6 + 5] = c.b;
      idx++;
    }

    return {
      positions: pos.slice(0, idx * 6),
      colors: col.slice(0, idx * 6),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <lineBasicMaterial vertexColors transparent opacity={0.1} blending={THREE.AdditiveBlending} depthWrite={false} />
    </lineSegments>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={0.3} />
      <group ref={groupRef}>
        <BrainParticles count={5000} />
        <NeuralConnections count={2000} />
      </group>
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        enableZoom={true}
        enablePan={false}
        rotateSpeed={0.5}
        zoomSpeed={0.8}
        maxDistance={15}
        minDistance={5}
      />
      <EffectComposer>
        <Bloom luminanceThreshold={0.05} luminanceSmoothing={0.85} height={300} intensity={1.2} />
        <DepthOfField focusDistance={0} focalLength={0.01} bokehScale={0.5} />
        <Noise opacity={0.02} />
      </EffectComposer>
    </>
  );
}

export default function NeuralBrain() {
  return (
    <div className="w-full h-[60vh] md:h-[80vh]">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 55 }}
        dpr={[1, 2]}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
