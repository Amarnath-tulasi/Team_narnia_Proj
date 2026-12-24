import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import {
  createFloatingIslandGeometry,
  createGlowHaloMaterial,
  createPortalVortexMaterial,
  createWaterfallMaterial,
} from './shaders';

// WORLD 01 — PLAY: Gaming Dimension (arcade monoliths, glowing GLSL portal arch, D20, voxel sprites)
function PlayIsland3D({ active }) {
  const islandGeo = useMemo(() => createFloatingIslandGeometry(1.18, 1.55, 24, 1.7), []);
  const vortexMat = useMemo(() => createPortalVortexMaterial('#f5d0fe', '#9333ea', '#38bdf8'), []);
  const dieRef = useRef();
  const orbitRef = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const boost = active ? 2.1 : 1;
    vortexMat.uniforms.uTime.value += dt * boost;
    vortexMat.uniforms.uIntensity.value = active ? 1.45 : 1.0;
    if (dieRef.current) {
      dieRef.current.rotation.y += dt * 0.9 * boost;
      dieRef.current.rotation.x += dt * 0.52 * boost;
    }
    if (orbitRef.current) orbitRef.current.rotation.y += dt * 0.5 * boost;
  });

  return (
    <group position={[0, -0.1, 0]}>
      <mesh geometry={islandGeo} position={[0, -0.58, 0]}>
        <meshStandardMaterial color="#1f144a" roughness={0.82} metalness={0.2} flatShading />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[1.12, 1.02, 0.2, 20]} />
        <meshStandardMaterial color="#2c1d6b" emissive="#6d28d9" emissiveIntensity={0.25} roughness={0.58} />
      </mesh>
      {/* Glowing underside crystals */}
      {[[-0.5, -0.5, 0.5], [0.55, -0.45, 0.42], [0, -1.18, 0.15]].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0.3, i, -0.25]}>
          <octahedronGeometry args={[0.17, 0]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#c084fc' : '#67e8f9'} />
        </mesh>
      ))}
      {/* Arcade cabinet monoliths */}
      {[
        [-0.64, 0.65, -0.18, '#b68aff'],
        [0.64, 0.62, -0.16, '#67e8f9'],
      ].map(([x, y, z, col], i) => (
        <group key={i} position={[x, y, z]} rotation={[0, i === 0 ? 0.24 : -0.24, 0]}>
          <mesh>
            <boxGeometry args={[0.3, 0.82, 0.28]} />
            <meshStandardMaterial color="#1d1442" roughness={0.4} metalness={0.55} />
          </mesh>
          <mesh position={[0, 0.1, 0.145]}>
            <boxGeometry args={[0.21, 0.28, 0.02]} />
            <meshBasicMaterial color={col} />
          </mesh>
        </group>
      ))}
      {/* Central neon game portal with live GLSL vortex */}
      <group position={[0, 0.82, -0.05]}>
        <mesh material={vortexMat}>
          <circleGeometry args={[0.48, 40]} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.5, 0.042, 14, 42]} />
          <meshBasicMaterial color="#d8b4fe" />
        </mesh>
        <mesh ref={dieRef} position={[0, 0.04, 0.14]}>
          <icosahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial
            color="#f5f3ff"
            emissive="#7dd3fc"
            emissiveIntensity={active ? 2.4 : 1.3}
            roughness={0.18}
            metalness={0.65}
          />
        </mesh>
      </group>
      {/* Orbiting glowing voxel sprites */}
      <group ref={orbitRef} position={[0, 0.85, 0]}>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i * Math.PI * 2) / 5;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.15, Math.sin(a * 2) * 0.22, Math.sin(a) * 1.15]}>
              <boxGeometry args={[0.13, 0.13, 0.13]} />
              <meshBasicMaterial color={i % 2 === 0 ? '#b68aff' : '#67e8f9'} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

