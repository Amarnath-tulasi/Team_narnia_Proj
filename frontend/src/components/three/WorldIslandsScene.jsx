import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { WORLDS } from '../../data/worlds';

// Shared rocky floating base for each dimensional island
function IslandRockBase({ baseColor, rimColor, emissive }) {
  return (
    <group>
      <mesh position={[0, -0.45, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[1.08, 1.35, 7]} />
        <meshStandardMaterial color={baseColor} roughness={0.86} metalness={0.2} flatShading />
      </mesh>
      <mesh position={[-0.42, -0.5, 0.25]} rotation={[Math.PI, 0.5, 0.14]}>
        <coneGeometry args={[0.48, 0.85, 6]} />
        <meshStandardMaterial color={baseColor} roughness={0.9} metalness={0.18} flatShading />
      </mesh>
      <mesh position={[0.44, -0.52, -0.18]} rotation={[Math.PI, -0.4, -0.1]}>
        <coneGeometry args={[0.44, 0.88, 6]} />
        <meshStandardMaterial color={baseColor} roughness={0.9} metalness={0.18} flatShading />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[1.05, 0.94, 0.2, 8]} />
        <meshStandardMaterial
          color={rimColor}
          emissive={emissive}
          emissiveIntensity={0.22}
          roughness={0.55}
          metalness={0.35}
          flatShading
        />
      </mesh>
    </group>
  );
}

