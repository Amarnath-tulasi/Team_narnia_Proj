import { useEffect, useRef } from 'react';

// High-DPI animated painterly 2D canvas scenes for the #beyond editorial gallery.
// Zero extra WebGL contexts, zero screenshots, 60fps ambient motion & hover depth.
export default function BeyondSceneCanvas({ scene }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = null;
    let width = 360;
    let height = 450;

    const stars = Array.from({ length: 58 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 72) / 100,
      r: 0.7 + (i % 3) * 0.55,
      phase: i * 1.3,
    }));

    const sprites = Array.from({ length: 18 }, (_, i) => ({
      x: 0.42 + ((i * 19) % 48) / 100,
      y: 0.16 + ((i * 29) % 52) / 100,
      size: 2.5 + (i % 4) * 1.5,
      speed: 0.4 + (i % 5) * 0.15,
      phase: i * 0.9,
      color: ['#e879f9', '#c4b5fd', '#7dd3fc', '#f5d0fe'][i % 4],
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(240, rect.width || 360);
      height = Math.max(300, rect.height || 450);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const drawStars = (t, maxY = 0.75) => {
      stars.forEach((s) => {
        if (s.y > maxY) return;
        const twinkle = 0.45 + Math.sin(t * 2.1 + s.phase) * 0.45;
        ctx.fillStyle = `rgba(243, 240, 255, ${twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const drawArcade = (t) => {
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, '#07091c');
      sky.addColorStop(0.55, '#19103f');
      sky.addColorStop(1, '#08091a');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);
      drawStars(t, 0.7);

      // Luminous lilac moon
      const mx = width * 0.72;
      const my = height * 0.2;
      const mr = width * 0.14;
      const halo = ctx.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 3.1);
      halo.addColorStop(0, 'rgba(233,213,255,0.85)');
      halo.addColorStop(0.28, 'rgba(139,92,246,0.34)');
      halo.addColorStop(1, 'rgba(8,10,24,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(mx, my, mr * 3.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f3e8ff';
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();

      // Misty pine ridge silhouette
      ctx.fillStyle = '#0c0b22';
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, height * 0.68);
      for (let x = 0; x <= width; x += width / 14) {
        const peak = Math.sin(x * 0.04) * 24 + Math.cos(x * 0.09) * 18;
        ctx.lineTo(x, height * 0.64 - peak);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Arcade cabinet glowing portal
      const cx = width * 0.36;
      const cy = height * 0.56;
      const cabGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, width * 0.44);
      cabGlow.addColorStop(0, 'rgba(192,132,252,0.52)');
      cabGlow.addColorStop(0.45, 'rgba(109,40,217,0.18)');
      cabGlow.addColorStop(1, 'rgba(8,10,24,0)');
      ctx.fillStyle = cabGlow;
      ctx.fillRect(0, height * 0.25, width, height * 0.75);

      ctx.fillStyle = '#171137';
      ctx.strokeStyle = 'rgba(182,138,255,0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 56, cy - 86);
      ctx.lineTo(cx + 42, cy - 72);
      ctx.lineTo(cx + 50, cy - 32);
      ctx.lineTo(cx + 38, cy + 12);
      ctx.lineTo(cx + 52, cy + 52);
      ctx.lineTo(cx + 46, cy + 126);
      ctx.lineTo(cx - 56, cy + 126);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Screen
      const scr = ctx.createLinearGradient(cx - 38, cy - 42, cx + 32, cy + 18);
      scr.addColorStop(0, '#f5d0fe');
      scr.addColorStop(0.48, '#a855f7');
      scr.addColorStop(1, '#3b0764');
      ctx.fillStyle = scr;
      ctx.fillRect(cx - 42, cy - 46, 74, 58);

      // Rising luminous pixel sprites
      sprites.forEach((sp) => {
        const yOff = ((t * sp.speed * 0.08 + sp.phase) % 0.48);
        const sx = (sp.x + Math.sin(t + sp.phase) * 0.03) * width;
        const sy = (sp.y + 0.35 - yOff) * height;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(t * 0.8 + sp.phase);
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = 0.82 * Math.sin(Math.min(1, yOff / 0.48) * Math.PI);
        ctx.fillRect(-sp.size / 2, -sp.size / 2, sp.size, sp.size);
        ctx.restore();
      });
      ctx.globalAlpha = 1;
    };

    const drawGalaxyJar = (t) => {
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#070a1c');
      bg.addColorStop(0.6, '#12123c');
      bg.addColorStop(1, '#070817');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      drawStars(t, 0.9);

      const cx = width * 0.5;
      const cy = height * 0.68;
      const r = width * 0.24;

      // Swirling upward energy stream
      for (let k = 0; k < 2; k++) {
        ctx.beginPath();
        ctx.strokeStyle = k === 0 ? 'rgba(103,232,249,0.52)' : 'rgba(192,132,252,0.56)';
        ctx.lineWidth = k === 0 ? 14 : 6;
        ctx.lineCap = 'round';
        for (let i = 0; i <= 40; i++) {
          const p = i / 40;
          const x = cx + Math.sin(p * 6.5 - t * 1.6 + k * 2) * (width * 0.16 * (1 - p * 0.2));
          const y = cy - p * height * 0.66;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Orbital rings
      ctx.save();
      ctx.translate(cx, height * 0.45);
      ctx.rotate(-0.26 + Math.sin(t * 0.4) * 0.05);
      ctx.strokeStyle = 'rgba(103,232,249,0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, width * 0.36, height * 0.09, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Glass sphere enclosing glowing galaxy
      const gal = ctx.createRadialGradient(cx, cy, 4, cx, cy, r * 1.4);
      gal.addColorStop(0, '#fdf4ff');
      gal.addColorStop(0.28, '#a855f7');
      gal.addColorStop(0.62, '#2563eb');
      gal.addColorStop(1, 'rgba(8,10,24,0)');
      ctx.fillStyle = gal;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(186,230,253,0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Floating crystals
      [
        [width * 0.28, height * 0.24 + Math.sin(t * 1.2) * 8, 22, 'rgba(56,189,248,0.68)'],
        [width * 0.74, height * 0.36 + Math.cos(t * 1.1) * 7, 16, 'rgba(192,132,252,0.72)'],
      ].forEach(([dx, dy, s, fill]) => {
        ctx.fillStyle = fill;
        ctx.strokeStyle = 'rgba(224,242,254,0.85)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(dx, dy - s * 1.3);
        ctx.lineTo(dx + s, dy);
        ctx.lineTo(dx, dy + s * 1.3);
        ctx.lineTo(dx - s, dy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    };

    const drawAurora = (t) => {
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#05122b');
      bg.addColorStop(0.55, '#0b1638');
      bg.addColorStop(1, '#070917');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      drawStars(t, 0.78);

      // Waving aurora ribbons
      for (let b = 0; b < 3; b++) {
        const grad = ctx.createLinearGradient(0, height * 0.08, width, height * 0.5);
        grad.addColorStop(0, 'rgba(56,189,248,0)');
        grad.addColorStop(0.45, b === 1 ? 'rgba(167,139,250,0.42)' : 'rgba(56,189,248,0.45)');
        grad.addColorStop(1, 'rgba(94,234,212,0.12)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, height * 0.1 + b * 26);
        for (let x = 0; x <= width; x += width / 16) {
          const y = height * 0.16 + b * 28 + Math.sin(x * 0.015 + t * 0.9 + b) * 32;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height * 0.56);
        ctx.lineTo(0, height * 0.56);
        ctx.closePath();
        ctx.fill();
      }

      // Giant ringed planet
      const px = width * 0.74;
      const py = height * 0.44;
      ctx.fillStyle = 'rgba(30,47,92,0.82)';
      ctx.beginPath();
      ctx.arc(px, py, width * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.28);
      ctx.strokeStyle = 'rgba(147,197,253,0.58)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(0, 0, width * 0.42, height * 0.06, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Mountain ridge + explorer telescope silhouette
      ctx.fillStyle = '#070917';
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, height * 0.72);
      ctx.quadraticCurveTo(width * 0.35, height * 0.64, width * 0.65, height * 0.76);
      ctx.lineTo(width, height * 0.7);
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Tiny observer
      ctx.fillStyle = '#04050e';
      ctx.beginPath();
      ctx.arc(width * 0.28, height * 0.59, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(width * 0.265, height * 0.605, 11, 26);
    };

    const drawDoorways = (t) => {
      const bg = ctx.createRadialGradient(width * 0.5, height * 0.42, 16, width * 0.5, height * 0.48, height * 0.85);
      bg.addColorStop(0, '#13264e');
      bg.addColorStop(0.55, '#091028');
      bg.addColorStop(1, '#060814');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      drawStars(t, 0.96);

      const doors = [
        [0.24, 0.48, 0.85, '#67e8f9', '#1e40af'],
        [0.5, 0.36, 1.15, '#c4b5fd', '#6d28d9'],
        [0.76, 0.52, 0.9, '#fde68a', '#b45309'],
        [0.36, 0.72, 0.68, '#5eead4', '#0f766e'],
        [0.68, 0.76, 0.62, '#7dd3fc', '#0369a1'],
      ];

      doors.forEach(([fx, fy, sc, glow, deep], i) => {
        const x = fx * width;
        const y = fy * height + Math.sin(t * 0.9 + i * 1.4) * 7;
        const w = 44 * sc;
        const h = 76 * sc;

        const g = ctx.createRadialGradient(x, y, 4, x, y, w * 1.9);
        g.addColorStop(0, glow);
        g.addColorStop(0.35, deep);
        g.addColorStop(1, 'rgba(8,10,24,0)');
        ctx.fillStyle = g;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(x, y, w * 1.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.fillStyle = deep;
        ctx.strokeStyle = glow;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(x - w / 2, y - h / 2, w, h, [w / 2, w / 2, 2, 2]);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fdf4ff';
        ctx.globalAlpha = 0.55 + Math.sin(t * 1.8 + i) * 0.2;
        ctx.beginPath();
        ctx.roundRect(x - w * 0.28, y - h * 0.34, w * 0.56, h * 0.72, [w * 0.3, w * 0.3, 0, 0]);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    };

    const drawMysteryArch = (t) => {
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#070a1c');
      bg.addColorStop(0.68, '#171530');
      bg.addColorStop(1, '#090916');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      drawStars(t, 0.76);

      const cx = width * 0.5;
      const cy = height * 0.54;
      const r = width * 0.28;

      // Golden glow behind ruined archway
      const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, r * 2.2);
      g.addColorStop(0, 'rgba(230,194,122,0.5)');
      g.addColorStop(0.45, 'rgba(180,120,40,0.16)');
      g.addColorStop(1, 'rgba(8,10,24,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Stone ruined arch
      ctx.strokeStyle = '#332f48';
      ctx.lineWidth = 30;
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI, 0, false);
      ctx.stroke();

      // Pillars
      ctx.fillStyle = '#26233a';
      ctx.fillRect(cx - r - 15, cy, 30, height * 0.36);
      ctx.fillRect(cx + r - 15, cy, 30, height * 0.36);

      // Pulsing golden carved runes along the arch
      ctx.strokeStyle = `rgba(244, 209, 130, ${0.62 + Math.sin(t * 2) * 0.28})`;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 10]);
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI + 0.12, -0.12, false);
      ctx.stroke();
      ctx.setLineDash([]);

      // Ground hill
      ctx.fillStyle = '#070812';
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, height * 0.78);
      ctx.quadraticCurveTo(width * 0.5, height * 0.72, width, height * 0.8);
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();
    };

    const render = (now) => {
      const t = now * 0.001;
      if (scene === 'arcade') drawArcade(t);
      else if (scene === 'galaxy-jar') drawGalaxyJar(t);
      else if (scene === 'aurora') drawAurora(t);
      else if (scene === 'doorways') drawDoorways(t);
      else drawMysteryArch(t);

      // Subtle bottom fade vignette
      const v = ctx.createLinearGradient(0, height * 0.68, 0, height);
      v.addColorStop(0, 'rgba(8,10,24,0)');
      v.addColorStop(1, 'rgba(8,10,24,0.88)');
      ctx.fillStyle = v;
      ctx.fillRect(0, height * 0.68, width, height * 0.32);

      if (!prefersReduced) rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    window.addEventListener('resize', resize);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [scene]);

  return <canvas ref={canvasRef} className="w-full h-full block transition-transform duration-700 group-hover:scale-105" aria-hidden="true" />;
}
