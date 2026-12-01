
"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import type { Group } from "three";

function Sculpture() {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;

    const targetX = -state.pointer.y * 0.2;
    const targetY = state.pointer.x * 0.35;

    group.current.rotation.x +=
      (targetX - group.current.rotation.x) * delta * 1.5;

    group.current.rotation.y +=
      (targetY - group.current.rotation.y) * delta * 1.5;

    group.current.rotation.z += delta * 0.12;
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.3}
      floatIntensity={0.5}
    >
      <group ref={group}>
        <mesh>
          <torusKnotGeometry args={[1, 0.32, 180, 24, 2, 3]} />
          <MeshDistortMaterial
            color="#ff8658"
            metalness={0.75}
            roughness={0.2}
            distort={0.25}
            speed={2}
          />
        </mesh>

        <mesh rotation={[0.8, 0.3, 0]} scale={1.28}>
          <torusGeometry args={[1.35, 0.012, 12, 120]} />
          <meshStandardMaterial
            color="#6c9bff"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function HeroScene() {
  return (
    <div
      className="relative h-[340px] w-full sm:h-[460px] lg:h-[580px]"
      aria-label="Interactive 3D abstract sculpture"
    >
      <div className="absolute inset-8 rounded-full bg-primary/10 blur-3xl" />

      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.2} />

        <directionalLight
          position={[4, 5, 5]}
          intensity={3}
          color="#ffffff"
        />

        <pointLight
          position={[-4, -2, 3]}
          intensity={35}
          color="#ff7139"
        />

        <pointLight
          position={[3, 2, -3]}
          intensity={25}
          color="#6c9bff"
        />

        <Suspense fallback={null}>
          <Sculpture />

          <Sparkles
            count={45}
            scale={5}
            size={1.8}
            speed={0.3}
            color="#f4c95d"
          />
        </Suspense>
      </Canvas>

      <div className="pointer-events-none absolute bottom-8 right-4 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-4 py-2 text-xs text-muted backdrop-blur-md">
        Interactive 3D Experience
      </div>
    </div>
  );
}
