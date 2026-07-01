"use client";
import { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  Float,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";

// ─── Individual fruit meshes ─────────────────────────────────────────────────

function Apple({ position, phase = 0 }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 + phase;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + phase) * 0.06;
  });
  return (
    <mesh ref={meshRef} position={position} castShadow>
      <sphereGeometry args={[0.22, 32, 32]} />
      <meshStandardMaterial color="#c0392b" roughness={0.25} metalness={0.05} />
      {/* Stem */}
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.012, 0.008, 0.15, 8]} />
        <meshStandardMaterial color="#5d4037" roughness={0.9} />
      </mesh>
    </mesh>
  );
}

function Mango({ position, phase = 0 }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.25 + phase;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.7 + phase) * 0.06;
  });
  return (
    <mesh ref={meshRef} position={position} castShadow scale={[0.9, 1.35, 0.75]}>
      <sphereGeometry args={[0.22, 32, 24]} />
      <meshStandardMaterial color="#f0a500" roughness={0.3} metalness={0.02} />
    </mesh>
  );
}

function Orange({ position, phase = 0 }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = -state.clock.elapsedTime * 0.35 + phase;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.9 + phase) * 0.05;
  });
  return (
    <mesh ref={meshRef} position={position} castShadow>
      <sphereGeometry args={[0.21, 32, 32]} />
      <meshStandardMaterial color="#e8601c" roughness={0.55} metalness={0.0} />
    </mesh>
  );
}

function GrapeCluster({ position, phase = 0 }) {
  const groupRef = useRef();
  const grapePos = [
    [0, 0, 0], [0.14, 0.06, 0.04], [-0.12, 0.08, -0.02],
    [0.04, 0.2, 0.06], [-0.06, 0.22, -0.04], [0.02, 0.38, 0],
  ];
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.6 + phase) * 0.06;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.2 + phase;
  });
  return (
    <group ref={groupRef} position={position}>
      {grapePos.map((p, i) => (
        <mesh key={i} position={p} castShadow>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#6b2fa0" roughness={0.2} metalness={0.05} />
        </mesh>
      ))}
    </group>
  );
}

function DragonFruit({ position, phase = 0 }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = -state.clock.elapsedTime * 0.28 + phase;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.75 + phase) * 0.06;
  });
  return (
    <mesh ref={meshRef} position={position} castShadow scale={[0.85, 1.2, 0.85]}>
      <sphereGeometry args={[0.2, 32, 24]} />
      <meshStandardMaterial color="#e91e8c" roughness={0.4} metalness={0.0} />
    </mesh>
  );
}

function Pomegranate({ position, phase = 0 }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.22 + phase;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.65 + phase) * 0.06;
  });
  return (
    <mesh ref={meshRef} position={position} castShadow>
      <sphereGeometry args={[0.21, 32, 32]} />
      <meshStandardMaterial color="#c0392b" roughness={0.45} metalness={0.03} />
      {/* Crown */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 0.08, 6]} />
        <meshStandardMaterial color="#8b0000" roughness={0.8} />
      </mesh>
    </mesh>
  );
}

// ─── Wicker Basket (built from primitives) ────────────────────────────────────
function BasketMesh() {
  const groupRef = useRef();
  useFrame((state) => {
    if (!groupRef.current) return;
    // Gentle float + subtle sway
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.04;
    groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.4) * 0.015;
  });

  const rings = 7;
  const basketColor = "#8B6914";
  const darkBasket = "#5D4037";

  return (
    <group ref={groupRef} position={[0, -0.85, 0]}>
      {/* Basket body — stacked torus rings */}
      {Array.from({ length: rings }).map((_, i) => {
        const y = i * 0.13;
        const r = 0.55 - i * 0.025;
        return (
          <mesh key={i} position={[0, y, 0]} receiveShadow castShadow>
            <torusGeometry args={[r, 0.045, 8, 48]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? basketColor : darkBasket}
              roughness={0.92}
              metalness={0.0}
            />
          </mesh>
        );
      })}

      {/* Vertical weave strands */}
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const x = Math.cos(angle) * 0.52;
        const z = Math.sin(angle) * 0.52;
        return (
          <mesh key={`strand-${i}`} position={[x, 0.45, z]} rotation={[0, -angle, 0]} castShadow>
            <cylinderGeometry args={[0.018, 0.018, 0.92, 6]} />
            <meshStandardMaterial color={darkBasket} roughness={0.95} />
          </mesh>
        );
      })}

      {/* Rim */}
      <mesh position={[0, rings * 0.13, 0]} castShadow>
        <torusGeometry args={[0.52, 0.06, 8, 48]} />
        <meshStandardMaterial color={basketColor} roughness={0.7} />
      </mesh>

      {/* Base */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <cylinderGeometry args={[0.4, 0.35, 0.1, 32]} />
        <meshStandardMaterial color={darkBasket} roughness={0.95} />
      </mesh>

      {/* Handle left */}
      <mesh position={[-0.56, 0.95, 0]} rotation={[0, 0, Math.PI / 5]}>
        <torusGeometry args={[0.28, 0.03, 8, 32, Math.PI]} />
        <meshStandardMaterial color={basketColor} roughness={0.8} />
      </mesh>
      {/* Handle right */}
      <mesh position={[0.56, 0.95, 0]} rotation={[0, 0, -Math.PI / 5]}>
        <torusGeometry args={[0.28, 0.03, 8, 32, Math.PI]} />
        <meshStandardMaterial color={basketColor} roughness={0.8} />
      </mesh>
    </group>
  );
}

// ─── Mouse parallax camera ────────────────────────────────────────────────────
function CameraRig() {
  const { camera, gl } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(() => {
    target.current.x += (mouse.current.x - target.current.x) * 0.04;
    target.current.y += (mouse.current.y - target.current.y) * 0.04;
    camera.rotation.y = target.current.x * 0.18;
    camera.rotation.x = target.current.y * 0.1;
  });

  return null;
}

// ─── Full Scene ───────────────────────────────────────────────────────────────
function Scene() {
  return (
    <>
      <CameraRig />
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={1.4}
        color="#fff5e1"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-4, 4, 3]} intensity={0.6} color="#90ee90" />
      <pointLight position={[3, -2, -3]} intensity={0.3} color="#d4af37" />

      {/* Fruits inside/above basket */}
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.4}>
        <Apple     position={[-0.18, 0.2, 0.1]} phase={0} />
        <Mango     position={[0.22, 0.18, -0.05]} phase={1.2} />
        <Orange    position={[-0.05, 0.28, -0.2]} phase={2.1} />
        <GrapeCluster position={[0.1, 0.0, 0.22]} phase={0.7} />
        <DragonFruit  position={[-0.28, 0.05, -0.1]} phase={3.0} />
        <Pomegranate  position={[0.3, 0.05, 0.15]} phase={1.8} />
      </Float>

      <BasketMesh />

      <ContactShadows
        position={[0, -1.3, 0]}
        opacity={0.45}
        scale={3}
        blur={2.5}
        far={1.5}
        color="#2f3e2e"
      />
    </>
  );
}

// ─── Exported Canvas wrapper ──────────────────────────────────────────────────
export default function FruitBasket3D() {
  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      camera={{ position: [0, 0.4, 3.2], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
