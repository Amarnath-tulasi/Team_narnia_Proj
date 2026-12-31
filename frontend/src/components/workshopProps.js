// Local artwork coordinates in machine-hero.jpg. Only moving parts are repainted.
const TAU = Math.PI * 2;
const clamp = v => Math.min(1, Math.max(0, v));
const smooth = v => clamp(v) ** 2 * (3 - 2 * clamp(v));

function paintSprite(ctx, image, outline, x, y, dx, dy, roll) {
  ctx.save();
  ctx.translate(x + dx, y + dy);
  ctx.rotate(roll);
  ctx.translate(-x, -y);
  ctx.clip(outline);
  ctx.drawImage(image, 0, 0);
  ctx.restore();
}

// Recessed starlight behind the two airborne objects, painted once per mount.
function skyPatch(x, y, width, height, color) {
  const sky = document.createElement('canvas');
  sky.width = width;
  sky.height = height;
  const c = sky.getContext('2d');
  c.translate(width / 2, height / 2);
  c.scale(width / 2, height / 2);
  const haze = c.createRadialGradient(0, 0, 0.77, 0, 0, 1);
  haze.addColorStop(0, color);
  haze.addColorStop(1, color + '00');
  c.fillStyle = haze;
  c.fillRect(-1, -1, 2, 2);
  c.resetTransform();
  for (let i = 0; i < 115; i++) {
    c.fillStyle = i % 3 ? '#bc95ff66' : '#ffdea688';
    c.fillRect(Math.random() * width, Math.random() * height, Math.random() * 2, 1.4);
  }
  return ctx => ctx.drawImage(sky, x - width / 2, y - height / 2);
}

function turnPage(ctx, time) {
  const progress = (time % 4.6) / 2.45;
  if (progress > 1) return;
  const angle = Math.PI * smooth(progress);
  // Curl a sheet around the diagonal spine. The outside edge trails the binding.
  function point(u, v) {
    const theta = angle - 0.42 * u * Math.sin(angle);
    const across = u * Math.cos(theta);
    const lift = u * Math.sin(theta);
    return [1121 + 46 * v + 39 * across - 8 * u,
      167 + 44 * v - 17 * across - 20 * u - 48 * lift - 7 * Math.sin(Math.PI * u)];
  }
  ctx.save();
  ctx.globalAlpha = Math.min(1, progress * 10, (1 - progress) * 10);
  const paper = ctx.createLinearGradient(1100, 155, 1180, 196);
  paper.addColorStop(0, '#cf8341');
  paper.addColorStop(0.45, '#ffedb6');
  paper.addColorStop(1, '#efb263');
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) ctx.lineTo(...point(i / 24, 0));
  for (let i = 24; i >= 0; i--) ctx.lineTo(...point(i / 24, 1));
  ctx.closePath();
  ctx.fillStyle = paper;
  ctx.fill();
  ctx.strokeStyle = '#ffe3a0';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.strokeStyle = '#78422370';
  ctx.lineWidth = 0.8;
  for (let row = 2; row < 11; row++) {
    ctx.beginPath();
    for (let i = 3; i < 17; i++) ctx.lineTo(...point(i / 20, row / 13));
    ctx.stroke();
  }
  ctx.restore();
}

function bubbles(ctx, time) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(1284, 136, 34, 0, TAU);
  ctx.clip();
  ctx.lineWidth = 1.25;
  for (let i = 0; i < 15; i++) {
    const age = (time * (0.46 + (i % 4) * 0.15) + i * 0.618) % 1;
    const x = 1284 + 26 * Math.sin(i * 4) + 2 * Math.sin(age * 9 + i);
    const y = 169 - age * 40;
    ctx.globalAlpha = Math.sin(age * Math.PI);
    ctx.strokeStyle = '#ffe0f7';
    ctx.beginPath();
    ctx.arc(x, y, 1.2 + age * (1 + i % 3), 0, TAU);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.fillRect(x - 1, y - 2, 1.6, 1.6);
  }
  ctx.restore();
}