// WORLD 02 — LEARN: Knowledge Kingdom (golden observatory, waterfalls, astrolabe rings, open manuscripts)
function LearnIsland3D({ active }) {
  const islandGeo = useMemo(() => createFloatingIslandGeometry(1.18, 1.58, 26, 4.2), []);
  const waterMat = useMemo(() => createWaterfallMaterial('#fde68a', '#93c5fd'), []);
  const ring1 = useRef();
  const ring2 = useRef();
  const booksRef = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const boost = active ? 2.0 : 1;
    waterMat.uniforms.uTime.value += dt;
    if (ring1.current) ring1.current.rotation.y += dt * 0.45 * boost;
    if (ring2.current) ring2.current.rotation.x += dt * 0.55 * boost;
    if (booksRef.current) booksRef.current.rotation.y -= dt * 0.36 * boost;
  });

  return (
    <group position={[0, -0.1, 0]}>
      <mesh geometry={islandGeo} position={[0, -0.58, 0]}>
        <meshStandardMaterial color="#182246" roughness={0.82} metalness={0.22} flatShading />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[1.14, 1.02, 0.2, 22]} />
        <meshStandardMaterial color="#22315c" emissive="#b4832c" emissiveIntensity={0.22} roughness={0.55} />
      </mesh>
      {/* Starlight miniature waterfall */}
      <mesh material={waterMat} position={[0.25, -0.7, 0.88]} rotation={[0.08, 0.05, 0]}>
        <planeGeometry args={[0.28, 1.65]} />
      </mesh>
      {/* Colonnaded library rotunda */}
      <mesh position={[0, 0.54, 0]}>
        <cylinderGeometry args={[0.5, 0.58, 0.48, 16]} />
        <meshStandardMaterial color="#1d2c59" roughness={0.52} metalness={0.4} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i * Math.PI * 2) / 6;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.54, 0.54, Math.sin(a) * 0.54]}>
            <cylinderGeometry args={[0.045, 0.055, 0.46, 8]} />
            <meshStandardMaterial color="#e6c27a" roughness={0.35} metalness={0.75} />
          </mesh>
        );
      })}
      {/* Golden observatory dome & beacon */}
      <mesh position={[0, 0.78, 0]}>
        <sphereGeometry args={[0.48, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#e6c27a"
          emissive="#c99028"
          emissiveIntensity={active ? 1.0 : 0.45}
          roughness={0.25}
          metalness={0.82}
        />
      </mesh>
      <mesh position={[0, 1.44, 0]}>
        <octahedronGeometry args={[0.14, 0]} />
        <meshBasicMaterial color="#fff7dc" />
      </mesh>
      {/* Golden & celestial astrolabe rings */}
      <mesh ref={ring1} position={[0, 0.96, 0]} rotation={[0.42, 0, 0]}>
        <torusGeometry args={[0.92, 0.024, 12, 52]} />
        <meshBasicMaterial color="#e6c27a" />
      </mesh>
      <mesh ref={ring2} position={[0, 0.96, 0]} rotation={[0, 0.65, 0.48]}>
        <torusGeometry args={[0.76, 0.018, 12, 48]} />
        <meshBasicMaterial color="#93c5fd" />
      </mesh>
      {/* Orbiting illuminated open manuscripts */}
      <group ref={booksRef} position={[0, 0.72, 0]}>
        {[0, 1, 2].map((i) => {
          const a = (i * Math.PI * 2) / 3;
          return (
            <group
              key={i}
              position={[Math.cos(a) * 1.14, 0.14 * Math.sin(i * 2), Math.sin(a) * 1.14]}
              rotation={[0.3, -a, 0.25]}
            >
              <mesh position={[-0.08, 0, 0]} rotation={[0, 0, 0.24]}>
                <boxGeometry args={[0.18, 0.02, 0.2]} />
                <meshBasicMaterial color="#fef3c7" />
              </mesh>
              <mesh position={[0.08, 0, 0]} rotation={[0, 0, -0.24]}>
                <boxGeometry args={[0.18, 0.02, 0.2]} />
                <meshBasicMaterial color="#fde68a" />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

// WORLD 03 — EXPERIMENT: Experimental Dimension (glass galaxy sphere, interlocking cyan/pink/violet gyros)
function ExperimentIsland3D({ active }) {
  const islandGeo = useMemo(() => createFloatingIslandGeometry(1.16, 1.54, 24, 6.8), []);
  const coreMat = useMemo(() => createPortalVortexMaterial('#fdf4ff', '#c084fc', '#38e8ff'), []);
  const haloMat = useMemo(() => createGlowHaloMaterial('#67e8f9', 0.42, 2.2), []);
  const g1 = useRef();
  const g2 = useRef();
  const g3 = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const boost = active ? 2.1 : 1;
    coreMat.uniforms.uTime.value += dt * boost;
    coreMat.uniforms.uIntensity.value = active ? 1.5 : 1.05;
    if (g1.current) g1.current.rotation.x += dt * 0.72 * boost;
    if (g2.current) g2.current.rotation.y += dt * 0.92 * boost;
    if (g3.current) g3.current.rotation.z -= dt * 0.85 * boost;
  });

  return (
    <group position={[0, -0.1, 0]}>
      <mesh geometry={islandGeo} position={[0, -0.58, 0]}>
        <meshStandardMaterial color="#19133d" roughness={0.8} metalness={0.28} flatShading />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[1.1, 0.98, 0.2, 20]} />
        <meshStandardMaterial color="#1f2359" emissive="#0891b2" emissiveIntensity={0.25} roughness={0.48} />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.42, 0.62, 0.3, 8]} />
        <meshStandardMaterial color="#2b1757" roughness={0.35} metalness={0.65} />
      </mesh>
      {/* Swirling galaxy-in-glass containment dome */}
      <group position={[0, 1.06, 0]}>
        <mesh material={coreMat}>
          <circleGeometry args={[0.42, 36]} />
        </mesh>
        <mesh material={haloMat}>
          <sphereGeometry args={[0.48, 24, 24]} />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.2, 0]} />
          <meshBasicMaterial color="#fdf4ff" />
        </mesh>
      </group>
      {/* Interlocking cyan/magenta/violet gyroscopic rings */}
      <mesh ref={g1} position={[0, 1.06, 0]}>
        <torusGeometry args={[0.66, 0.026, 12, 48]} />
        <meshBasicMaterial color="#67e8f9" />
      </mesh>
      <mesh ref={g2} position={[0, 1.06, 0]}>
        <torusGeometry args={[0.88, 0.022, 12, 48]} />
        <meshBasicMaterial color="#e879f9" />
      </mesh>
      <mesh ref={g3} position={[0, 1.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.08, 0.018, 12, 52]} />
        <meshBasicMaterial color="#a78bfa" />
      </mesh>
    </group>
  );
}

