"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useHydrated } from "@/hooks/useHydrated";

function ChromeKnotMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.28;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.45) * 0.22;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.5}>
      <mesh ref={meshRef} castShadow={false} receiveShadow={false}>
        <torusKnotGeometry args={[0.92, 0.31, 220, 48, 2, 3]} />
        <meshPhysicalMaterial
          color="#E6E8EC"
          metalness={1}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={1.6}
        />
      </mesh>
    </Float>
  );
}

interface LiquidChromeCanvasProps {
  className?: string;
  interactive?: boolean;
}

/**
 * Self-contained React Three Fiber liquid chrome sculpture.
 * Uses local procedural <Lightformer> softboxes inside <Environment> so WebGL
 * reflections work 100% offline with zero external HDRI fetches.
 */
export function LiquidChromeCanvas({
  className = "h-72 w-72",
  interactive = true,
}: LiquidChromeCanvasProps) {
  const hydrated = useHydrated();

  if (!hydrated) {
    return <div className={className} aria-label="Interactive 3D Liquid Chrome Sculpture" />;
  }

  return (
    <div className={className} aria-label="Interactive 3D Liquid Chrome Sculpture">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.2], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[4, 6, 4]} intensity={2.2} color="#FFFFFF" />
          <directionalLight position={[-4, -3, 2]} intensity={1.4} color="#F2B4C6" />
          <ChromeKnotMesh />
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 1]}>
              <Lightformer
                form="rect"
                intensity={3.5}
                color="#FFFFFF"
                scale={[10, 4, 1]}
                position={[0, 5, -5]}
              />
              <Lightformer
                form="rect"
                intensity={2.4}
                color="#FCE8EE"
                scale={[8, 3, 1]}
                position={[-5, 2, 3]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2.8}
                color="#DB859F"
                scale={[8, 3, 1]}
                position={[4, -4, 3]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="ring"
                intensity={1.8}
                color="#FFFFFF"
                scale={6}
                position={[0, -5, 0]}
                target={[0, 0, 0]}
              />
            </group>
          </Environment>
          {interactive && (
            <OrbitControls enableZoom={false} enablePan={false} dampingFactor={0.05} />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
