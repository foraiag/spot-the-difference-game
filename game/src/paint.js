// Small canvas painting helpers shared by every scene.
// All coordinates are in panel space: 560 x 440, origin at the panel's top-left.

export function skyGradient(ctx, stops, height = 440) {
  const g = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 560, height);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** A hanging paper lantern; `lit` false renders it dark and unlit. */
export function lantern(ctx, x, y, scale, body, lit = true) {
  if (lit) glow(ctx, x, y, 34 * scale, 'rgba(255,196,92,0.35)');
  ellipse(ctx, x, y, 13 * scale, 16 * scale, lit ? body : '#5a5266');
  ctx.strokeStyle = 'rgba(60,32,20,0.45)';
  ctx.lineWidth = 1.4 * scale;
  for (const dx of [-8, -4, 0, 4, 8]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(dx) * scale + 1, 16 * scale, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, x - 6 * scale, y - 19 * scale, 12 * scale, 4 * scale, '#7a4a26');
  rect(ctx, x - 6 * scale, y + 15 * scale, 12 * scale, 4 * scale, '#7a4a26');
  line(ctx, x, y + 19 * scale, x, y + 27 * scale, '#c98a2d', 2 * scale);
}

/** A potted plant with a fan of leaves; `flower` adds one bloom of that colour. */
export function pottedPlant(ctx, x, y, scale, leaf, flower = null) {
  poly(ctx, [[x - 13 * scale, y], [x + 13 * scale, y], [x + 9 * scale, y + 20 * scale], [x - 9 * scale, y + 20 * scale]], '#b45a38');
  rect(ctx, x - 15 * scale, y - 5 * scale, 30 * scale, 7 * scale, '#c96a42');
  for (let i = -3; i <= 3; i += 1) {
    const lean = i * 9 * scale;
    const top = y - (30 - Math.abs(i) * 4) * scale;
    ellipse(ctx, x + lean, top + 8 * scale, 6 * scale, 15 * scale, leaf, i * 0.32);
  }
  if (flower) {
    for (let p = 0; p < 5; p += 1) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * 6 * scale, y - 34 * scale + Math.sin(a) * 6 * scale, 5 * scale, flower);
    }
    circle(ctx, x, y - 34 * scale, 4 * scale, '#ffd76a');
  }
}

/** A simple house with roof, door and windows; windows can be lit per index. */
export function house(ctx, x, y, w, h, wall, roof, litWindows = [true, true]) {
  rect(ctx, x, y, w, h, wall);
  poly(ctx, [[x - 8, y], [x + w / 2, y - h * 0.52], [x + w + 8, y]], roof);
  rect(ctx, x + w / 2 - 9, y + h - 34, 18, 34, '#5a3a26');
  circle(ctx, x + w / 2 + 5, y + h - 17, 2.2, '#f2b950');
  const spots = [[x + 12, y + 14], [x + w - 28, y + 14]];
  spots.forEach(([wx, wy], i) => {
    rect(ctx, wx, wy, 16, 20, litWindows[i] ? '#ffd76a' : '#3c4666');
    line(ctx, wx + 8, wy, wx + 8, wy + 20, '#5a3a26', 2);
    line(ctx, wx, wy + 10, wx + 16, wy + 10, '#5a3a26', 2);
  });
}

/** A sailboat; sail colour and flag pattern are the classic planted differences. */
export function sailboat(ctx, x, y, scale, sail, flagStripe = false) {
  poly(ctx, [[x - 34 * scale, y], [x + 34 * scale, y], [x + 22 * scale, y + 15 * scale], [x - 22 * scale, y + 15 * scale]], '#7a4a26');
  rect(ctx, x - 34 * scale, y - 4 * scale, 68 * scale, 5 * scale, '#96603a');
  line(ctx, x, y - 4 * scale, x, y - 66 * scale, '#4c3018', 3 * scale);
  poly(ctx, [[x + 3 * scale, y - 64 * scale], [x + 3 * scale, y - 8 * scale], [x + 30 * scale, y - 8 * scale]], sail);
  poly(ctx, [[x - 3 * scale, y - 58 * scale], [x - 3 * scale, y - 8 * scale], [x - 24 * scale, y - 8 * scale]], '#f7ead2');
  poly(ctx, [[x, y - 66 * scale], [x + 16 * scale, y - 61 * scale], [x, y - 56 * scale]], '#ef5d8f');
  if (flagStripe) line(ctx, x + 1, y - 63.5 * scale, x + 13 * scale, y - 61 * scale, '#ffffff', 2.4 * scale);
}

