import { useEffect, useRef, useState } from 'react';
import { getSurprise } from '../services/api';
import { WORLD_MAP } from '../data/worlds';
import { discoveryWorld } from './SurpriseReels';
import { makeWorkshopProps } from './workshopProps';
import './workshop.css';

const TAU = 2 * Math.PI;
const clamp = n => Math.max(0, Math.min(1, n));

function disc(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = fill;
  ctx.fill();
}

function glow(ctx, x, y, radius, color, power) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, color + '00');
  ctx.globalAlpha = power;
  disc(ctx, x, y, radius, gradient);
  ctx.globalAlpha = 1;
}

// Build the wheel once. Keep its highlights fixed relative to the desk lamp.
function makeGear() {
  const gear = new Path2D();
  for (let i = 0; i < 36; i++) {
    for (const [phase, radius] of [[0, 55], [0.15, 60], [0.58, 60], [0.72, 55]]) {
      const a = (i + phase) * TAU / 36;
      gear.lineTo(radius * Math.cos(a), radius * Math.sin(a));
    }
  }
  gear.closePath();
  for (let i = 0; i < 8; i++) {
    const a = TAU * i / 8;
    gear.moveTo(16 * Math.cos(a + 0.19), 16 * Math.sin(a + 0.19));
    gear.arc(0, 0, 46, a + 0.08, a + TAU / 8 - 0.08);
    gear.arc(0, 0, 16, a + TAU / 8 - 0.19, a + 0.19, true);
    gear.closePath();
  }
  return gear;
}

function drawGear(ctx, wheel, angle) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(1051, 456, 118, 117);
  ctx.clip();
  ctx.translate(1109, 519);
  ctx.scale(0.917, 1.02);
  const brass = ctx.createLinearGradient(-38, -46, 34, 58);
  ['#824015', '#f5b44f', '#88400f', '#ffcb6b', '#783312', '#d48b34']
    .forEach((color, i) => brass.addColorStop(i / 5, color));
  disc(ctx, 0, 0, 61, '#31160c');
  disc(ctx, 0, 0, 41, '#1a0f0a');
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8 - angle * 0.5;
    disc(ctx, 36 * Math.cos(a), 36 * Math.sin(a), 2.5, '#92501e');
  }
  ctx.rotate(angle);
  ctx.translate(0, 2);
  ctx.fillStyle = '#55230d';
  ctx.fill(wheel, 'evenodd');
  ctx.translate(0, -2);
  ctx.fillStyle = brass;
  ctx.fill(wheel, 'evenodd');
  ctx.strokeStyle = '#ffdb8eaa';
  ctx.lineWidth = 0.85;
  ctx.stroke(wheel);
  disc(ctx, 0, 0, 16, brass);
  disc(ctx, 0, 0, 12, '#57220b');
  disc(ctx, 0, 0, 9, brass);
  ctx.fillStyle = '#321809';
  ctx.fillRect(-6, -1.2, 12, 2.4);
  ctx.restore();
}

function gauge(ctx, x, y, radius, pressure) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(radius, radius);
  const enamel = ctx.createRadialGradient(-0.22, -0.24, 0, 0, 0, 1);
  enamel.addColorStop(0, '#ffebbe');
  enamel.addColorStop(1, '#d59c5e');
  disc(ctx, 0, 0, 1, enamel);
  ctx.rotate(0.75 * Math.PI);
  for (let i = 0; i <= 24; i++) {
    ctx.fillStyle = i > 20 ? '#a33214' : '#543017';
    ctx.fillRect(i % 4 ? 0.8 : 0.7, -0.02, i % 4 ? 0.12 : 0.22, 0.04);
    ctx.rotate(TAU / 32);
  }
  ctx.rotate((24 * pressure - 25) * TAU / 32);
  ctx.fillStyle = '#36190f';
  ctx.beginPath();
  ctx.moveTo(-0.24, -0.065);
  ctx.lineTo(0.86, 0);
  ctx.lineTo(-0.24, 0.065);
  ctx.fill();
  disc(ctx, 0, 0, 0.11, '#3a1b0e');
  disc(ctx, 0, 0, 0.05, '#ffa95a');
  ctx.restore();
}

// Cubic paths follow the streams of gold already painted above the hatch.
const trails = [
  [1145, 367, 1132, 195, 789, 273, 872, 46],
  [1160, 367, 1132, 254, 1255, 239, 1373, 146],
  [1190, 367, 1258, 253, 1447, 336, 1385, 190],
  [1145, 367, 1119, 241, 913, 255, 982, 154],
];