// WORLD 04 — EXPLORE: Discovery Dimension (ruined teal gateway arch, GLSL vortex, waterfalls, ringed exoplanet)
function ExploreIsland3D({ active }) {
  const islandGeo = useMemo(() => createFloatingIslandGeometry(1.18, 1.56, 26, 8.9), []);
  const vortexMat = useMemo(() => createPortalVortexMaterial('#e0f2fe', '#38bdf8', '#2dd4bf'), []);
  const waterMat = useMemo(() => createWaterfallMaterial('#7dd3fc', '#2dd4bf'), []);
  const planetOrbitRef = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const boost = active ? 2.0 : 1;
    vortexMat.uniforms.uTime.value += dt * boost;
    vortexMat.uniforms.uIntensity.value = active ? 1.5 : 1.0;
    waterMat.uniforms.uTime.value += dt;
    if (planetOrbitRef.current) planetOrbitRef.current.rotation.y += dt * 0.45 * boost;
  });

  return (
    <group position={[0, -0.1, 0]}>
      <mesh geometry={islandGeo} position={[0, -0.58, 0]}>
        <meshStandardMaterial color="#0f283d" roughness={0.84} metalness={0.18} flatShading />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[1.14, 1.02, 0.2, 22]} />
        <meshStandardMaterial color="#173e5c" emissive="#0284c7" emissiveIntensity={0.22} roughness={0.55} />
      </mesh>
      {/* Cascading teal waterfall */}
      <mesh material={waterMat} position={[-0.28, -0.7, 0.88]}>
        <planeGeometry args={[0.3, 1.68]} />
      </mesh>
      {/* Carved stone portal pillars */}
      <mesh position={[-0.56, 0.72, -0.05]}>
        <boxGeometry args={[0.18, 0.92, 0.18]} />
        <meshStandardMaterial color="#1e4969" roughness={0.52} metalness={0.35} />
      </mesh>
      <mesh position={[0.56, 0.72, -0.05]}>
        <boxGeometry args={[0.18, 0.92, 0.18]} />
        <meshStandardMaterial color="#1e4969" roughness={0.52} metalness={0.35} />
      </mesh>
      {/* Gateway arch & swirling teal GLSL vortex */}
      <group position={[0, 0.82, -0.05]}>
        <mesh material={vortexMat}>
          <circleGeometry args={[0.52, 42]} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.54, 0.044, 14, 46]} />
          <meshBasicMaterial color="#7dd3fc" />
        </mesh>
      </group>
      {/* Orbiting miniature ringed exoplanet */}
      <group ref={planetOrbitRef} position={[0, 1.0, 0]}>
        <group position={[0.92, 0.44, 0.28]}>
          <mesh>
            <sphereGeometry args={[0.18, 22, 22]} />
            <meshStandardMaterial color="#7dd3fc" emissive="#0284c7" emissiveIntensity={0.55} roughness={0.35} />
          </mesh>
          <mesh rotation={[Math.PI * 0.4, 0.22, 0]}>
            <torusGeometry args={[0.29, 0.02, 8, 36]} />
            <meshBasicMaterial color="#5eead4" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

const WORLD_CONFIG = {
  play: { accent: '#b68aff', secondary: '#7dd3fc', Comp: PlayIsland3D },
  learn: { accent: '#e6c27a', secondary: '#93c5fd', Comp: LearnIsland3D },
  experiment: { accent: '#67e8f9', secondary: '#e879f9', Comp: ExperimentIsland3D },
  explore: { accent: '#7dd3fc', secondary: '#5eead4', Comp: ExploreIsland3D },
};

export default function SingleWorldCanvas({ worldId, active }) {
  const cfg = WORLD_CONFIG[worldId] || WORLD_CONFIG.play;
  const Comp = cfg.Comp;

  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.88, 4.55], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.6} color="#e2e8ff" />
      <directionalLight position={[3, 6, 4]} intensity={1.2} color="#f5f3ff" />
      <pointLight position={[0, 1.2, 2.4]} color={cfg.accent} intensity={active ? 5.8 : 2.9} distance={7.5} />
      <pointLight position={[-1.8, -0.4, 1.6]} color={cfg.secondary} intensity={active ? 3.4 : 1.7} distance={6.5} />
      <Sparkles count={28} scale={[3.4, 3.0, 2.0]} size={2.0} speed={active ? 0.65 : 0.28} color={cfg.accent} opacity={0.85} />
      <Float speed={active ? 2.2 : 1.2} rotationIntensity={0.18} floatIntensity={0.35}>
        <Comp active={active} />
      </Float>
    </Canvas>
  );
}
