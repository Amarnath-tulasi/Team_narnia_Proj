import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

function CitadelIsland({ pointer }) {
  const groupRef = useRef();
  const portalRef = useRef();
  const outerRingRef = useRef();
  const crystalRef = useRef();

  // Procedural spires for the moonlit floating fantasy castle silhouette
  const spires = useMemo(
    () => [
      { pos: [0, 1.35, -0.1], h: 2.3, r: 0.36, cap: 0.85, win: '#f5d0fe' },
      { pos: [-0.62, 1.05, 0.25], h: 1.7, r: 0.26, cap: 0.7, win: '#e9d5ff' },
      { pos: [0.68, 1.12, 0.18], h: 1.85, r: 0.27, cap: 0.74, win: '#bae6fd' },
      { pos: [-1.18, 0.78, -0.18], h: 1.25, r: 0.22, cap: 0.55, win: '#c4b5fd' },
      { pos: [1.22, 0.82, -0.15], h: 1.32, r: 0.22, cap: 0.6, win: '#f0abfc' },
      { pos: [-0.3, 0.92, -0.58], h: 1.55, r: 0.2, cap: 0.62, win: '#fde68a' },
      { pos: [0.35, 0.95, -0.55], h: 1.6, r: 0.2, cap: 0.65, win: '#f5d0fe' },
    ],
    []
  );

  // Floating satellite rock shards circling the main island
  const shards = useMemo(
    () => [
      { pos: [-2.6, -0.9, 0.7], scale: 0.38, speed: 1.1 },
      { pos: [2.75, -0.5, 0.3], scale: 0.45, speed: 0.8 },
      { pos: [-2.1, 1.1, -1.0], scale: 0.28, speed: 1.35 },
      { pos: [2.35, 1.25, -0.8], scale: 0.32, speed: 0.95 },
      { pos: [0.25, -2.15, 0.4], scale: 0.42, speed: 0.75 },
      { pos: [-1.2, -1.75, -0.4], scale: 0.24, speed: 1.2 },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.65) * 0.16;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.current.x * 0.22 + Math.sin(t * 0.18) * 0.08,
        dt * 2.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.current.y * 0.08 + 0.04,
        dt * 2.5
      );
    }
    if (portalRef.current) {
      portalRef.current.rotation.z += dt * 0.55;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= dt * 0.28;
      outerRingRef.current.rotation.x = Math.PI * 0.5 + Math.sin(t * 0.5) * 0.08;
    }
    if (crystalRef.current) {
      crystalRef.current.rotation.y += dt * 0.9;
    }
  });

  return (
    <group ref={groupRef} position={[2.25, -0.15, -0.8]} scale={0.95}>
      {/* Floating rocky island underside */}
      <mesh position={[0, -0.55, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[2.05, 2.3, 8]} />
        <meshStandardMaterial color="#1b133d" roughness={0.85} metalness={0.18} flatShading />
      </mesh>
      <mesh position={[-0.75, -0.7, 0.45]} rotation={[Math.PI, 0.4, 0.15]}>
        <coneGeometry args={[0.92, 1.45, 7]} />
        <meshStandardMaterial color="#150f32" roughness={0.9} metalness={0.15} flatShading />
      </mesh>
      <mesh position={[0.85, -0.68, 0.35]} rotation={[Math.PI, -0.35, -0.12]}>
        <coneGeometry args={[0.86, 1.55, 6]} />
        <meshStandardMaterial color="#1e1445" roughness={0.88} metalness={0.2} flatShading />
      </mesh>

      {/* Upper enchanted plateau */}
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[1.95, 1.75, 0.34, 9]} />
        <meshStandardMaterial color="#2b1d5e" roughness={0.72} metalness={0.25} flatShading />
      </mesh>

      {/* Glowing amethyst crystals along the island rim */}
      {[
        [-1.45, 0.65, 0.72, 0.35, '#c084fc'],
        [1.48, 0.65, 0.68, 0.3, '#38bdf8'],
        [-0.95, 0.68, 1.25, 0.24, '#e879f9'],
        [0.98, 0.64, 1.2, 0.22, '#a78bfa'],
      ].map(([x, y, z, s, color], idx) => (
        <mesh key={idx} position={[x, y, z]} rotation={[0.15 * (idx - 1), idx * 0.6, -0.1 * (idx - 1)]}>
          <octahedronGeometry args={[s, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.6}
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>
      ))}

      {/* Citadel base keep */}
      <mesh position={[0, 0.95, -0.12]}>
        <boxGeometry args={[1.7, 0.75, 1.15]} />
        <meshStandardMaterial color="#22174c" roughness={0.65} metalness={0.3} />
      </mesh>

      {/* Tall fantasy castle spires & glowing windows */}
      {spires.map((s, i) => (
        <group key={i} position={s.pos}>
          <mesh position={[0, s.h * 0.15, 0]}>
            <cylinderGeometry args={[s.r * 0.85, s.r, s.h, 8]} />
            <meshStandardMaterial color="#2a1d59" roughness={0.55} metalness={0.35} />
          </mesh>
          <mesh position={[0, s.h * 0.65 + s.cap * 0.45, 0]}>
            <coneGeometry args={[s.r * 1.18, s.cap, 8]} />
            <meshStandardMaterial
              color="#3d2478"
              emissive="#7c3aed"
              emissiveIntensity={0.45}
              roughness={0.35}
              metalness={0.5}
            />
          </mesh>
          {/* Glowing turret window */}
          <mesh position={[0, s.h * 0.3, s.r * 0.86]}>
            <boxGeometry args={[s.r * 0.36, s.h * 0.22, 0.05]} />
            <meshStandardMaterial
              color={s.win}
              emissive={s.win}
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      {/* Enchanted foreground dimensional portal */}
      <group position={[0, 1.15, 0.92]}>
        <mesh ref={portalRef}>
          <torusGeometry args={[0.72, 0.045, 16, 48]} />
          <meshStandardMaterial
            color="#e9d5ff"
            emissive="#c084fc"
            emissiveIntensity={2.4}
            toneMapped={false}
          />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[0.56, 0.025, 12, 36]} />
          <meshStandardMaterial
            color="#7dd3fc"
            emissive="#38bdf8"
            emissiveIntensity={2.0}
            toneMapped={false}
          />
        </mesh>
        <mesh ref={crystalRef}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color="#fff7ed"
            emissive="#e879f9"
            emissiveIntensity={2.6}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Grand horizontal energy ring embracing the floating island */}
      <mesh ref={outerRingRef} position={[0, 0.25, 0]}>
        <torusGeometry args={[2.55, 0.025, 12, 96]} />
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#8b5cf6"
          emissiveIntensity={1.6}
          transparent
          opacity={0.68}
          toneMapped={false}
        />
      </mesh>

      {/* Floating satellite rock fragments */}
      {shards.map((shard, idx) => (
        <Float
          key={idx}
          speed={shard.speed}
          rotationIntensity={0.6}
          floatIntensity={0.8}
          position={shard.pos}
        >
          <mesh scale={shard.scale}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#22174a"
              emissive={idx % 2 === 0 ? '#6d28d9' : '#0284c7'}
              emissiveIntensity={0.28}
              roughness={0.75}
              flatShading
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function CosmicMoon() {
  return (
    <group position={[1.4, 1.55, -8.8]}>
      <mesh>
        <sphereGeometry args={[3.35, 48, 48]} />
        <meshBasicMaterial color="#efe3ff" />
      </mesh>
      <mesh scale={1.18}>
        <sphereGeometry args={[3.35, 32, 32]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.18} depthWrite={false} />
      </mesh>
      <mesh scale={1.42}>
        <sphereGeometry args={[3.35, 32, 32]} />
        <meshBasicMaterial color="#6d28d9" transparent opacity={0.09} depthWrite={false} />
      </mesh>
    </group>
  );
}

function CameraRig({ pointer }) {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetX = pointer.current.x * 0.55;
    const targetY = 0.25 + pointer.current.y * 0.28;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, dt * 2.2);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, dt * 2.2);
    state.camera.lookAt(0.35, 0.05, -0.5);
  });
  return null;
}

export default function HeroScene() {
  const pointer = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
  };

  return (
    <div
      className="absolute inset-0 w-full h-full"
      onPointerMove={handlePointerMove}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.25, 7.2], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#08061c', 7.5, 22]} />
        <ambientLight intensity={0.48} color="#c4b5fd" />
        <directionalLight position={[-4, 5, 4]} intensity={1.35} color="#f5d0fe" />
        <pointLight position={[2.2, 2.2, 1.5]} intensity={3.2} distance={10} color="#c084fc" />
        <pointLight position={[4.5, -1.2, 1.2]} intensity={2.2} distance={8} color="#38bdf8" />
        <pointLight position={[-3.5, -1.5, 1]} intensity={1.4} distance={9} color="#e879f9" />

        <Stars radius={42} depth={26} count={1800} factor={3.2} saturation={0.45} fade speed={0.5} />
        <Sparkles
          count={95}
          scale={[14, 7, 6]}
          size={2.6}
          speed={0.35}
          color="#d8b4fe"
          opacity={0.75}
        />
        <Sparkles
          count={45}
          scale={[12, 6, 5]}
          size={2.2}
          speed={0.28}
          color="#7dd3fc"
          opacity={0.65}
        />

        <CosmicMoon />
        <CitadelIsland pointer={pointer} />
        <CameraRig pointer={pointer} />
      </Canvas>
    </div>
  );
}
