import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { createGlowHaloMaterial } from './shaders';

function SpiralGalaxyDisc() {
  const pointsRef = useRef();
  const { positions, colors } = useMemo(() => {
    const count = 900;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cInner = new THREE.Color('#f5d0fe');
    const cOuter = new THREE.Color('#4f46e5');

    for (let i = 0; i < count; i++) {
      const r = Math.random() * 2.6 + 0.25;
      const arm = (i % 3) * ((Math.PI * 2) / 3);
      const twist = r * 2.1;
      const spread = (Math.random() - 0.5) * 0.48;
      pos[i * 3] = Math.cos(arm + twist) * r + spread;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.14;
      pos[i * 3 + 2] = Math.sin(arm + twist) * r + spread;

      const mixed = cInner.clone().lerp(cOuter, r / 2.85);
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) pointsRef.current.rotation.y += Math.min(delta, 0.05) * 0.12;
  });

  return (
    <points ref={pointsRef} position={[0, -1.55, 0]} rotation={[0.22, 0, -0.06]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.045} vertexColors transparent opacity={0.78} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function CentralOrrery() {
  const orbitRef = useRef();
  const haloMat = useMemo(() => createGlowHaloMaterial('#a855f7', 0.45, 2.3), []);

  const moons = useMemo(
    () => [
      { angle: 0.2, radius: 2.35, y: 0.35, size: 0.34, color: '#b68aff', ring: '#d8b4fe' },
      { angle: 1.8, radius: 2.65, y: -0.25, size: 0.32, color: '#e6c27a', ring: '#fde68a' },
      { angle: 3.3, radius: 2.42, y: 0.42, size: 0.36, color: '#67e8f9', ring: '#e879f9' },
      { angle: 4.9, radius: 2.55, y: -0.32, size: 0.3, color: '#7dd3fc', ring: '#5eead4' },
    ],
    []
  );

  useFrame((_, delta) => {
    if (orbitRef.current) orbitRef.current.rotation.y += Math.min(delta, 0.05) * 0.2;
  });

  return (
    <group rotation={[0.22, 0, -0.08]}>
      {/* Central luminous violet planet */}
      <mesh>
        <sphereGeometry args={[1.05, 42, 42]} />
        <meshStandardMaterial
          color="#6d28d9"
          emissive="#9333ea"
          emissiveIntensity={0.72}
          roughness={0.35}
          metalness={0.25}
        />
      </mesh>
      <mesh material={haloMat} scale={1.36}>
        <sphereGeometry args={[1.05, 32, 32]} />
      </mesh>
      <mesh rotation={[Math.PI * 0.46, 0.1, 0]}>
        <torusGeometry args={[1.55, 0.03, 12, 80]} />
        <meshBasicMaterial color="#e9d5ff" transparent opacity={0.72} />
      </mesh>

      {/* Delicate thin glowing orbital track */}
      <mesh rotation={[Math.PI * 0.5, 0, 0]}>
        <torusGeometry args={[2.5, 0.012, 8, 96]} />
        <meshBasicMaterial color="#c4b5fd" transparent opacity={0.5} />
      </mesh>

      {/* Four miniature orbiting worlds */}
      <group ref={orbitRef}>
        {moons.map((m, i) => (
          <group key={i} position={[Math.cos(m.angle) * m.radius, m.y, Math.sin(m.angle) * m.radius]}>
            <mesh>
              <sphereGeometry args={[m.size, 24, 24]} />
              <meshStandardMaterial
                color={m.color}
                emissive={m.color}
                emissiveIntensity={0.65}
                roughness={0.3}
              />
            </mesh>
            <mesh rotation={[Math.PI * 0.42, 0.3, 0]}>
              <torusGeometry args={[m.size * 1.65, 0.016, 8, 36]} />
              <meshBasicMaterial color={m.ring} transparent opacity={0.85} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function UniverseOrreryScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.6, 6.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.5} color="#ddd6fe" />
      <directionalLight position={[4, 5, 4]} intensity={1.1} color="#f5d0fe" />
      <pointLight position={[0, 0, 2.5]} intensity={3.8} distance={9} color="#a855f7" />
      <Sparkles count={60} scale={[7, 4, 4]} size={1.9} speed={0.22} color="#e9d5ff" opacity={0.7} />
      <CentralOrrery />
      <SpiralGalaxyDisc />
    </Canvas>
  );
}
