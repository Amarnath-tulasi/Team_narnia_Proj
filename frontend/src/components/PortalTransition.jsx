import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './celestial.css';

const TAU = Math.PI * 2;
const duration = 1450;
const twist = { play: 0.3, learn: -0.5, experiment: 1.3, explore: -0.85 };

function smooth(x) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}

function createTunnel(canvas, world) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = Math.min(window.devicePixelRatio || 1, 1.5, 1800 / Math.max(width, height));
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  ctx.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);

  const radius = Math.hypot(width, height) / 2;
  const throat = Math.min(width, height) * 0.095;
  const stars = Array.from({ length: width < 700 ? 310 : 620 }, () => ({
    angle: Math.random() * TAU,
    depth: Math.random(),
    size: 0.4 + Math.random() * 1.6,
    length: 0.012 + Math.random() * 0.06,
  }));
  const sky = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  sky.addColorStop(0, world.secondary);
  sky.addColorStop(0.32, '#16112f');
  sky.addColorStop(1, '#03030e');

  return t => {
    ctx.clearRect(-width / 2, -height / 2, width, height);
    ctx.fillStyle = sky;
    ctx.fillRect(-width / 2, -height / 2, width, height);
    const travel = 0.15 * t + 2.8 * t * t;
    const roll = twist[world.id] * t;
    ctx.globalCompositeOperation = 'lighter';

    // Perspective projection. Near particles move faster and stretch toward the edges.
    for (const star of stars) {
      const z = 1 - ((star.depth + travel) % 1);
      const r = throat / z;
      if (r > radius * 1.5) continue;
      const tail = throat / (z + star.length * (0.3 + t * 2));
      const angle = star.angle + roll * (1 - z);
      ctx.strokeStyle = star.size > 1.6 ? '#fff6e5' : world.accent;
      ctx.globalAlpha = Math.min(0.95, (1 - z) * star.size);
      ctx.lineWidth = star.size * (1.2 - z);
      ctx.beginPath();
      ctx.moveTo(tail * Math.cos(angle), tail * Math.sin(angle));
      ctx.lineTo(r * Math.cos(angle), r * Math.sin(angle));
      ctx.stroke();
    }

    // Curved streams of light trace the walls as the camera moves forward.
    for (let i = 0; i < 32; i++) {
      const z = 1 - ((i / 32 + travel * 0.64) % 1);
      const r = throat / z;
      if (r > radius) continue;
      const a = i * 2.4 + roll * 3 + z * 4;
      ctx.globalAlpha = 0.32 * z;
      ctx.lineWidth = 1 + (i % 4) * 0.7;
      ctx.strokeStyle = i % 3 ? world.accent : world.secondary;
      ctx.beginPath();
      ctx.arc(0, 0, r, a, a + 1.9);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';

    // Open the centre onto the actual destination page after navigation.
    const opening = smooth((t - 0.52) / 0.48);
    const edge = throat + radius * opening * opening;
    const light = ctx.createRadialGradient(0, 0, 0, 0, 0, edge * 1.6);
    light.addColorStop(0, '#08051b');
    light.addColorStop(0.49, world.secondary);
    light.addColorStop(0.60, world.accent);
    light.addColorStop(0.625, '#fff');
    light.addColorStop(0.66, world.accent);
    light.addColorStop(1, 'transparent');
    ctx.fillStyle = light;
    ctx.fillRect(-width / 2, -height / 2, width, height);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.globalAlpha = smooth((t - 0.52) / 0.14);
    ctx.beginPath();
    ctx.arc(0, 0, edge * 0.96, 0, TAU);
    ctx.fillStyle = '#000';
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    canvas.style.opacity = smooth(t / 0.18) * smooth((1 - t) / 0.14);
  };
}

export default function PortalTransition({ world, reduced, onComplete }) {
  const canvas = useRef(null);
  const navigate = useNavigate();
  const crossed = useRef(false);

  // Keep the original navigation callback throughout a flight, even after the route changes.
  useEffect(() => {
    if (!world) {
      crossed.current = false;
      return;
    }
    const enter = () => {
      if (crossed.current) return;
      crossed.current = true;
      navigate(world.route);
    };
    const draw = !reduced && createTunnel(canvas.current, world);
    if (!draw) {
      enter();
      onComplete();
      return;
    }
    let frame;
    const start = performance.now();
    const tick = now => {
      const t = Math.max(0, (now - start) / duration);
      if (t >= 0.46) enter();
      if (t >= 1) return onComplete();
      draw(t);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [world, reduced, onComplete]);

  if (!world || reduced) return null;
  return (
    <canvas ref={canvas} className="portal-transition-overlay" role="status"
      aria-label={`Entering ${world.name}`} />
  );
}
