import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import {
  createCosmicSkyMaterial,
  createFloatingIslandGeometry,
  createGlowHaloMaterial,
  createMoonMaterial,
  createPortalVortexMaterial,
  createWaterfallMaterial,
} from './shaders';

function CosmicSkyDome() {
  const mat = useMemo(() => createCosmicSkyMaterial(), []);
  useFrame((_, delta) => {
    mat.uniforms.uTime.value += Math.min(delta, 0.05);
  });
  return (
    <mesh material={mat} scale={42}>
      <sphereGeometry args={[1, 32, 24]} />
    </mesh>
  );
}

function LilacMoon() {
  const moonMat = useMemo(() => createMoonMaterial(), []);
  const halo1 = useMemo(() => createGlowHaloMaterial('#c084fc', 0.42, 2.2), []);
  const halo2 = useMemo(() => createGlowHaloMaterial('#7c3aed', 0.22, 3.0), []);

  return (
    <group position={[3.2, 2.55, -11.5]}>
      <mesh material={moonMat}>
        <sphereGeometry args={[2.55, 48, 48]} />
      </mesh>
      <mesh material={halo1} scale={1.32}>
        <sphereGeometry args={[2.55, 32, 32]} />
      </mesh>
      <mesh material={halo2} scale={1.65}>
        <sphereGeometry args={[2.55, 32, 32]} />
      </mesh>
    </group>
  );
}

function FantasyCastleCitadel() {
  const islandRef = useRef();
  const islandGeo = useMemo(() => createFloatingIslandGeometry(2.15, 2.65, 30, 3.1), []);
  const subGeo1 = useMemo(() => createFloatingIslandGeometry(1.1, 1.55, 22, 7.4), []);
  const waterMat1 = useMemo(() => createWaterfallMaterial('#d8b4fe', '#60a5fa'), []);
  const waterMat2 = useMemo(() => createWaterfallMaterial('#e9d5ff', '#38bdf8'), []);

  // Multi-tiered Gothic/fantasy castle spires matching the reference silhouette
  const spires = useMemo(
    () => [
      { x: 0, z: -0.05, r: 0.28, h: 2.35, roof: 1.05, winY: 0.65, winCol: '#fde68a' },
      { x: -0.52, z: 0.12, r: 0.22, h: 1.78, roof: 0.85, winY: 0.45, winCol: '#fcd34d' },
      { x: 0.56, z: 0.08, r: 0.23, h: 1.88, roof: 0.88, winY: 0.52, winCol: '#fef08a' },
      { x: -0.98, z: -0.15, r: 0.19, h: 1.38, roof: 0.66, winY: 0.3, winCol: '#f5d0fe' },
      { x: 1.02, z: -0.18, r: 0.19, h: 1.44, roof: 0.68, winY: 0.35, winCol: '#fde68a' },
      { x: -0.28, z: -0.52, r: 0.2, h: 1.68, roof: 0.78, winY: 0.4, winCol: '#fef3c7' },
      { x: 0.32, z: -0.48, r: 0.18, h: 1.62, roof: 0.75, winY: 0.42, winCol: '#f5d0fe' },
      { x: -1.38, z: 0.25, r: 0.15, h: 0.96, roof: 0.5, winY: 0.22, winCol: '#fde68a' },
      { x: 1.36, z: 0.22, r: 0.15, h: 1.02, roof: 0.52, winY: 0.25, winCol: '#bae6fd' },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    waterMat1.uniforms.uTime.value += dt;
    waterMat2.uniforms.uTime.value += dt;
    if (islandRef.current) {
      islandRef.current.position.y = 0.05 + Math.sin(state.clock.elapsedTime * 0.55) * 0.14;
    }
  });

  return (
    <group ref={islandRef} position={[1.35, 0.05, -4.6]} rotation={[0.04, -0.25, 0]}>
      {/* Main craggy floating island */}
      <mesh geometry={islandGeo} position={[0, -0.78, 0]}>
        <meshStandardMaterial color="#1f1840" roughness={0.86} metalness={0.14} flatShading />
      </mesh>
      {/* Mossy violet-indigo plateau cap */}
      <mesh position={[0, 0.54, 0]}>
        <cylinderGeometry args={[2.06, 1.92, 0.24, 24]} />
        <meshStandardMaterial color="#2a2054" roughness={0.82} metalness={0.12} />
      </mesh>

      {/* Castle keep & courtyard walls */}
      <mesh position={[0, 0.9, -0.08]}>
        <boxGeometry args={[2.25, 0.62, 1.05]} />
        <meshStandardMaterial color="#2a2150" roughness={0.72} metalness={0.22} />
      </mesh>
      <mesh position={[0, 1.24, 0.42]}>
        <boxGeometry args={[1.55, 0.34, 0.28]} />
        <meshStandardMaterial color="#342861" roughness={0.68} metalness={0.25} />
      </mesh>

      {/* Spires with pointed roofs and warm golden windows */}
      {spires.map((s, idx) => (
        <group key={idx} position={[s.x, 0.58, s.z]}>
          <mesh position={[0, s.h * 0.5, 0]}>
            <cylinderGeometry args={[s.r * 0.84, s.r, s.h, 12]} />
            <meshStandardMaterial color="#2d2457" roughness={0.6} metalness={0.28} />
          </mesh>
          <mesh position={[0, s.h + s.roof * 0.5 - 0.04, 0]}>
            <coneGeometry args={[s.r * 1.24, s.roof, 12]} />
            <meshStandardMaterial
              color="#3a296e"
              emissive="#5b21b6"
              emissiveIntensity={0.22}
              roughness={0.48}
              metalness={0.4}
            />
          </mesh>
          {/* Pointed golden finial */}
          <mesh position={[0, s.h + s.roof, 0]}>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshBasicMaterial color="#fde68a" />
          </mesh>
          {/* Warm glowing arched windows */}
          <mesh position={[0, s.winY + s.h * 0.28, s.r * 0.88]}>
            <boxGeometry args={[s.r * 0.36, s.h * 0.17, 0.04]} />
            <meshBasicMaterial color={s.winCol} />
          </mesh>
          <mesh position={[0, s.winY + s.h * 0.06, s.r * 0.94]}>
            <boxGeometry args={[s.r * 0.28, s.h * 0.12, 0.04]} />
            <meshBasicMaterial color={s.winCol} />
          </mesh>
        </group>
      ))}

      {/* Two glowing animated cascading waterfalls */}
      <mesh material={waterMat1} position={[-0.45, -1.05, 1.38]} rotation={[0.08, 0.12, 0]}>
        <planeGeometry args={[0.52, 3.35]} />
      </mesh>
      <mesh material={waterMat2} position={[0.62, -0.95, 1.32]} rotation={[0.06, -0.1, 0]}>
        <planeGeometry args={[0.42, 3.1]} />
      </mesh>

      {/* Secondary lower-left floating castle islet */}
      <group position={[-2.95, -1.55, 1.05]} scale={0.78}>
        <mesh geometry={subGeo1} position={[0, -0.45, 0]}>
          <meshStandardMaterial color="#1b1438" roughness={0.88} flatShading />
        </mesh>
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.22, 0.26, 0.95, 10]} />
          <meshStandardMaterial color="#271d4d" roughness={0.68} />
        </mesh>
        <mesh position={[0, 1.24, 0]}>
          <coneGeometry args={[0.3, 0.58, 10]} />
          <meshStandardMaterial color="#372469" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.65, 0.24]}>
          <boxGeometry args={[0.08, 0.16, 0.04]} />
          <meshBasicMaterial color="#fde68a" />
        </mesh>
        <mesh material={waterMat1} position={[0.12, -1.05, 0.68]}>
          <planeGeometry args={[0.28, 2.5]} />
        </mesh>
      </group>
    </group>
  );
}

