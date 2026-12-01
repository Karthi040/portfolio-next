
"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import type { Group } from "three";

function Robot() {
  const robot = useRef<Group>(null);
  const wavingArm = useRef<Group>(null);

  useFrame((state, delta) => {
    if (robot.current) {
      robot.current.rotation.y +=
        (state.pointer.x * 0.35 - robot.current.rotation.y) *
        delta * 2;

      robot.current.rotation.x +=
        (-state.pointer.y * 0.12 - robot.current.rotation.x) *
        delta * 2;
    }

    if (wavingArm.current) {
      wavingArm.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 2.5) * 0.16 - 0.5;
    }
  });

  return (
    <Float speed={1.5} floatIntensity={0.35} rotationIntensity={0.12}>
      <group ref={robot} position={[0, -0.2, 0]} scale={1.05}>
        <mesh position={[0, -0.65, 0]}>
          <capsuleGeometry args={[0.48, 0.55, 8, 16]} />
          <meshStandardMaterial color="#6c9bff" metalness={0.35} roughness={0.3} />
        </mesh>

        <mesh position={[0, 0.35, 0]}>
          <sphereGeometry args={[0.65, 40, 40]} />
          <meshStandardMaterial color="#f0f3fa" metalness={0.18} roughness={0.28} />
        </mesh>

        <mesh position={[0, 0.35, 0.56]} scale={[1, 0.7, 0.18]}>
          <sphereGeometry args={[0.49, 32, 24]} />
          <meshStandardMaterial color="#14213d" />
        </mesh>

        {[-0.19, 0.19].map((x) => (
          <mesh key={x} position={[x, 0.39, 0.65]}>
            <sphereGeometry args={[0.065, 20, 20]} />
            <meshStandardMaterial
              color="#67e8f9"
              emissive="#67e8f9"
              emissiveIntensity={2.5}
            />
          </mesh>
        ))}

        <mesh position={[0, 1.02, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.22, 12]} />
          <meshStandardMaterial color="#f4c95d" />
        </mesh>

        <mesh position={[0, 1.15, 0]}>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshStandardMaterial color="#ff8658" emissive="#ff8658" emissiveIntensity={1.5} />
        </mesh>

        <group ref={wavingArm} position={[0.58, -0.28, 0]} rotation={[0, 0, -0.5]}>
          <mesh position={[0, 0.2, 0]}>
            <capsuleGeometry args={[0.12, 0.34, 6, 12]} />
            <meshStandardMaterial color="#f0f3fa" />
          </mesh>
          <mesh position={[0, 0.48, 0]}>
            <sphereGeometry args={[0.15, 20, 20]} />
            <meshStandardMaterial color="#ff8658" />
          </mesh>
        </group>

        <group position={[-0.58, -0.38, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.12, 0.34, 6, 12]} />
            <meshStandardMaterial color="#f0f3fa" />
          </mesh>
        </group>

        {[-0.25, 0.25].map((x) => (
          <mesh key={x} position={[x, -1.2, 0.06]}>
            <sphereGeometry args={[0.2, 20, 20]} />
            <meshStandardMaterial color="#14213d" />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export function ContactCharacter() {
  return (
    <div className="relative h-[340px] w-full sm:h-[430px]">
      <div className="absolute inset-10 rounded-full bg-primary/15 blur-3xl" />

      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.8} />
        <directionalLight position={[3, 5, 5]} intensity={3} />
        <pointLight position={[-3, 1, 3]} intensity={25} color="#6c9bff" />
        <pointLight position={[3, 2, -2]} intensity={20} color="#ff8658" />

        <Suspense fallback={null}>
          <Robot />
          <Sparkles count={35} scale={3.5} size={2} speed={0.35} color="#f4c95d" />
        </Suspense>
      </Canvas>
    </div>
  );
}
