import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './celestial.css';

const TAU = Math.PI * 2;
const duration = 1350;
const blades = 10;
const step = TAU / blades;

function smooth(x) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}

function drawGear(ctx, radius, angle, accent) {
  ctx.save();
  ctx.rotate(angle);
  const brass = ctx.createLinearGradient(-radius, -radius, radius, radius);
  brass.addColorStop(0, '#684225');
  brass.addColorStop(0.32, '#ffe5a0');
  brass.addColorStop(0.55, '#996036');
  brass.addColorStop(0.78, '#f4ca80');
  brass.addColorStop(1, '#81502c');
  ctx.fillStyle = brass;
  ctx.beginPath();
  for (let i = 0; i < 72; i++) {
    const r = radius * (i % 4 < 2 ? 1 : 0.88);
    ctx.lineTo(r * Math.cos(i * TAU / 72), r * Math.sin(i * TAU / 72));
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#111527';
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.79, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = brass;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.67, 0, TAU);
  ctx.stroke();
  // Four-point star from the site's emblem.
  ctx.fillStyle = accent;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = radius * (i % 2 ? 0.15 : 0.56);
    ctx.lineTo(r * Math.cos(i * TAU / 8), r * Math.sin(i * TAU / 8));
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function createIris(canvas, world) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = Math.min(window.devicePixelRatio || 1, 1.5, 1800 / Math.max(width, height));
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  ctx.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
  const extent = Math.hypot(width, height) / 2;
  const outer = extent * 1.45;
  const hub = Math.min(width, height) * 0.084;
  const sparks = Array.from({ length: width < 700 ? 60 : 110 }, () => ({
    angle: Math.random() * TAU,
    delay: Math.random() * 0.17,
    speed: 0.22 + Math.random() * 0.83,
    size: 0.6 + Math.random() * 1.6,
  }));

  return t => {
    ctx.clearRect(-width / 2, -height / 2, width, height);
    // Both pages are fully covered from 42% through 56% of the cycle.
    const closed = smooth(t / 0.42) - smooth((t - 0.56) / 0.44);
    const gap = (1 - closed) * extent / Math.cos(step / 2);
    const twist = closed * 0.68;
    ctx.save();
    ctx.rotate(twist);
    // A solid backing under the seams prevents antialiasing gaps during navigation.
    ctx.fillStyle = '#111422';
    ctx.beginPath();
    ctx.rect(-outer, -outer, outer * 2, outer * 2);
    for (let i = 0; i < blades; i++) {
      const x = gap * Math.cos(i * step);
      const y = gap * Math.sin(i * step);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill('evenodd');

    const sweep = 0.12 + 0.86 * closed;
    const bend = gap + (outer - gap) * 0.52;
    for (let i = 0; i < blades; i++) {
      ctx.rotate(step);
      const steel = ctx.createLinearGradient(gap, 0, gap * 0.72, extent * 0.66);
      steel.addColorStop(0, '#424657');
      steel.addColorStop(0.18, '#24293d');
      steel.addColorStop(0.64, '#111422');
      steel.addColorStop(1, '#080b15');
      ctx.beginPath();
      ctx.moveTo(gap, 0);
      ctx.lineTo(gap * Math.cos(step), gap * Math.sin(step));
      ctx.quadraticCurveTo(bend * Math.cos(step + sweep * 0.32), bend * Math.sin(step + sweep * 0.32),
        outer * Math.cos(step + sweep), outer * Math.sin(step + sweep));
      ctx.arc(0, 0, outer, step + sweep, sweep, true);
      ctx.quadraticCurveTo(bend * Math.cos(sweep * 0.32), bend * Math.sin(sweep * 0.32), gap, 0);
      ctx.fillStyle = steel;
      ctx.fill();
      ctx.strokeStyle = '#b98b547a';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(gap, 0);
      ctx.lineTo(gap * Math.cos(step), gap * Math.sin(step));
      ctx.strokeStyle = world.accent;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.restore();

    const glow = smooth((t - 0.28) / 0.15) * smooth((0.71 - t) / 0.15);
    if (glow > 0) {
      const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, hub * 3.5);
      halo.addColorStop(0, world.accent);
      halo.addColorStop(1, world.accent + '00');
      ctx.globalAlpha = glow * 0.72;
      ctx.fillStyle = halo;
      ctx.fillRect(-hub * 3.5, -hub * 3.5, hub * 7, hub * 7);
      ctx.globalAlpha = glow;
      drawGear(ctx, hub * glow, (t - 0.5) * 4, world.accent);
    }

    for (const spark of sparks) {
      const age = (t - 0.37 - spark.delay) / 0.46;
      if (age <= 0 || age >= 1) continue;
      const r = hub + extent * spark.speed * age * (2 - age);
      const angle = spark.angle + 0.24 * age;
      ctx.globalAlpha = Math.sin(Math.PI * age) * 0.88;
      ctx.fillStyle = spark.size > 1.7 ? '#ffe4a6' : world.accent;
      ctx.beginPath();
      ctx.arc(Math.cos(angle) * r, Math.sin(angle) * r, spark.size, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
}

export default function PortalTransition({ world, reduced, onComplete }) {
  const canvas = useRef(null);
  const navigate = useNavigate();
  const crossed = useRef(false);

  // Keep the original navigation callback throughout the transition, even after the route changes.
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
    const draw = !reduced && createIris(canvas.current, world);
    if (!draw) {
      enter();
      onComplete();
      return;
    }
    let frame;
    const start = performance.now();
    const tick = now => {
      const t = Math.max(0, (now - start) / duration);
      if (t >= 0.49) enter();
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