// WORLD 01 — PLAY: Gaming Dimension (arcade monoliths, glowing D20 core, neon voxel cubes)
function PlayIslandDiorama({ active }) {
  const dieRef = useRef();
  const haloRef = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const boost = active ? 2.2 : 1;
    if (dieRef.current) {
      dieRef.current.rotation.y += dt * 0.9 * boost;
      dieRef.current.rotation.x += dt * 0.55 * boost;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z += dt * 0.65 * boost;
    }
  });

  return (
    <group>
      <IslandRockBase baseColor="#1d1346" rimColor="#2d1d6b" emissive="#7c3aed" />
      {/* Arcade monolith towers */}
      {[
        [-0.52, 0.68, -0.2, 0.26, 0.78, '#9d7aff'],
        [0.52, 0.64, -0.18, 0.24, 0.7, '#4cc9ff'],
      ].map(([x, y, z, w, h, col], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh>
            <boxGeometry args={[w, h, 0.24]} />
            <meshStandardMaterial color="#1f1647" roughness={0.45} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.12, 0.125]}>
            <boxGeometry args={[w * 0.68, h * 0.34, 0.02]} />
            <meshStandardMaterial
              color={col}
              emissive={col}
              emissiveIntensity={active ? 2.8 : 1.5}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
      {/* Neon game portal arch */}
      <mesh position={[0, 0.76, -0.05]}>
        <torusGeometry args={[0.42, 0.04, 14, 36]} />
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#9d7aff"
          emissiveIntensity={active ? 2.8 : 1.6}
          toneMapped={false}
        />
      </mesh>
      {/* Floating spinning D20 core */}
      <mesh ref={dieRef} position={[0, 0.9, 0.05]}>
        <icosahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial
          color="#e0f2fe"
          emissive="#4cc9ff"
          emissiveIntensity={active ? 2.4 : 1.3}
          roughness={0.18}
          metalness={0.6}
          toneMapped={false}
        />
      </mesh>
      {/* Orbiting neon voxel cubes */}
      <group ref={haloRef} position={[0, 0.85, 0]}>
        {[0, 1, 2, 3].map((i) => {
          const a = (i * Math.PI) / 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.95, Math.sin(a) * 0.22, Math.sin(a) * 0.95]}>
              <boxGeometry args={[0.13, 0.13, 0.13]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#9d7aff' : '#4cc9ff'}
                emissive={i % 2 === 0 ? '#9d7aff' : '#4cc9ff'}
                emissiveIntensity={active ? 2.2 : 1.2}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

// WORLD 02 — LEARN: Knowledge Kingdom (golden observatory, astrolabe rings, glowing manuscripts)
function LearnIslandDiorama({ active }) {
  const ring1 = useRef();
  const ring2 = useRef();
  const booksRef = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const boost = active ? 2.0 : 1;
    if (ring1.current) ring1.current.rotation.y += dt * 0.5 * boost;
    if (ring2.current) ring2.current.rotation.x += dt * 0.6 * boost;
    if (booksRef.current) booksRef.current.rotation.y -= dt * 0.42 * boost;
  });

  return (
    <group>
      <IslandRockBase baseColor="#121e3f" rimColor="#21315c" emissive="#d4a03a" />
      {/* Ancient circular library rotunda */}
      <mesh position={[0, 0.54, 0]}>
        <cylinderGeometry args={[0.48, 0.56, 0.46, 12]} />
        <meshStandardMaterial color="#1d2c54" roughness={0.55} metalness={0.35} />
      </mesh>
      {/* Golden dome */}
      <mesh position={[0, 0.78, 0]}>
        <sphereGeometry args={[0.46, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#f4c96b"
          emissive="#d49b2f"
          emissiveIntensity={active ? 1.1 : 0.45}
          roughness={0.28}
          metalness={0.78}
        />
      </mesh>
      {/* Spire beacon */}
      <mesh position={[0, 1.38, 0]}>
        <octahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial
          color="#fff7dc"
          emissive="#f4c96b"
          emissiveIntensity={active ? 2.9 : 1.7}
          toneMapped={false}
        />
      </mesh>
      {/* Golden astrolabe rings */}
      <mesh ref={ring1} position={[0, 0.92, 0]} rotation={[0.45, 0, 0]}>
        <torusGeometry args={[0.82, 0.024, 12, 48]} />
        <meshStandardMaterial
          color="#f4c96b"
          emissive="#f4c96b"
          emissiveIntensity={active ? 2.2 : 1.0}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh ref={ring2} position={[0, 0.92, 0]} rotation={[0, 0.6, 0.5]}>
        <torusGeometry args={[0.68, 0.018, 12, 44]} />
        <meshStandardMaterial
          color="#93c5fd"
          emissive="#60a5fa"
          emissiveIntensity={active ? 1.8 : 0.8}
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>
      {/* Orbiting glowing manuscripts */}
      <group ref={booksRef} position={[0, 0.72, 0]}>
        {[0, 1, 2].map((i) => {
          const a = (i * Math.PI * 2) / 3;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.98, 0.14 * Math.sin(i * 2), Math.sin(a) * 0.98]}
              rotation={[0.25, -a, 0.35]}
            >
              <boxGeometry args={[0.24, 0.05, 0.18]} />
              <meshStandardMaterial
                color="#fef3c7"
                emissive="#f4c96b"
                emissiveIntensity={active ? 1.8 : 0.85}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

// WORLD 03 — EXPERIMENT: Experimental Dimension (violet/pink/cyan gyroscope lab & pulsing core)
function ExperimentIslandDiorama({ active }) {
  const g1 = useRef();
  const g2 = useRef();
  const g3 = useRef();
  const core = useRef();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const boost = active ? 2.1 : 1;
    if (g1.current) g1.current.rotation.x += dt * 0.75 * boost;
    if (g2.current) g2.current.rotation.y += dt * 0.95 * boost;
    if (g3.current) g3.current.rotation.z -= dt * 0.85 * boost;
    if (core.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * (active ? 4.5 : 2.2)) * 0.12;
      core.current.scale.setScalar(s);
    }
  });

  return (
    <group>
      <IslandRockBase baseColor="#231042" rimColor="#371761" emissive="#e066ff" />
      {/* Lab pedestal */}
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.38, 0.56, 0.28, 6]} />
        <meshStandardMaterial color="#2a164f" roughness={0.42} metalness={0.55} />
      </mesh>
      {/* Pulsating quantum core */}
      <mesh ref={core} position={[0, 1.0, 0]}>
        <octahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial
          color="#fdf4ff"
          emissive="#e066ff"
          emissiveIntensity={active ? 3.0 : 1.9}
          toneMapped={false}
        />
      </mesh>
      {/* Three interlocking cyan/pink/violet gyroscopes */}
      <mesh ref={g1} position={[0, 1.0, 0]}>
        <torusGeometry args={[0.56, 0.025, 12, 44]} />
        <meshStandardMaterial color="#38e8ff" emissive="#38e8ff" emissiveIntensity={active ? 2.5 : 1.4} toneMapped={false} />
      </mesh>
      <mesh ref={g2} position={[0, 1.0, 0]}>
        <torusGeometry args={[0.72, 0.022, 12, 44]} />
        <meshStandardMaterial color="#f472b6" emissive="#f472b6" emissiveIntensity={active ? 2.3 : 1.25} toneMapped={false} />
      </mesh>
      <mesh ref={g3} position={[0, 1.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.88, 0.018, 12, 48]} />
        <meshStandardMaterial color="#c084fc" emissive="#a855f7" emissiveIntensity={active ? 2.0 : 1.05} toneMapped={false} />
      </mesh>
    </group>
  );
}

// WORLD 04 — EXPLORE: Discovery Dimension (teal gateway arch, miniature ringed exoplanet, obelisks)
function ExploreIslandDiorama({ active }) {
  const planetRef = useRef();
  const vortexRef = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const boost = active ? 2.0 : 1;
    if (planetRef.current) planetRef.current.rotation.y += dt * 0.55 * boost;
    if (vortexRef.current) vortexRef.current.rotation.z -= dt * 0.75 * boost;
  });

  return (
    <group>
      <IslandRockBase baseColor="#0c2638" rimColor="#143a54" emissive="#35d6ff" />
      {/* Ancient portal obelisk pillars */}
      <mesh position={[-0.48, 0.72, 0]}>
        <boxGeometry args={[0.16, 0.85, 0.16]} />
        <meshStandardMaterial color="#16405c" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[0.48, 0.72, 0]}>
        <boxGeometry args={[0.16, 0.85, 0.16]} />
        <meshStandardMaterial color="#16405c" roughness={0.5} metalness={0.4} />
      </mesh>
      {/* Dimensional gateway arch */}
      <mesh position={[0, 0.78, 0]}>
        <torusGeometry args={[0.5, 0.04, 14, 42]} />
        <meshStandardMaterial
          color="#35d6ff"
          emissive="#35d6ff"
          emissiveIntensity={active ? 2.7 : 1.5}
          toneMapped={false}
        />
      </mesh>
      {/* Swirling teal gateway vortex */}
      <mesh ref={vortexRef} position={[0, 0.78, 0]}>
        <ringGeometry args={[0.16, 0.42, 6]} />
        <meshBasicMaterial
          color="#3df5c4"
          transparent
          opacity={active ? 0.88 : 0.45}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Orbiting miniature ringed exoplanet */}
      <group ref={planetRef} position={[0, 0.92, 0]}>
        <group position={[0.78, 0.42, 0.25]}>
          <mesh>
            <sphereGeometry args={[0.16, 20, 20]} />
            <meshStandardMaterial
              color="#7dd3fc"
              emissive="#35d6ff"
              emissiveIntensity={active ? 1.5 : 0.7}
              roughness={0.35}
            />
          </mesh>
          <mesh rotation={[Math.PI * 0.4, 0.25, 0]}>
            <torusGeometry args={[0.25, 0.016, 8, 32]} />
            <meshStandardMaterial color="#3df5c4" emissive="#3df5c4" emissiveIntensity={1.2} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function InteractiveWorldIsland({ world, index, isActive, onHover, onSelect, scale = 1, position }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;
    const speed = isActive ? world.floatSpeed * 1.4 : world.floatSpeed;
    const amp = isActive ? world.floatAmp * 1.25 : world.floatAmp;
    groupRef.current.position.y = position[1] + Math.sin(t * speed + index * 1.6) * amp;
    groupRef.current.rotation.y += dt * (isActive ? 0.55 : 0.14);
    const targetScale = scale * (isActive ? 1.13 : 1);
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 6)
    );
  });

  const Diorama = useMemo(() => {
    switch (world.id) {
      case 'play':
        return PlayIslandDiorama;
      case 'learn':
        return LearnIslandDiorama;
      case 'experiment':
        return ExperimentIslandDiorama;
      case 'explore':
      default:
        return ExploreIslandDiorama;
    }
  }, [world.id]);

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHover(world.id);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onHover(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(world);
      }}
    >
      <pointLight
        position={[0, 1.35, 1.2]}
        color={world.accent}
        intensity={isActive ? 5.2 : 2.1}
        distance={6.2}
      />
      <Diorama active={isActive} />
      {/* Atmospheric halo disc beneath the floating island */}
      <mesh position={[0, -1.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.55, 1.05, 42]} />
        <meshBasicMaterial
          color={world.accent}
          transparent
          opacity={isActive ? 0.45 : 0.16}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function MultiverseCameraRig({ hoveredId, pointer }) {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const activeWorld = WORLDS.find((w) => w.id === hoveredId);
    const focusX = activeWorld ? activeWorld.position[0] * 0.14 : 0;
    const focusY = activeWorld ? activeWorld.position[1] * 0.2 : 0;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      focusX + pointer.current.x * 0.45,
      dt * 2.4
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      0.85 + focusY + pointer.current.y * 0.22,
      dt * 2.4
    );
    state.camera.lookAt(focusX * 0.6, 0.18, 0);
  });
  return null;
}

