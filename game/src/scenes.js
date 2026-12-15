// The six Twinlight scenes. Each scene paints itself twice: side 0 is the
// original, side 1 is the twin with the planted differences applied. The
// `diffs` list names every difference with its panel-space centre and radius,
// which is also the click target. Differences are hidden by design: a motif
// repeated with one variation, an object present on one side only, a lit
// window gone dark, a sign turned, a stripe missing.
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, glow,
  lantern, pottedPlant, house, sailboat, fish, tree, cat, starfield, seeded,
} from './paint.js';

/** Scene 1 — Harbor at Dusk: boats, lanterns and a lighthouse. 8 differences. */
function drawHarbor(ctx, side) {
  skyGradient(ctx, [[0, '#2b2a5e'], [0.45, '#7a4a7e'], [0.72, '#e8875a'], [1, '#f2b950']], 300);
  starfield(ctx, 41, 46, 130);
  circle(ctx, 452, 96, 30, '#ffd76a');
  glow(ctx, 452, 96, 74, 'rgba(255,190,90,0.4)');
  // distant headland + lighthouse
  poly(ctx, [[0, 300], [0, 238], [90, 214], [168, 246], [196, 300]], '#33305e');
  rect(ctx, 108, 128, 26, 96, '#f2e6cf');
  rect(ctx, 108, 148, 26, 14, '#d94f4f');
  rect(ctx, 108, 180, 26, 14, '#d94f4f');
  poly(ctx, [[104, 128], [121, 106], [138, 128]], '#3a3358');
  circle(ctx, 121, 118, 6, side === 0 ? '#ffe9a8' : '#8d86a8'); // diff: lamp lit/dark
  if (side === 0) glow(ctx, 121, 118, 40, 'rgba(255,233,168,0.5)');
  // sea
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 296, 560, 144); ctx.clip();
  skyGradient(ctx, [[0, '#48779c'], [1, '#1f4258']], 440);
  const rnd = seeded(7);
  for (let i = 0; i < 42; i += 1) {
    const y = 306 + rnd() * 124;
    const x = rnd() * 560;
    line(ctx, x, y, x + 16 + rnd() * 26, y, 'rgba(255,220,170,0.35)', 2);
  }
  ellipse(ctx, 452, 330, 42, 7, 'rgba(255,205,110,0.5)');
  ellipse(ctx, 452, 356, 30, 5, 'rgba(255,205,110,0.35)');
  ctx.restore();
  rect(ctx, 0, 294, 560, 4, '#f7c873');
  // boats
  sailboat(ctx, 268, 322, 1.25, side === 0 ? '#ef5d8f' : '#2e9db8'); // diff: sail colour
  sailboat(ctx, 428, 356, 0.95, '#f2b950', side === 1); // diff: flag stripe
  sailboat(ctx, 128, 372, 0.8, '#7ac74f');
  // dock
  rect(ctx, 0, 404, 560, 36, '#5a3d24');
  for (let x = 8; x < 560; x += 46) rect(ctx, x, 404, 4, 36, '#4a3018');
  rect(ctx, 0, 400, 560, 7, '#7a5636');
  // dock posts with lanterns
  for (const [x, lit] of [[56, true], [196, true], [336, side === 0], [492, true]]) {
    rect(ctx, x - 3, 344, 6, 60, '#4a3018');
    lantern(ctx, x, 332, 0.85, '#ffb84d', lit); // diff: third lantern dark on twin
  }
  // crates and barrels
  roundRect(ctx, 232, 368, 34, 34, 3, '#96603a');
  line(ctx, 232, 368, 266, 402, '#7a4a26', 3);
  line(ctx, 266, 368, 232, 402, '#7a4a26', 3);
  if (side === 0) roundRect(ctx, 238, 340, 26, 28, 3, '#a86c40'); // diff: top crate missing
  ellipse(ctx, 386, 388, 15, 17, '#7a4a26');
  rect(ctx, 371, 378, 30, 4, '#5a3a26');
  rect(ctx, 371, 394, 30, 4, '#5a3a26');
  // gulls
  for (const [x, y, s] of [[210, 84, 1], [262, 62, 0.8], [330, 104, 0.9]]) {
    ctx.strokeStyle = '#f7ead2';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x - 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.85);
    ctx.arc(x + 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  if (side === 1) { // diff: extra gull on the twin
    ctx.strokeStyle = '#f7ead2'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(150, 130, 8, Math.PI * 1.15, Math.PI * 1.85);
    ctx.arc(166, 130, 8, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  // cat on the dock, collar colour changes
  cat(ctx, 452, 388, 0.9, '#3c3c4c', side === 0 ? '#ef5d8f' : '#2ee6c8'); // diff: collar
  // mooring rope coil
  ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(96, 392, 13, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(96, 392, 7, 0, Math.PI * 2); ctx.stroke();
  if (side === 1) circle(ctx, 520, 250, 9, '#f7ead2'); // diff: moon appears? no—cloud puff
}

const HARBOR_DIFFS = [
  { x: 121, y: 118, r: 30, label: 'The lighthouse lamp is dark' },
  { x: 292, y: 282, r: 34, label: 'The big sail changed colour' },
  { x: 440, y: 298, r: 26, label: 'The little flag gained a stripe' },
  { x: 336, y: 332, r: 30, label: 'A dock lantern went out' },
  { x: 251, y: 354, r: 28, label: 'The top crate is missing' },
  { x: 158, y: 128, r: 28, label: 'An extra gull joined' },
  { x: 452, y: 378, r: 28, label: "The cat's collar changed colour" },
  { x: 520, y: 250, r: 26, label: 'A cloud puff appeared' },
];

/** Scene 2 — Botanical Greenhouse: glass, ferns and one very smug cat. 9 diffs. */
function drawGreenhouse(ctx, side) {
  skyGradient(ctx, [[0, '#bfe6d8'], [0.6, '#e8f3d9'], [1, '#f7ead2']], 440);
  circle(ctx, 486, 62, 26, '#ffd76a');
  glow(ctx, 486, 62, 64, 'rgba(255,215,106,0.45)');
  // glasshouse frame
  ctx.strokeStyle = 'rgba(70,110,96,0.55)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(30, 440); ctx.lineTo(30, 190); ctx.quadraticCurveTo(280, 10, 530, 190); ctx.lineTo(530, 440);
  ctx.stroke();
  ctx.lineWidth = 3;
  for (const x of [120, 210, 280, 350, 440]) {
    ctx.beginPath();
    ctx.moveTo(x, 440);
    ctx.quadraticCurveTo(x + (280 - x) * 0.25, 120, 280 + (x - 280) * 0.4, 66);
    ctx.stroke();
  }
  line(ctx, 30, 250, 530, 250, 'rgba(70,110,96,0.4)', 3);
  // hanging planters
  for (const [x, y, flower] of [[110, 150, '#ef5d8f'], [280, 118, side === 0 ? '#f2b950' : null], [450, 150, '#9b6dd6']]) {
    line(ctx, x, 60, x, y - 26, '#6a8a72', 2.5);
    pottedPlant(ctx, x, y, 0.95, '#3f9e5f', flower); // diff: middle bloom gone
  }
  // bench with pots
  rect(ctx, 40, 348, 480, 12, '#8a5a36');
  rect(ctx, 56, 360, 12, 62, '#6a4526');
  rect(ctx, 492, 360, 12, 62, '#6a4526');
  pottedPlant(ctx, 96, 318, 1.1, '#2f8f57', side === 0 ? '#e8483f' : null); // diff: red bloom gone
  pottedPlant(ctx, 176, 322, 0.95, '#57b06a', null);
  pottedPlant(ctx, 252, 316, 1.15, '#3f9e5f', side === 0 ? '#ef5d8f' : '#f2b950'); // diff: bloom colour
  pottedPlant(ctx, 330, 324, 0.9, '#2f8f57', null);
  if (side === 0) pottedPlant(ctx, 404, 320, 1.0, '#57b06a', '#9b6dd6'); // diff: pot missing
  pottedPlant(ctx, 478, 318, 1.05, '#3f9e5f', '#ffd76a');
  // floor tiles
  rect(ctx, 0, 422, 560, 18, '#c9b18c');
  for (let x = 0; x < 560; x += 56) line(ctx, x, 422, x - 10, 440, '#b39a72', 2);
  // watering can
  roundRect(ctx, 140, 388, 40, 30, 6, side === 0 ? '#2e9db8' : '#e8875a'); // diff: can colour
  poly(ctx, [[180, 394], [204, 378], [208, 386], [182, 404]], side === 0 ? '#2e9db8' : '#e8875a');
  ctx.strokeStyle = '#5a6a72'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(152, 388, 13, Math.PI, Math.PI * 1.9); ctx.stroke();
  // butterfly
  const bx = side === 0 ? 372 : 372, by = side === 0 ? 210 : 176; // diff: butterfly moved up
  ellipse(ctx, bx - 10, by, 11, 7, '#9b6dd6', -0.6);
  ellipse(ctx, bx + 10, by, 11, 7, '#9b6dd6', 0.6);
  ellipse(ctx, bx, by + 2, 3, 9, '#3c2a54');
  // cat asleep on bench end / moved
  cat(ctx, side === 0 ? 64 : 512, 330, 0.85, '#e8875a', '#2e9db8'); // diff: cat moved
  // sunbeam stripes on glass
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  poly(ctx, [[150, 90], [210, 70], [330, 440], [250, 440]], 'rgba(255,255,255,0.13)');
  poly(ctx, [[330, 60], [372, 66], [470, 440], [410, 440]], 'rgba(255,255,255,0.10)');
  // seed packets row
  for (let i = 0; i < 4; i += 1) {
    const colors = ['#e8483f', '#f2b950', '#57b06a', '#2e9db8'];
    roundRect(ctx, 300 + i * 30, 392, 22, 28, 2, colors[i]);
    circle(ctx, 311 + i * 30, 404, 5, '#f7ead2');
  }
  if (side === 1) roundRect(ctx, 420, 392, 22, 28, 2, '#ef5d8f'); // diff: extra packet
  if (side === 1) { // diff: a snail arrived on the bench
    ellipse(ctx, 452, 344, 12, 6, '#c9a86a');
    circle(ctx, 446, 336, 8, '#b45a38');
    ctx.strokeStyle = '#7a4a26'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(446, 336, 4.5, 0, Math.PI * 2); ctx.stroke();
    line(ctx, 462, 340, 468, 330, '#c9a86a', 2.5);
    line(ctx, 458, 339, 462, 329, '#c9a86a', 2.5);
  }
  // tall fern left
  for (let i = 0; i < 7; i += 1) {
    const a = -Math.PI / 2 + (i - 3) * 0.34;
    line(ctx, 44, 422, 44 + Math.cos(a) * 92, 422 + Math.sin(a) * 92, '#2f8f57', 5);
  }
}

const GREENHOUSE_DIFFS = [
  { x: 280, y: 86, r: 30, label: 'The hanging bloom vanished' },
  { x: 252, y: 280, r: 30, label: 'A bloom changed colour' },
  { x: 404, y: 292, r: 34, label: 'A whole pot is missing' },
  { x: 168, y: 398, r: 32, label: 'The watering can changed colour' },
  { x: 372, y: 210, r: 30, alt: [{ x: 372, y: 176 }], label: 'The butterfly fluttered up' },
  { x: 64, y: 322, r: 34, alt: [{ x: 512, y: 322 }], label: 'The cat moved to the other end' },
  { x: 431, y: 406, r: 26, label: 'An extra seed packet appeared' },
  { x: 96, y: 282, r: 30, label: 'The red bloom vanished' },
  { x: 452, y: 340, r: 28, label: 'A snail arrived on the bench' },
];

/** Scene 3 — Night Market: stalls, lanterns, steam and signs. 9 differences. */
function drawMarket(ctx, side) {
  skyGradient(ctx, [[0, '#1d1b3d'], [0.55, '#3d2a5e'], [1, '#5e3358']], 440);
  starfield(ctx, 99, 60, 170);
  circle(ctx, 70, 58, 22, '#f7ead2');
  circle(ctx, 80, 50, 19, '#23204a'); // crescent
  // rooftops silhouette
  poly(ctx, [[0, 210], [70, 160], [150, 196], [230, 148], [330, 192], [420, 152], [560, 200], [560, 440], [0, 440]], '#2a2148');
  // string lights
  for (const [y0, sag] of [[86, 34], [128, 26]]) {
    ctx.strokeStyle = 'rgba(20,14,36,0.8)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, y0); ctx.quadraticCurveTo(280, y0 + sag * 2, 560, y0 - 8); ctx.stroke();
    for (let i = 0; i <= 10; i += 1) {
      const t = i / 10;
      const x = t * 560;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * (y0 - 8);
      const colors = ['#ffb84d', '#ef5d8f', '#2ee6c8', '#f2b950'];
      const lit = !(y0 === 86 && i === 6 && side === 1); // diff: one bulb out
      if (lit) glow(ctx, x, y + 9, 15, 'rgba(255,190,90,0.35)');
      circle(ctx, x, y + 9, 5.5, lit ? colors[i % 4] : '#4a4266');
    }
  }
  // stalls
  const stall = (x, awning, sign, signColor) => {
    rect(ctx, x, 300, 150, 104, '#4a2f3d');
    rect(ctx, x + 8, 318, 134, 52, '#6a4250');
    for (let i = 0; i < 5; i += 1) {
      poly(ctx, [[x - 6 + i * 32, 300], [x + 10 + i * 32, 262], [x + 42 + i * 32, 262], [x + 26 + i * 32, 300]],
        i % 2 ? '#f7ead2' : awning);
    }
    roundRect(ctx, x + 23, 226, 104, 30, 6, signColor);
    ctx.fillStyle = '#2a1a2e';
    ctx.font = 'bold 15px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(sign, x + 75, 247);
  };
  stall(28, '#d94f4f', 'NOODLES', '#ffd76a');
  stall(208, '#2e9db8', side === 0 ? 'TEA' : 'TEAS', '#a8e6d8'); // diff: sign text
  stall(388, '#7a4a9e', 'LANTERNS', '#f2b950');
  // noodle stall: bowls + steam
  for (let i = 0; i < 3; i += 1) {
    const x = 58 + i * 44;
    ellipse(ctx, x, 352, 16, 8, '#f7ead2');
    ellipse(ctx, x, 349, 13, 5, i === 1 && side === 1 ? '#57b06a' : '#e8a84d'); // diff: soup colour
    ctx.strokeStyle = 'rgba(247,234,210,0.75)'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 5, 340);
    ctx.quadraticCurveTo(x - 10, 326, x - 4, 314);
    ctx.stroke();
  }
  // tea stall: teapots
  for (let i = 0; i < 3; i += 1) {
    const x = 238 + i * 46;
    ellipse(ctx, x, 350, 15, 12, ['#2e9db8', '#ef5d8f', '#57b06a'][i]);
    circle(ctx, x, 337, 4, '#3c2a3a');
    poly(ctx, [[x + 12, 346], [x + 24, 338], [x + 14, 354]], ['#2e9db8', '#ef5d8f', '#57b06a'][i]);
  }
  if (side === 1) ellipse(ctx, 376, 350, 15, 12, '#f2b950'); // diff: extra teapot
  // lantern stall: hanging row
  const lanternColors = ['#ffb84d', '#ef5d8f', '#2ee6c8', '#f2b950'];
  for (let i = 0; i < 4; i += 1) {
    const x = 416 + i * 38;
    line(ctx, x, 306, x, 320, '#2a1a2e', 2);
    lantern(ctx, x, 338, 0.8, lanternColors[i], !(i === 2 && side === 1)); // diff: teal lantern dark
  }
  // ground + puddle reflections
  rect(ctx, 0, 404, 560, 36, '#241a38');
  ellipse(ctx, 150, 422, 66, 7, 'rgba(255,184,77,0.28)');
  ellipse(ctx, 420, 424, 74, 7, 'rgba(239,93,143,0.24)');
  // cat under noodle stall / missing
  if (side === 0) cat(ctx, 196, 392, 0.8, '#2c2c3c', '#ffd76a'); // diff: cat gone
  // paper fan leaning on tea stall
  ctx.save();
  ctx.translate(352, 392);
  ctx.rotate(side === 0 ? -0.3 : 0.45); // diff: fan tipped over
  poly(ctx, [[0, 0], [-20, -34], [20, -34]], '#f7ead2');
  for (let i = -2; i <= 2; i += 1) line(ctx, 0, 0, i * 9, -33, '#c98a2d', 1.6);
  ctx.restore();
  // moon-side bat
  if (side === 1) {
    poly(ctx, [[452, 66], [466, 54], [472, 66], [486, 54], [492, 68], [472, 74]], '#171226'); // diff: bat
  }
  // price tags on lantern stall
  for (let i = 0; i < 3; i += 1) roundRect(ctx, 404 + i * 44, 378, 18, 24, 2, '#f7ead2');
  if (side === 0) roundRect(ctx, 536 - 44, 378, 18, 24, 2, '#f7ead2'); // diff: fourth tag missing on twin
}

const MARKET_DIFFS = [
  { x: 336, y: 124, r: 28, label: 'One string bulb went out' },
  { x: 283, y: 241, r: 32, label: 'The tea sign changed' },
  { x: 376, y: 350, r: 28, label: 'An extra teapot appeared' },
  { x: 492, y: 338, r: 30, label: 'The teal lantern is dark' },
  { x: 196, y: 384, r: 30, label: 'The cat slipped away' },
  { x: 352, y: 378, r: 32, label: 'The paper fan tipped over' },
  { x: 472, y: 64, r: 30, label: 'A bat crossed the moon' },
  { x: 501, y: 390, r: 26, label: 'A price tag is missing' },
  { x: 102, y: 350, r: 28, label: 'The middle soup turned green' },
];

/** Scene 4 — The Studio: easel, shelves, window light. 9 differences. */
function drawStudio(ctx, side) {
  skyGradient(ctx, [[0, '#e8d9bd'], [1, '#d9c39c']], 440);
  // window with evening sky
  roundRect(ctx, 392, 44, 128, 176, 8, '#7a5636');
  ctx.save();
  ctx.beginPath(); ctx.rect(400, 52, 112, 160); ctx.clip();
  skyGradient(ctx, [[0, '#3d4a7e'], [0.7, '#c96a7e'], [1, '#f2b950']], 220);
  circle(ctx, 472, 168, 20, '#ffd76a');
  starfield(ctx, 5, 22, 110);
  poly(ctx, [[400, 212], [440, 168], [478, 196], [512, 172], [512, 212]], '#2c2c4c');
  ctx.restore();
  line(ctx, 456, 52, 456, 212, '#7a5636', 6);
  line(ctx, 400, 132, 512, 132, '#7a5636', 6);
  if (side === 1) { // diff: curtain drawn on twin
    poly(ctx, [[400, 52], [448, 52], [436, 212], [400, 212]], '#9e3d54');
    for (let i = 0; i < 4; i += 1) line(ctx, 408 + i * 10, 56, 404 + i * 9, 208, '#7e2f44', 3);
  }
  // floor
  rect(ctx, 0, 372, 560, 68, '#a87c50');
  for (let x = 0; x < 560; x += 70) line(ctx, x, 372, x - 24, 440, '#96693f', 3);
  ellipse(ctx, 270, 412, 190, 20, '#9e3d54');
  ellipse(ctx, 270, 412, 160, 15, '#b34a63');
  // easel with painting-in-progress
  line(ctx, 196, 392, 238, 150, '#6a4526', 7);
  line(ctx, 300, 392, 262, 150, '#6a4526', 7);
  line(ctx, 248, 392, 250, 210, '#6a4526', 6);
  rect(ctx, 178, 356, 140, 10, '#7a5636');
  roundRect(ctx, 184, 158, 128, 196, 4, '#f7f0dd');
  ctx.save();
  ctx.beginPath(); ctx.rect(192, 166, 112, 180); ctx.clip();
  skyGradient(ctx, [[0, '#8ec9e8'], [1, '#f7ead2']], 346);
  circle(ctx, 272, 206, side === 0 ? 17 : 26, '#ffd76a'); // diff: painted sun grew
  poly(ctx, [[192, 346], [236, 262], [272, 306], [304, 272], [304, 346]], '#57b06a');
  tree(ctx, 222, 330, 0.62, '#2f8f57', side === 0); // diff: painted apples gone
  sailboat(ctx, 272, 322, 0.42, '#ef5d8f');
  ctx.restore();
  // shelf with jars and books
  rect(ctx, 36, 128, 196, 10, '#7a5636');
  const bookColors = ['#d94f4f', '#2e9db8', '#57b06a', '#f2b950', '#9b6dd6', '#ef5d8f'];
  bookColors.forEach((c, i) => {
    const lean = i === 5 && side === 1 ? 0.22 : 0; // diff: last book leaning
    ctx.save();
    ctx.translate(52 + i * 22, 128);
    ctx.rotate(lean);
    rect(ctx, -8, -52, 16, 52, c);
    rect(ctx, -8, -44, 16, 5, 'rgba(247,234,210,0.8)');
    ctx.restore();
  });
  for (let i = 0; i < 3; i += 1) {
    roundRect(ctx, 192 + i * 26, 96, 20, 32, 4, ['#e8483f', '#2e9db8', '#f2b950'][i]);
    rect(ctx, 194 + i * 26, 90, 16, 7, '#5a3a26');
  }
  // second shelf: brushes in a jar
  rect(ctx, 36, 232, 150, 10, '#7a5636');
  roundRect(ctx, 52, 196, 30, 36, 4, '#c9d8d2');
  for (let i = 0; i < 4; i += 1) {
    line(ctx, 58 + i * 7, 198, 52 + i * 9, 162, '#8a5a36', 3.4);
    circle(ctx, 52 + i * 9, 160, 4, bookColors[i]);
  }
  if (side === 0) { // diff: mug missing on twin
    roundRect(ctx, 116, 204, 26, 28, 4, '#ef5d8f');
    ctx.strokeStyle = '#ef5d8f'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(146, 218, 8, -1.2, 1.2); ctx.stroke();
  }
  pottedPlant(ctx, 164, 210, 0.8, '#3f9e5f', null);
  // stool + palette
  ellipse(ctx, 368, 344, 34, 10, '#8a5a36');
  line(ctx, 348, 350, 340, 396, '#6a4526', 6);
  line(ctx, 388, 350, 396, 396, '#6a4526', 6);
  ellipse(ctx, 368, 336, 30, 13, '#c9a86a');
  ['#e8483f', '#f2b950', '#57b06a', '#2e9db8', '#9b6dd6'].forEach((c, i) => {
    if (i === 4 && side === 1) return; // diff: purple paint blob used up
    circle(ctx, 348 + i * 11, 334 + (i % 2) * 5, 5, c);
  });
  // cat on rug
  cat(ctx, 108, 398, 1.0, '#e8e0d0', side === 0 ? '#d94f4f' : '#2e9db8'); // diff: collar colour
  // wall clock
  circle(ctx, 330, 84, 27, '#f7f0dd');
  ctx.strokeStyle = '#7a5636'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(330, 84, 27, 0, Math.PI * 2); ctx.stroke();
  line(ctx, 330, 84, 330, 66, '#3c2a1a', 3.4);
  line(ctx, 330, 84, side === 0 ? 344 : 318, side === 0 ? 92 : 96, '#3c2a1a', 3.4); // diff: clock hands
  // framed mini paintings
  roundRect(ctx, 36, 268, 62, 78, 3, '#7a5636');
  rect(ctx, 42, 274, 50, 66, '#8ec9e8');
  circle(ctx, 66, 296, 11, '#ffd76a');
  poly(ctx, [[42, 340], [66, 308], [92, 340]], '#57b06a');
  roundRect(ctx, 112, 282, 50, 64, 3, '#7a5636');
  rect(ctx, 118, 288, 38, 52, side === 0 ? '#3d4a7e' : '#7a2e4a'); // diff: mini painting colour
  starfield(ctx, 3, 8, 60);
  circle(ctx, 137, 306, 8, '#f7ead2');
}

const STUDIO_DIFFS = [
  { x: 424, y: 132, r: 36, label: 'The curtain is drawn' },
  { x: 272, y: 206, r: 30, label: 'The painted sun grew' },
  { x: 222, y: 296, r: 32, label: 'The painted apples vanished' },
  { x: 162, y: 100, r: 30, label: 'The last book is leaning' },
  { x: 130, y: 218, r: 28, label: 'The mug is missing' },
  { x: 330, y: 84, r: 32, label: 'The clock tells a different time' },
  { x: 137, y: 314, r: 30, label: 'The little painting changed' },
  { x: 392, y: 336, r: 26, label: 'The purple paint is used up' },
  { x: 108, y: 388, r: 30, label: "The studio cat's collar changed" },
];

/** Scene 5 — Alpine Cabin: snow, pines and a frozen pond. 10 differences. */
function drawCabin(ctx, side) {
  skyGradient(ctx, [[0, '#a8cdea'], [0.6, '#dceef7'], [1, '#f7ead2']], 440);
  circle(ctx, 84, 66, 24, '#fff3c9');
  if (side === 1) { // diff: cloud over the sun
    ellipse(ctx, 96, 58, 34, 13, '#ffffff');
    ellipse(ctx, 76, 50, 22, 11, '#ffffff');
  }
  glow(ctx, 84, 66, 58, 'rgba(255,243,201,0.6)');
  // mountains
  poly(ctx, [[0, 260], [120, 110], [240, 260]], '#7e97b8');
  poly(ctx, [[86, 152], [120, 110], [154, 152], [136, 140], [120, 154], [104, 140]], '#ffffff');
  poly(ctx, [[170, 260], [330, 84], [490, 260]], '#6a86ab');
  poly(ctx, [[282, 138], [330, 84], [378, 138], [352, 124], [330, 142], [308, 124]], side === 0 ? '#ffffff' : '#dceef7'); // diff: snowcap smaller tone
  poly(ctx, [[400, 260], [500, 150], [560, 220], [560, 260]], '#7e97b8');
  // snow ground
  rect(ctx, 0, 258, 560, 182, '#f4f8fc');
  ellipse(ctx, 120, 300, 150, 22, '#e8f1f9');
  ellipse(ctx, 460, 316, 140, 20, '#e8f1f9');
  // pines
  const pine = (x, y, s, snow = true) => {
    rect(ctx, x - 4 * s, y - 16 * s, 8 * s, 18 * s, '#5a3a26');
    for (let i = 0; i < 3; i += 1) {
      const w = (44 - i * 11) * s;
      const top = y - (96 - i * 26) * s;
      poly(ctx, [[x - w / 2, top + 34 * s], [x, top], [x + w / 2, top + 34 * s]], '#2f6e57');
      if (snow) poly(ctx, [[x - w / 4, top + 17 * s], [x, top], [x + w / 4, top + 17 * s]], 'rgba(255,255,255,0.85)');
    }
  };
  pine(52, 330, 1.15);
  pine(112, 348, 0.9, side === 0); // diff: pine lost its snow
  pine(492, 336, 1.2);
  pine(540, 356, 0.85);
  if (side === 1) pine(452, 352, 0.7); // diff: extra pine
  // cabin
  house(ctx, 216, 252, 132, 96, '#8a5a36', '#5e3a24', [true, side === 0]); // diff: right window dark
  rect(ctx, 318, 206, 18, 40, '#7a6a5e');
  // chimney smoke puffs
  const puffs = side === 0 ? 3 : 5; // diff: more smoke
  for (let i = 0; i < puffs; i += 1) {
    circle(ctx, 327 + i * 7, 192 - i * 17, 8 + i * 2.6, 'rgba(255,255,255,0.85)');
  }
  // wood pile
  for (let r = 0; r < 3; r += 1) {
    for (let i = 0; i < 4 - (r === 2 ? 1 : 0); i += 1) {
      circle(ctx, 366 + i * 17 + r * 8, 338 - r * 15, 8, '#a87c50');
      circle(ctx, 366 + i * 17 + r * 8, 338 - r * 15, 4.4, '#c9a86a');
    }
  }
  // sled
  ctx.save();
  ctx.translate(150, 392);
  ctx.rotate(side === 0 ? 0 : -0.14); // diff: sled tipped
  roundRect(ctx, -38, -14, 76, 9, 4, '#d94f4f');
  line(ctx, -34, 2, 38, 2, '#8a5a36', 4);
  line(ctx, -26, -5, -26, 2, '#8a5a36', 4);
  line(ctx, 26, -5, 26, 2, '#8a5a36', 4);
  ctx.restore();
  // frozen pond with skater tracks
  ellipse(ctx, 400, 402, 118, 26, '#bfe0f2');
  ellipse(ctx, 400, 400, 104, 20, '#d4ecfa');
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.ellipse(400, 402, 62, 12, 0, 0.3, 4.6); ctx.stroke();
  if (side === 1) { // diff: crack in the ice
    ctx.strokeStyle = '#7fb8d8'; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(352, 394); ctx.lineTo(382, 402); ctx.lineTo(404, 396); ctx.lineTo(436, 406);
    ctx.moveTo(382, 402); ctx.lineTo(392, 414);
    ctx.stroke();
  }
  // snowman
  circle(ctx, 196, 396, 21, '#ffffff');
  circle(ctx, 196, 362, 15, '#ffffff');
  circle(ctx, 191, 358, 2.2, '#1c2430');
  circle(ctx, 201, 358, 2.2, '#1c2430');
  poly(ctx, [[196, 362], [212, 366], [196, 368]], '#e8875a');
  rect(ctx, 182, 374, 28, 7, side === 0 ? '#d94f4f' : '#2e9db8'); // diff: scarf colour
  line(ctx, 182, 382, 158, 364, '#6a4526', 4);
  line(ctx, 210, 382, 234, 362, '#6a4526', 4);
  if (side === 0) { // diff: snowman's hat missing on twin
    rect(ctx, 182, 338, 28, 5, '#2c2c3c');
    rect(ctx, 187, 320, 18, 19, '#2c2c3c');
  }
  // falling snow (matched) + footprints
  const rnd = seeded(21);
  for (let i = 0; i < 70; i += 1) circle(ctx, rnd() * 560, rnd() * 440, 1.6 + rnd() * 1.8, 'rgba(255,255,255,0.9)');
  for (let i = 0; i < 5; i += 1) {
    ellipse(ctx, 252 + i * 16, 392 + (i % 2) * 9, 6, 3.4, '#dce9f4', 0.4);
  }
}

const CABIN_DIFFS = [
  { x: 330, y: 112, r: 34, label: 'The snowcap shrank' },
  { x: 112, y: 282, r: 34, label: 'A pine lost its snow' },
  { x: 452, y: 310, r: 32, label: 'An extra pine grew' },
  { x: 320, y: 276, r: 28, label: 'A cabin window went dark' },
  { x: 344, y: 150, r: 36, label: 'More chimney smoke' },
  { x: 150, y: 386, r: 34, label: 'The sled tipped' },
  { x: 196, y: 377, r: 28, label: "The snowman's scarf changed" },
  { x: 196, y: 330, r: 28, label: "The snowman's hat is gone" },
  { x: 400, y: 402, r: 36, label: 'A crack split the ice' },
  { x: 88, y: 58, r: 34, label: 'A cloud crossed the sun' },
];

/** Scene 6 — The Aquarium: kelp, coral and very countable fish. 10 differences. */
function drawAquarium(ctx, side) {
  skyGradient(ctx, [[0, '#1d5e7e'], [0.6, '#174a6e'], [1, '#0f3654']], 440);
  // light rays
  ctx.fillStyle = 'rgba(190,240,255,0.10)';
  poly(ctx, [[90, 0], [150, 0], [230, 440], [140, 440]], 'rgba(190,240,255,0.10)');
  poly(ctx, [[300, 0], [344, 0], [420, 440], [350, 440]], 'rgba(190,240,255,0.08)');
  // sandy floor
  poly(ctx, [[0, 396], [140, 380], [320, 394], [470, 378], [560, 392], [560, 440], [0, 440]], '#e3cf9e');
  // kelp forest
  const kelp = (x, h, sway, color) => {
    ctx.strokeStyle = color; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, 404);
    ctx.quadraticCurveTo(x + sway, 404 - h * 0.55, x - sway * 0.6, 404 - h);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 10, 404);
    ctx.quadraticCurveTo(x + 10 - sway, 404 - h * 0.4, x + 10 + sway * 0.5, 404 - h * 0.78);
    ctx.stroke();
  };
  kelp(48, 240, 22, '#2f9e6e');
  kelp(96, 180, -16, '#57b06a');
  kelp(500, 260, -24, '#2f9e6e');
  if (side === 0) kelp(452, 170, 14, '#57b06a'); // diff: kelp strand missing
  // coral cluster left
  const coral = (x, y, s, color) => {
    ctx.strokeStyle = color; ctx.lineWidth = 8 * s; ctx.lineCap = 'round';
    for (const [dx, dy] of [[-22, -34], [-8, -48], [6, -40], [20, -28]]) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + dx * 0.4, y + dy * 0.6, x + dx * s, y + dy * s); ctx.stroke();
      circle(ctx, x + dx * s, y + dy * s, 5 * s, color);
    }
  };
  coral(150, 404, 1.1, '#ef7a9e');
  coral(410, 408, 0.9, side === 0 ? '#e8875a' : '#9b6dd6'); // diff: coral colour
  // treasure chest
  roundRect(ctx, 246, 372, 68, 34, 5, '#7a4a26');
  ctx.fillStyle = '#96603a';
  ctx.beginPath(); ctx.arc(280, 372, 34, Math.PI, 0); ctx.fill();
  rect(ctx, 246, 368, 68, 7, '#5a3a26');
  roundRect(ctx, 272, 366, 16, 20, 3, '#f2b950');
  circle(ctx, 280, 374, 3.4, '#7a4a26');
  if (side === 1) { // diff: gold coins spilling
    for (const [x, y] of [[322, 402], [336, 408], [310, 410], [346, 400]]) {
      circle(ctx, x, y, 7, '#ffd76a');
      circle(ctx, x, y, 4, '#f2b950');
    }
  }
  // fish school
  fish(ctx, 180, 120, 1.0, '#f2b950', side === 0 ? 2 : 3); // diff: extra stripe
  fish(ctx, 268, 88, 0.85, '#ef7a9e', 2);
  fish(ctx, 352, 132, 1.05, '#2e9db8', 2, -1);
  fish(ctx, 438, 92, 0.8, '#f2b950', 2, -1);
  fish(ctx, 120, 196, 0.75, '#9b6dd6', 1);
  if (side === 1) fish(ctx, 486, 196, 0.85, '#57b06a', 2, -1); // diff: extra fish
  // turtle
  const tx = side === 0 ? 300 : 300, ty = side === 0 ? 240 : 240;
  ellipse(ctx, tx, ty, 40, 26, '#3f8f57');
  ellipse(ctx, tx, ty - 3, 31, 19, '#57b06a');
  for (const [dx, dy] of (side === 0 ? [[-16, -8], [4, -12], [18, 2], [-4, 8]] : [[-16, -8], [18, 2], [-4, 8]])) { // diff: shell pattern
    poly(ctx, [[tx + dx - 8, ty + dy], [tx + dx, ty + dy - 8], [tx + dx + 8, ty + dy], [tx + dx, ty + dy + 8]], '#2f6e45');
  }
  circle(ctx, tx + 46, ty - 6, 11, '#7ac74f');
  circle(ctx, tx + 50, ty - 9, 2.2, '#14202e');
  ellipse(ctx, tx - 30, ty + 22, 14, 6, '#7ac74f', 0.7);
  ellipse(ctx, tx + 28, ty + 22, 14, 6, '#7ac74f', -0.7);
  // starfish + shells
  const star = (x, y, s, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 ? 7 * s : 16 * s;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  };
  star(196, 414, 1, side === 0 ? '#e8875a' : '#ef5d8f'); // diff: starfish colour
  star(478, 420, 0.8, '#f2b950');
  ellipse(ctx, 96, 420, 15, 9, side === 0 ? '#f2d8e8' : '#a8e6d8'); // diff: shell colour
  for (let i = -2; i <= 2; i += 1) line(ctx, 96, 426, 96 + i * 7, 414, '#d8a8c8', 2);
  // bubbles
  const rnd = seeded(31);
  for (let i = 0; i < 26; i += 1) {
    const x = rnd() * 560, y = rnd() * 380, r = 2 + rnd() * 5;
    ctx.strokeStyle = 'rgba(220,245,255,0.65)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  }
  if (side === 1) { // diff: bubble trail from chest
    for (let i = 0; i < 5; i += 1) {
      ctx.strokeStyle = 'rgba(220,245,255,0.9)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(280 + (i % 2) * 10 - 5, 348 - i * 26, 4 + i, 0, Math.PI * 2); ctx.stroke();
    }
  }
  // jellyfish
  const jx = 84, jy = side === 0 ? 92 : 92;
  ctx.fillStyle = 'rgba(239,150,200,0.85)';
  ctx.beginPath(); ctx.arc(jx, jy, 22, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = 'rgba(239,150,200,0.8)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(jx + i * 9, jy + 2);
    ctx.quadraticCurveTo(jx + i * 9 + 6, jy + 22, jx + i * 9 - 4, jy + 42);
    ctx.stroke();
  }
  if (side === 1) { // diff: jellyfish wears a bow
    poly(ctx, [[jx + 12, jy - 22], [jx + 26, jy - 30], [jx + 26, jy - 14]], '#ffd76a');
    poly(ctx, [[jx + 12, jy - 22], [jx - 2, jy - 30], [jx - 2, jy - 14]], '#ffd76a');
    circle(ctx, jx + 12, jy - 22, 4, '#f2b950');
  }
  circle(ctx, jx - 7, jy - 8, 2.4, '#5e2a4a');
  circle(ctx, jx + 7, jy - 8, 2.4, '#5e2a4a');
}

