import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

// React Three Fiber used strictly where it elevates visual craft:
// multi-depth cosmic starfield, drifting magical dust motes, and smooth mouse parallax depth.
// ZERO low-poly geometric islands, cones, cylinders, or primitive placeholder buildings.

function NebulaDustLayer({ count = 110, radius = 14, color = '#d8b4fe', size = 0.08, speed = 0.04 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * radius * 2;
      arr[i * 3 + 1] = (Math.random() - 0.5) * radius * 1.1;
      arr[i * 3 + 2] = (Math.random() - 0.5) * radius - 3;
    }
    return arr;
  }, [count, radius]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += Math.min(delta, 0.05) * speed;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        transparent
        opacity={0.72}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ParallaxCamera({ pointer }) {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, pointer.current.x * 0.85, dt * 1.8);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, pointer.current.y * 0.45, dt * 1.8);
    state.camera.lookAt(0, 0, -4);
  });
  return null;
}

export default function AmbientCosmos() {
  const pointer = useRef({ x: 0, y: 0 });

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      onPointerMove={(e) => {
        pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
      }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Stars radius={42} depth={28} count={2000} factor={2.8} saturation={0.35} fade speed={0.35} />
        <Sparkles count={75} scale={[16, 9, 8]} size={2.2} speed={0.22} color="#e9d5ff" opacity={0.62} />
        <Sparkles count={35} scale={[14, 8, 6]} size={1.9} speed={0.18} color="#7dd3fc" opacity={0.48} />
        <Sparkles count={24} scale={[14, 8, 6]} size={1.7} speed={0.14} color="#e6c27a" opacity={0.45} />
        <NebulaDustLayer count={90} radius={13} color="#a855f7" size={0.075} speed={0.018} />
        <NebulaDustLayer count={55} radius={11} color="#38bdf8" size={0.06} speed={-0.012} />
        <ParallaxCamera pointer={pointer} />
      </Canvas>
    </div>
  );
}