function DimensionalPortal() {
  const vortexMat = useMemo(() => createPortalVortexMaterial('#fff0ff', '#a855f7', '#4f46e5'), []);
  const runeRingRef = useRef();
  const outerRingRef = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    vortexMat.uniforms.uTime.value += dt;
    if (runeRingRef.current) runeRingRef.current.rotation.z += dt * 0.22;
    if (outerRingRef.current) outerRingRef.current.rotation.z -= dt * 0.14;
  });

  return (
    <group position={[4.15, 0.55, -1.25]} rotation={[0.02, -0.32, 0]}>
      {/* Swirling GLSL energy core */}
      <mesh material={vortexMat}>
        <circleGeometry args={[1.95, 64]} />
      </mesh>
      {/* Inner rune ring */}
      <mesh ref={runeRingRef}>
        <torusGeometry args={[1.68, 0.032, 16, 72]} />
        <meshBasicMaterial color="#f5d0fe" />
      </mesh>
      {/* Outer arcane frame + 4 diamond cardinal star clasps */}
      <group ref={outerRingRef}>
        <mesh>
          <torusGeometry args={[1.98, 0.05, 16, 80]} />
          <meshBasicMaterial color="#c084fc" />
        </mesh>
        {[0, 1, 2, 3].map((i) => {
          const a = (i * Math.PI) / 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 1.98, Math.sin(a) * 1.98, 0.02]}
              rotation={[0, 0, a + Math.PI / 4]}
            >
              <octahedronGeometry args={[0.17, 0]} />
              <meshBasicMaterial color="#fff7ff" />
            </mesh>
          );
        })}
      </group>
      <pointLight position={[0, 0, 1.4]} color="#c084fc" intensity={6.5} distance={10} />
    </group>
  );
}

