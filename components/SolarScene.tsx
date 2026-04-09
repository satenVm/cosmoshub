'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Sphere } from '@react-three/drei';
import * as THREE from 'three';

interface PlanetProps {
  name: string;
  distance: number;
  size: number;
  color: string;
  emissive?: string;
  speed: number;
  animSpeed: number;
  paused: boolean;
  hasRings?: boolean;
  onSelect: (name: string) => void;
}

function Planet({ name, distance, size, color, emissive, speed, animSpeed, paused, hasRings, onSelect }: PlanetProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (paused) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * animSpeed * speed;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Orbit ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[distance - 0.02, distance + 0.02, 128]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.06} side={THREE.DoubleSide} />
      </mesh>

      {/* Planet */}
      <group position={[distance, 0, 0]}>
        <mesh
          ref={meshRef}
          onClick={() => onSelect(name)}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.2 : 1}
        >
          <sphereGeometry args={[size, 32, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={emissive || color}
            emissiveIntensity={hovered ? 0.4 : 0.1}
            roughness={0.7}
            metalness={0.1}
          />
        </mesh>

        {/* Saturn rings */}
        {hasRings && (
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <ringGeometry args={[size * 1.4, size * 2.2, 64]} />
            <meshBasicMaterial color="#C4A882" transparent opacity={0.5} side={THREE.DoubleSide} />
          </mesh>
        )}

        {/* Hover glow */}
        {hovered && (
          <mesh>
            <sphereGeometry args={[size * 1.3, 16, 16]} />
            <meshBasicMaterial color={color} transparent opacity={0.08} />
          </mesh>
        )}
      </group>
    </group>
  );
}

function Sun({ paused }: { paused: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!paused && ref.current) ref.current.rotation.y += delta * 0.1;
  });

  return (
    <group>
      <mesh ref={ref}>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshStandardMaterial color="#FFD700" emissive="#FF8C00" emissiveIntensity={1} />
      </mesh>
      {/* Corona glow layers */}
      <mesh>
        <sphereGeometry args={[2.1, 16, 16]} />
        <meshBasicMaterial color="#FFA500" transparent opacity={0.08} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.5, 16, 16]} />
        <meshBasicMaterial color="#FF6600" transparent opacity={0.04} />
      </mesh>
      <pointLight color="#FFD700" intensity={3} distance={80} />
    </group>
  );
}

const PLANETS_3D = [
  { name: 'Mercury', distance: 3.5,  size: 0.18, color: '#A89C8C', speed: 4.15,  hasRings: false },
  { name: 'Venus',   distance: 5.0,  size: 0.28, color: '#E8C584', speed: 1.62,  hasRings: false },
  { name: 'Earth',   distance: 6.8,  size: 0.30, color: '#4B9CD3', speed: 1.00,  hasRings: false },
  { name: 'Mars',    distance: 8.8,  size: 0.22, color: '#C1440E', speed: 0.53,  hasRings: false },
  { name: 'Jupiter', distance: 12.5, size: 0.80, color: '#C9A96E', speed: 0.084, hasRings: false },
  { name: 'Saturn',  distance: 16.5, size: 0.68, color: '#D4B896', speed: 0.034, hasRings: true  },
  { name: 'Uranus',  distance: 20.0, size: 0.46, color: '#7DE8E8', speed: 0.012, hasRings: false },
  { name: 'Neptune', distance: 23.5, size: 0.44, color: '#4169E1', speed: 0.006, hasRings: false },
];

interface SolarSceneProps {
  speed: number;
  paused: boolean;
  onSelectPlanet: (name: string | null) => void;
}

export default function SolarScene({ speed, paused, onSelectPlanet }: SolarSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 12, 28], fov: 55 }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <ambientLight intensity={0.08} />
      <Stars radius={200} depth={80} count={6000} factor={4} saturation={0.3} fade speed={0.3} />

      <Sun paused={paused} />

      {PLANETS_3D.map((p) => (
        <Planet
          key={p.name}
          name={p.name}
          distance={p.distance}
          size={p.size}
          color={p.color}
          speed={speed}
          animSpeed={p.speed}
          paused={paused}
          hasRings={p.hasRings}
          onSelect={(name) => onSelectPlanet(name)}
        />
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={6}
        maxDistance={60}
        maxPolarAngle={Math.PI * 0.75}
        minPolarAngle={Math.PI * 0.1}
        autoRotate={!paused}
        autoRotateSpeed={0.2}
      />
    </Canvas>
  );
}
