
"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type { Group, Mesh } from "three";

function BeeModel() {
  const bee = useRef<Group>(null);
  const leftWing = useRef<Mesh>(null);
  const rightWing = useRef<Mesh>(null);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (bee.current) {
      bee.current.rotation.y = Math.sin(time * 0.65) * 0.2;
      bee.current.rotation.z = Math.sin(time * 1.2) * 0.035;
    }

    if (leftWing.current) {
      leftWing.current.rotation.z +=
        (Math.sin(time * 22) * 0.45 - leftWing.current.rotation.z) *
        Math.min(delta * 14, 1);
    }

    if (rightWing.current) {
      rightWing.current.rotation.z +=
        (-Math.sin(time * 22) * 0.45 - rightWing.current.rotation.z) *
        Math.min(delta * 14, 1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.12} floatIntensity={0.35}>
      <group ref={bee} scale={1.05}>

        {/* Antennae */}
        {[-0.16, 0.16].map((x) => (
          <group key={x} position={[x, 0.8, 0]}>
            <mesh
              position={[0, 0.1, 0]}
              rotation={[0, 0, x < 0 ? 0.25 : -0.25]}
            >
              <cylinderGeometry args={[0.018, 0.025, 0.22, 12]} />
              <meshStandardMaterial color="#292238" />
            </mesh>
            <mesh position={[x < 0 ? -0.03 : 0.03, 0.21, 0]}>
              <sphereGeometry args={[0.055, 16, 16]} />
              <meshStandardMaterial color="#FFD84D" />
            </mesh>
          </group>
        ))}

        {/* Head */}
        <mesh position={[0, 0.48, 0]}>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshStandardMaterial color="#FFD84D" roughness={0.6} />
        </mesh>

        {/* Face */}
        <mesh position={[0, 0.38, 0.29]} scale={[0.27, 0.22, 0.12]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="#FFE99A" />
        </mesh>

        {/* Eyes */}
        {[-0.13, 0.13].map((x) => (
          <group key={x} position={[x, 0.52, 0.37]}>
            <mesh>
              <sphereGeometry args={[0.075, 20, 20]} />
              <meshStandardMaterial color="#FFFFFF" />
            </mesh>
            <mesh position={[0.012, -0.005, 0.06]}>
              <sphereGeometry args={[0.039, 16, 16]} />
              <meshStandardMaterial color="#211B30" />
            </mesh>
            <mesh position={[-0.005, 0.025, 0.09]}>
              <sphereGeometry args={[0.013, 12, 12]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
          </group>
        ))}

        {/* Smile */}
        <mesh position={[0, 0.23, 0.405]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.075, 0.012, 8, 24, Math.PI]} />
          <meshStandardMaterial color="#493044" />
        </mesh>

        {/* Body */}
        <mesh position={[0, -0.15, 0]} scale={[0.35, 0.43, 0.31]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="#FFD84D" roughness={0.55} />
        </mesh>

        {/* Abdomen */}
        <mesh position={[0, -0.58, 0]} scale={[0.31, 0.38, 0.28]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="#FFD84D" roughness={0.55} />
        </mesh>

        {/* Body stripes */}
        {[-0.43, -0.65, -0.84].map((y, index) => (
          <mesh
            key={y}
            position={[0, y, 0.12]}
            scale={[0.29 - index * 0.025, 0.045, 0.19]}
          >
            <sphereGeometry args={[1, 24, 16]} />
            <meshStandardMaterial color="#292238" roughness={0.65} />
          </mesh>
        ))}

        {/* Left wing */}
        <group ref={leftWing} position={[-0.36, 0.18, -0.05]}>
          <mesh rotation={[0, 0, -0.25]} scale={[0.19, 0.36, 0.055]}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshPhysicalMaterial
              color="#B7A4FF"
              transparent
              opacity={0.75}
              roughness={0.2}
              transmission={0.12}
            />
          </mesh>
        </group>

        {/* Right wing */}
        <group ref={rightWing} position={[0.36, 0.18, -0.05]}>
          <mesh rotation={[0, 0, 0.25]} scale={[0.19, 0.36, 0.055]}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshPhysicalMaterial
              color="#B7A4FF"
              transparent
              opacity={0.75}
              roughness={0.2}
              transmission={0.12}
            />
          </mesh>
        </group>

        {/* Tech backpack */}
        <mesh position={[0, -0.12, -0.3]} scale={[0.23, 0.25, 0.13]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#7955E8" roughness={0.4} />
        </mesh>

        {/* Backpack screen */}
        <mesh position={[0, -0.12, -0.445]}>
          <boxGeometry args={[0.2, 0.12, 0.025]} />
          <meshStandardMaterial
            color="#91F5E4"
            emissive="#36BDA8"
            emissiveIntensity={0.7}
          />
        </mesh>

      </group>
    </Float>
  );
}

export default function TechBee() {
  return (
    <div
      className="h-[280px] w-full sm:h-[360px] lg:h-[400px]"
      aria-label="Animated 3D technology bee mascot"
    >
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <pointLight position={[-3, 1, 2]} intensity={1} color="#A995FF" />
        <BeeModel />
      </Canvas>
    </div>
  );
}