export default function WorldIslandsScene({ hoveredId, onHover, onSelect, tier = 'desktop' }) {
  const pointer = useRef({ x: 0, y: 0 });

  const layout = useMemo(() => {
    if (tier === 'tablet') {
      return {
        camZ: 10.6,
        scale: 0.9,
        positions: [
          [-2.8, 1.25, 0],
          [2.8, 1.15, 0],
          [-2.8, -1.65, 0.3],
          [2.8, -1.75, 0.3],
        ],
      };
    }
    return {
      camZ: 10.2,
      scale: 0.98,
      positions: WORLDS.map((w) => w.position),
    };
  }, [tier]);

  return (
    <div
      className="w-full h-full"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        pointer.current.x = 0;
        pointer.current.y = 0;
        onHover(null);
      }}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.85, layout.camZ], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#060618', 11, 26]} />
        <ambientLight intensity={0.55} color="#cbd5ff" />
        <directionalLight position={[0, 7, 6]} intensity={1.1} color="#f5f3ff" />
        <Stars radius={36} depth={20} count={1100} factor={2.6} saturation={0.4} fade speed={0.35} />
        <Sparkles count={70} scale={[16, 6, 6]} size={2.2} speed={0.28} color="#c4b5fd" opacity={0.55} />

        {WORLDS.map((world, idx) => (
          <Float key={world.id} speed={0.7} rotationIntensity={0.04} floatIntensity={0.12}>
            <InteractiveWorldIsland
              world={world}
              index={idx}
              scale={layout.scale}
              position={layout.positions[idx]}
              isActive={hoveredId === world.id}
              onHover={onHover}
              onSelect={onSelect}
            />
          </Float>
        ))}

        <MultiverseCameraRig hoveredId={hoveredId} pointer={pointer} />
      </Canvas>
    </div>
  );
}