function drawEnergy(ctx, time, ignition, sparks, boost, age) {
  ctx.globalCompositeOperation = 'lighter';
  const pulse = 0.5 + 0.5 * Math.sin(time * 4);
  for (const [x, y, delay] of [[962, 528, 0], [1188, 510, 0.2], [1230, 510, 0.36]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(0.48, 1);
    const power = clamp((time - delay) * 4) * (1 + boost);
    glow(ctx, 0, 0, 60, x === 962 ? '#b43cff' : '#ff7615', power * (0.26 + 0.19 * pulse));
    glow(ctx, 0, 30 - ((time + delay) * 60 % 60), 20, '#fff4a6', power * 0.46);
    ctx.restore();
  }
  glow(ctx, 1164, 355, 103, '#ff961b', clamp(0.15 + 0.55 * ignition + 0.09 * pulse + boost * 0.55));
  for (const spark of sparks) {
    const burst = age - 0.68 - spark.delay * 0.17;
    if (burst > 0 && burst < 0.87) {
      const a = spark.offset * 0.075;
      const speed = spark.speed * 650;
      const x = 1164 + Math.sin(a) * speed * burst;
      const y = 360 - Math.cos(a) * speed * burst + 235 * burst ** 2;
      ctx.globalAlpha = 1 - burst / 0.87;
      disc(ctx, x, y, spark.size * 1.6, '#ffce57');
      disc(ctx, x, y, spark.size * 0.85, '#fff9cc');
    }
    const travel = (time - 0.52) * spark.speed - spark.delay;
    if (travel < 0) continue;
    const t = travel % 1;
    const s = 1 - t;
    const p = spark.path;
    const x = s ** 3 * p[0] + 3 * s * s * t * p[2] + 3 * s * t * t * p[4] + t ** 3 * p[6];
    const y = s ** 3 * p[1] + 3 * s * s * t * p[3] + 3 * s * t * t * p[5] + t ** 3 * p[7];
    const flicker = Math.sin(Math.PI * t) * (0.72 + 0.28 * Math.cos(25 * time + spark.delay * 50));
    const px = x + spark.offset * Math.sin(7 * t);
    const py = y + spark.offset * Math.cos(9 * t);
    ctx.globalAlpha = flicker * 0.25;
    disc(ctx, px, py, spark.size * 3, '#ff9e43');
    ctx.globalAlpha = flicker;
    disc(ctx, px, py, spark.size, '#fff1b3');
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
}

export default function WorkshopMotion({ reduced, onEnterWorld }) {
  const image = useRef(null);
  const surface = useRef(null);
  const plane = useRef(null);
  const started = useRef(-Infinity);
  const [busy, setBusy] = useState(false);
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState(false);

  // Align the art, moving parts and hit targets in one coordinate system.
  useEffect(() => {
    const stage = plane.current;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const artWidth = height * 1672 / 941;
      const centre = width < 768 ? 0.5 : 0.72;
      stage.style.left = Math.min(width * centre - artWidth * 0.72, width - 36 - artWidth * 0.86) + 'px';
    });
    observer.observe(stage.parentElement);
    return () => observer.disconnect();
  }, []);

  async function pull() {
    if (busy) return;
    started.current = performance.now();
    setBusy(true);
    setTicket(null);
    setError(false);
    try {
      const [item] = await Promise.all([
        getSurprise(),
        new Promise(resolve => setTimeout(resolve, reduced ? 0 : 1240)),
      ]);
      const world = WORLD_MAP[discoveryWorld(item)];
      if (!world || item.kind === 'fallback') throw new Error('No discovery available');
      setTicket({ item, world });
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (reduced) return;
    const canvas = surface.current;
    const artwork = image.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const wheel = makeGear();
    const drawProps = makeWorkshopProps(artwork);
    const sparks = Array.from({ length: 104 }, (_, i) => ({
      path: trails[i % trails.length],
      speed: 0.38 + Math.random() * 0.45,
      size: 0.8 + Math.random() * 1.65,
      offset: (Math.random() - 0.5) * 34,
      delay: Math.random(),
    }));
    let elapsed = 0;
    let extraTurn = 0;
    let previous = 0;
    let frame;
    let visible = false;
    function tick(now) {
      if (now - previous >= 1000 / 30) {
        const dt = Math.min(now - previous, 80) / 1000;
        elapsed += dt;
        previous = now;
        const ignition = Math.exp(-(((elapsed - 0.92) / 0.38) ** 2));
        const age = (now - started.current) / 1000;
        const boost = clamp((age - 0.13) * 4) * clamp((1.36 - age) * 2);
        extraTurn += dt * boost * 5;
        const pressure = 0.2 + 0.39 * (1 - Math.exp(-elapsed * 2.4)) + 0.22 * ignition + 0.18 * boost;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        drawProps(ctx, elapsed, age, boost);
        drawGear(ctx, wheel, elapsed * 0.47 + extraTurn + 1.5 * (1 - Math.exp(-elapsed * 1.6)));
        gauge(ctx, 1329, 420, 26, pressure + 0.072 * Math.sin(elapsed * 2.7));
        gauge(ctx, 1371, 490, 18, pressure - 0.08 * Math.sin(elapsed * 3.2));
        drawEnergy(ctx, elapsed, ignition, sparks, boost, age);
        ctx.restore();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && artwork.naturalWidth) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    artwork.addEventListener('load', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      artwork.removeEventListener('load', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [reduced]);

  return (
    <div className="workshop-scene">
      <div className="workshop-plane" ref={plane}>
        <div className="workshop-visual">
          <img ref={image} src="/art/machine-hero.jpg" fetchpriority="high"
            alt="A brass invention sends a controller, a book, a flask and an airship into the air."
            className="hero-art-img brightness-[0.88] saturate-[1.08]" />
          {!reduced && <canvas ref={surface} width="1672" height="941" aria-hidden="true" />}
        </div>
        <button type="button" className="workshop-lever" onClick={pull}
          aria-label="Pull the red lever for a discovery ticket" aria-disabled={busy}>
          <span>{busy ? 'Printing…' : 'Pull'}</span>
        </button>
        <div className="ticket-slot" aria-live="polite">
          {ticket && (
            <button type="button" className="workshop-ticket"
              onClick={() => onEnterWorld(ticket.world, ticket.item)}>
              <span>✦ {ticket.world.name} ✦</span>
              <strong>{ticket.item.title}</strong>
              <small>Enter world →</small>
            </button>
          )}
          {error && <span role="alert">No ticket available. Try again.</span>}
        </div>
      </div>
    </div>
  );
}