/** A fish facing left or right with stripes; `stripes` is a planted difference. */
export function fish(ctx, x, y, scale, body, stripes = 2, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * scale, scale);
  ellipse(ctx, 0, 0, 22, 11, body);
  poly(ctx, [[18, 0], [32, -10], [32, 10]], body);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  for (let i = 0; i < stripes; i += 1) ctx.fillRect(-12 + i * 9, -10, 4, 20);
  circle(ctx, -13, -3, 2.6, '#14202e');
  ellipse(ctx, -4, 8, 7, 3.4, 'rgba(0,0,0,0.18)', 0.5);
  ctx.restore();
}

/** A round tree with layered canopy; `apples` toggles fruit. */
export function tree(ctx, x, y, scale, leaf, apples = true) {
  rect(ctx, x - 5 * scale, y - 34 * scale, 10 * scale, 38 * scale, '#6a4526');
  circle(ctx, x, y - 58 * scale, 30 * scale, leaf);
  circle(ctx, x - 24 * scale, y - 42 * scale, 20 * scale, leaf);
  circle(ctx, x + 24 * scale, y - 42 * scale, 20 * scale, leaf);
  circle(ctx, x - 10 * scale, y - 68 * scale, 16 * scale, 'rgba(255,255,255,0.14)');
  if (apples) {
    for (const [dx, dy] of [[-18, -52], [8, -72], [20, -44], [-4, -38], [14, -60]]) {
      circle(ctx, x + dx * scale, y + dy * scale, 4 * scale, '#e8483f');
    }
  }
}

/** A cat sitting, tail curled; `collar` colour is a planted difference. */
export function cat(ctx, x, y, scale, fur, collar = '#ef5d8f') {
  ellipse(ctx, x, y, 16 * scale, 13 * scale, fur);
  circle(ctx, x, y - 18 * scale, 11 * scale, fur);
  poly(ctx, [[x - 10 * scale, y - 24 * scale], [x - 8 * scale, y - 36 * scale], [x - 2 * scale, y - 27 * scale]], fur);
  poly(ctx, [[x + 10 * scale, y - 24 * scale], [x + 8 * scale, y - 36 * scale], [x + 2 * scale, y - 27 * scale]], fur);
  circle(ctx, x - 4 * scale, y - 19 * scale, 1.8 * scale, '#1c2430');
  circle(ctx, x + 4 * scale, y - 19 * scale, 1.8 * scale, '#1c2430');
  ctx.strokeStyle = fur;
  ctx.lineWidth = 5 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x + 16 * scale, y + 4 * scale, 11 * scale, -0.4, 2.2);
  ctx.stroke();
  ctx.strokeStyle = collar;
  ctx.lineWidth = 3.4 * scale;
  ctx.beginPath();
  ctx.arc(x, y - 10 * scale, 9 * scale, 0.25, Math.PI - 0.25);
  ctx.stroke();
  circle(ctx, x, y - 2 * scale, 2.6 * scale, '#ffd76a');
}

/** Deterministic pseudo-random from a seed, for stars/sparkles that must match. */
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function starfield(ctx, seed, count, maxY, color = 'rgba(255,246,220,0.9)') {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i += 1) {
    const x = rnd() * 560;
    const y = rnd() * maxY;
    const r = 0.8 + rnd() * 1.7;
    circle(ctx, x, y, r, color);
  }
}
