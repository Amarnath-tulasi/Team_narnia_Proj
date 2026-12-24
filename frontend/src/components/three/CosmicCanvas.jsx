import { Sparkles } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

const SOFT_WHITE = '#F5F3FF';
const VIOLET = '#A78BFA';
const PINK = '#E879F9';

const STAR_COUNT = 1500;
const TUNNEL_DEPTH = 220;

function placeStar(positions, i, z) {
  const angle = Math.random() * Math.PI * 2;
  const radius = 2 + Math.random() * 26;
  const o = i * 6;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;
  positions[o] = x;
  positions[o + 1] = y;
  positions[o + 2] = z;
  positions[o + 3] = x;
  positions[o + 4] = y;
  positions[o + 5] = z;
}

/** Smooth starfield warp tunnel driven by a mutable speed ref. */
function WarpTunnel({ speed, color = VIOLET }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(STAR_COUNT * 6);
    for (let i = 0; i < STAR_COUNT; i++) placeStar(positions, i, -Math.random() * TUNNEL_DEPTH);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const attr = geometry.getAttribute('position');
    const positions = attr.array;
    const v = speed.value;
    const tail = 0.4 + v * 0.11;
    for (let i = 0; i < STAR_COUNT; i++) {
      const o = i * 6;
      let z = (positions[o + 2] ?? 0) + v * delta;
      if (z > 4) {
        placeStar(positions, i, -TUNNEL_DEPTH);
        z = -TUNNEL_DEPTH;
      }
      positions[o + 2] = z;
      positions[o + 5] = z - tail;
    }
    attr.needsUpdate = true;
  });

  return (
    <lineSegments geometry={geometry} frustumCulled={false}>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={0.92}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}

/** Drifting magical particles over the hero; lean gently toward the mouse pointer. */
function AmbientParticles() {
  const group = useRef(null);

  useFrame((state, rawDelta) => {
    const g = group.current;
    if (!g) return;
    const k = Math.min(rawDelta, 0.05) * 1.5;
    g.rotation.y += (state.pointer.x * 0.12 - g.rotation.y) * k;
    g.rotation.x += (-state.pointer.y * 0.08 - g.rotation.x) * k;
  });

  return (
    <group ref={group}>
      <Sparkles count={90} scale={[22, 12, 6]} size={2.6} speed={0.25} opacity={0.75} color={SOFT_WHITE} />
      <Sparkles count={50} scale={[18, 10, 4]} size={5} speed={0.35} opacity={0.6} color={PINK} />
    </group>
  );
}

export default function CosmicCanvas({ mode = 'ambient', speed, color = VIOLET, active = true }) {
  const fallbackSpeed = useRef({ value: 55 });
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 8], fov: 60, near: 0.1, far: 300 }}
      gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
      style={{ pointerEvents: 'none' }}
    >
      {mode === 'warp' ? (
        <WarpTunnel speed={speed ?? fallbackSpeed.current} color={color} />
      ) : (
        <AmbientParticles />
      )}
    </Canvas>
  );
}