function pullLever(ctx, pull) {
  if (pull <= 0) return;
  ctx.save();
  // Reveal the shadowed casing and wall behind the resting handle.
  ctx.lineCap = 'round';
  const wall = ctx.createLinearGradient(1400, 530, 1436, 612);
  wall.addColorStop(0, '#173241');
  wall.addColorStop(0.8, '#0a1e2a');
  wall.addColorStop(1, '#092027');
  ctx.strokeStyle = wall;
  ctx.lineWidth = 46;
  ctx.beginPath();
  ctx.moveTo(1436, 556);
  ctx.lineTo(1426, 571);
  ctx.stroke();
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.moveTo(1423, 576);
  ctx.lineTo(1381, 649);
  ctx.stroke();
  ctx.translate(1378, 651);
  ctx.rotate(0.55 + 1.25 * pull);
  const rod = ctx.createLinearGradient(-8, 0, 8, 0);
  ['#491907', '#f5a23d', '#fff7b9', '#984711', '#431908'].forEach((color, i) => rod.addColorStop(i / 4, color));
  ctx.fillStyle = rod;
  ctx.fillRect(-8, -103, 16, 109);
  ctx.fillRect(-11, -97, 22, 7);
  const ruby = ctx.createRadialGradient(-8, -121, 0, 0, -112, 22);
  ruby.addColorStop(0, '#fffbea');
  ruby.addColorStop(0.17, '#f8874d');
  ruby.addColorStop(0.43, '#b01b08');
  ruby.addColorStop(0.92, '#430404');
  ruby.addColorStop(1, '#eb8639');
  ctx.fillStyle = ruby;
  ctx.beginPath();
  ctx.arc(0, -112, 22, 0, TAU);
  ctx.fill();
  ctx.restore();
}

export function makeWorkshopProps(image) {
  const body = new Path2D('M949 700 L939 468 L968 418 L1016 405 L1067 402 L1074 375 Q1182 357 1291 375 L1301 391 Q1367 362 1382 438 L1419 483 L1425 533 L1460 536 L1452 698 L1470 735 L1273 764 L1199 744 L1163 785 L1030 783 L1033 731 L934 722 Z');
  const ship = new Path2D('M944 101 L960 102 Q961 77 1000 54 L995 34 L1003 31 L1012 48 Q1066 19 1105 44 Q1087 79 1051 94 L1058 110 L1075 104 L1067 127 L1011 154 L987 133 L1002 128 L994 114 L969 117 L954 133 L955 113 L937 117 Z');
  const pad = new Path2D('M1264 244 Q1267 222 1296 197 Q1312 185 1330 197 L1356 204 Q1384 199 1387 229 Q1376 291 1350 282 L1339 256 L1299 244 Q1260 279 1264 244 Z');
  const sky = skyPatch(1007, 87, 289, 213, '#16122e');
  const mist = skyPatch(1327, 236, 183, 142, '#32204a');
  return (ctx, time, age, boost) => {
    sky(ctx);
    mist(ctx);
    const drift = time * 0.53;
    const dx = 48 * Math.sin(drift);
    const dy = 10 * Math.sin(drift * 2);
    paintSprite(ctx, image, ship, 1022, 86, dx, dy, 0.025 * Math.sin(drift));
    // Streamers flutter independently of the hull.
    for (const [x, y] of [[1000, 29], [958, 73]]) {
      const wave = 5 * Math.sin(5 * time + x);
      ctx.beginPath();
      ctx.moveTo(x + dx, y + dy);
      ctx.bezierCurveTo(x + dx - 18, y + dy + wave, x + dx - 30, y + dy + 20, x + dx - 54, y + dy + 17 + wave);
      ctx.lineTo(x + dx - 10, y + dy - 4);
      ctx.fillStyle = '#b53f20';
      ctx.fill();
    }
    const hover = 12 * Math.sin(1.56 * time);
    paintSprite(ctx, image, pad, 1326, 236, 0, hover, 0.065 * Math.sin(time));
    turnPage(ctx, time);
    bubbles(ctx, time);
    if (boost > 0) {
      ctx.translate(1.6 * boost * Math.sin(age * 78), 2 * boost * Math.sin(age * 105));
      ctx.save();
      ctx.clip(body);
      ctx.drawImage(image, 0, 0);
      ctx.restore();
    }
    pullLever(ctx, smooth(age / 0.33) - smooth((age - 0.77) / 0.5));
  };
}