function ForegroundTravelerLedge() {
  const ledgeGeo = useMemo(() => createFloatingIslandGeometry(2.8, 1.45, 24, 9.2), []);
  const cloakRef = useRef();

  useFrame((state) => {
    if (cloakRef.current) {
      cloakRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.6) * 0.045;
      cloakRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 1.1) * 0.025;
    }
  });

  return (
    <group position={[2.85, -2.02, 0.65]} rotation={[0.04, -0.36, 0]}>
      {/* Dark mossy foreground cliff */}
      <mesh geometry={ledgeGeo} position={[0, -0.78, 0]}>
        <meshStandardMaterial color="#0d0f22" roughness={0.94} flatShading />
      </mesh>
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[2.5, 2.35, 0.16, 20]} />
        <meshStandardMaterial color="#151933" roughness={0.92} />
      </mesh>

      {/* Small glowing purple flowers/crystals on the cliff */}
      {[
        [-0.95, 0.12, 0.55, '#c084fc'],
        [-0.55, 0.1, 0.85, '#e879f9'],
        [0.45, 0.11, 0.72, '#a78bfa'],
        [1.1, 0.1, 0.35, '#818cf8'],
      ].map(([x, y, z, col], i) => (
        <mesh key={i} position={[x, y, z]}>
          <octahedronGeometry args={[0.08, 0]} />
          <meshBasicMaterial color={col} />
        </mesh>
      ))}

      {/* Stylized cloaked traveler silhouette gazing toward the portal */}
      <group position={[0.12, 0.02, 0.05]} rotation={[0, 0.55, 0]}>
        {/* Head & crown */}
        <mesh position={[0, 1.56, 0]}>
          <sphereGeometry args={[0.145, 16, 16]} />
          <meshStandardMaterial color="#18122e" roughness={0.6} />
        </mesh>
        {/* Flowing dark violet cloak & torso */}
        <mesh ref={cloakRef} position={[-0.08, 0.78, 0]} rotation={[0, 0, -0.14]}>
          <coneGeometry args={[0.56, 1.55, 16, 1, false]} />
          <meshStandardMaterial
            color="#20123f"
            emissive="#4c1d95"
            emissiveIntensity={0.32}
            roughness={0.78}
          />
        </mesh>
        {/* Raised arm reaching out toward the glowing portal */}
        <mesh position={[0.38, 1.32, 0.05]} rotation={[0, 0, -1.08]}>
          <cylinderGeometry args={[0.042, 0.068, 0.68, 10]} />
          <meshStandardMaterial color="#2a1952" emissive="#6d28d9" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0.68, 1.48, 0.08]}>
          <sphereGeometry args={[0.048, 10, 10]} />
          <meshBasicMaterial color="#f5d0fe" />
        </mesh>
        {/* Back rim highlight from the portal */}
        <pointLight position={[0.8, 1.3, -0.1]} color="#d8b4fe" intensity={2.4} distance={3.2} />
      </group>
    </group>
  );
}

function MistCloudBank() {
  const puffs = useMemo(
    () => [
      [-1.5, -2.55, -3.5, 2.8, '#2b1e5c', 0.22],
      [1.2, -2.85, -3.2, 3.2, '#3b1f70', 0.25],
      [4.2, -2.4, -4.1, 2.9, '#312061', 0.2],
      [-0.4, -2.15, -6.2, 3.8, '#4c2882', 0.16],
      [3.5, -2.1, -6.8, 3.9, '#2e1d5e', 0.18],
    ],
    []
  );

  return (
    <group>
      {puffs.map(([x, y, z, r, col, op], i) => (
        <mesh key={i} position={[x, y, z]} scale={[1.8, 0.62, 1.0]}>
          <sphereGeometry args={[r, 18, 14]} />
          <meshBasicMaterial color={col} transparent opacity={op} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function HeroCameraRig({ pointer }) {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, pointer.current.x * 0.45, dt * 2);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 0.15 + pointer.current.y * 0.24, dt * 2);
    state.camera.lookAt(1.0, 0.1, -2.5);
  });
  return null;
}

export default function HeroUniverseScene() {
  const pointer = useRef({ x: 0, y: 0 });

  return (
    <div
      className="absolute inset-0 w-full h-full"
      onPointerMove={(e) => {
        pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
      }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.15, 7.6], fov: 44 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#080a18', 11, 30]} />
        <ambientLight intensity={0.55} color="#c4b5fd" />
        <directionalLight position={[-4, 5, 6]} intensity={1.15} color="#f5d0fe" />
        <pointLight position={[2.8, 2.5, -2.5]} intensity={3.8} distance={14} color="#c084fc" />
        <pointLight position={[0.5, -0.5, -2.0]} intensity={2.2} distance={10} color="#60a5fa" />

        <CosmicSkyDome />
        <Stars radius={36} depth={20} count={1600} factor={3} saturation={0.35} fade speed={0.4} />
        <Sparkles count={90} scale={[16, 8, 8]} size={2.2} speed={0.28} color="#e9d5ff" opacity={0.72} />
        <Sparkles count={40} scale={[12, 6, 5]} size={1.8} speed={0.22} color="#93c5fd" opacity={0.55} />

        <LilacMoon />
        <Float speed={0.6} rotationIntensity={0.03} floatIntensity={0.14}>
          <FantasyCastleCitadel />
        </Float>
        <DimensionalPortal />
        <MistCloudBank />
        <ForegroundTravelerLedge />

        <HeroCameraRig pointer={pointer} />
      </Canvas>
    </div>
  );
}