const AQUARIUM_DIFFS = [
  { x: 452, y: 300, r: 36, label: 'A kelp strand is missing' },
  { x: 326, y: 404, r: 30, label: 'Gold coins spilled out' },
  { x: 180, y: 120, r: 32, label: 'A fish gained a stripe' },
  { x: 486, y: 196, r: 32, label: 'An extra fish swam in' },
  { x: 196, y: 414, r: 28, label: 'The starfish changed colour' },
  { x: 280, y: 300, r: 36, label: 'Bubbles rise from the chest' },
  { x: 96, y: 76, r: 32, label: 'The jellyfish wears a bow' },
  { x: 304, y: 228, r: 34, label: 'A shell pattern faded' },
  { x: 410, y: 378, r: 36, label: 'The coral changed colour' },
  { x: 96, y: 418, r: 28, label: 'The shell changed colour' },
];

export const SCENES = [
  { id: 'harbor', name: 'Harbor at Dusk', subtitle: 'Lanterns, sails and one smug cat', seconds: 150, draw: drawHarbor, diffs: HARBOR_DIFFS },
  { id: 'greenhouse', name: 'Botanical Greenhouse', subtitle: 'Glass, ferns and a wandering cat', seconds: 165, draw: drawGreenhouse, diffs: GREENHOUSE_DIFFS },
  { id: 'market', name: 'Night Market', subtitle: 'Noodles, tea and string lights', seconds: 180, draw: drawMarket, diffs: MARKET_DIFFS },
  { id: 'studio', name: 'The Studio', subtitle: 'A painting inside the painting', seconds: 180, draw: drawStudio, diffs: STUDIO_DIFFS },
  { id: 'cabin', name: 'Alpine Cabin', subtitle: 'Snow, smoke and a hatless snowman', seconds: 195, draw: drawCabin, diffs: CABIN_DIFFS },
  { id: 'aquarium', name: 'The Aquarium', subtitle: 'Kelp, coral and countable fish', seconds: 210, draw: drawAquarium, diffs: AQUARIUM_DIFFS },
];
